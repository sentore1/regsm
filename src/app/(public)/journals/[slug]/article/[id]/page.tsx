import { notFound } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { createStaticClient } from '@/lib/supabase/static'
import { connection } from 'next/server'
import { BookMarked, Download, ChevronLeft, ExternalLink } from 'lucide-react'

export async function generateStaticParams() {
  const sb = createStaticClient()
  const { data } = await sb.from('articles').select('id, journals(slug)').eq('status', 'published')
  return (data ?? [])
    .filter((a: any) => a.journals?.slug)
    .map((a: any) => ({ slug: a.journals.slug, id: a.id }))
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string; id: string }>
}) {
  await connection()
  const { slug, id } = await params
  const sb = await createClient()

  const { data: article } = await sb
    .from('articles')
    .select('*, journals(id, slug, name, short_name, cover_color, accent_color, issn), submissions(file_url, file_name)')
    .eq('id', id)
    .eq('status', 'published')
    .single()

  if (!article || (article.journals as any)?.slug !== slug) notFound()

  const journal = article.journals as any
  const submission = article.submissions as any
  const authors: string[] = Array.isArray(article.authors) ? article.authors : []
  const keywords: string[] = Array.isArray(article.keywords) ? article.keywords : []

  // Best available PDF link: article.pdf_url first, then submission file_url
  const pdfUrl: string | null = (article.pdf_url && article.pdf_url !== '#')
    ? article.pdf_url
    : (submission?.file_url ?? null)

  // BibTeX cite key: FirstAuthorLastNameYEAR (e.g. Smith2024)
  const firstAuthorLastName = authors[0]
    ? authors[0].trim().split(/\s+/).pop()!.replace(/[^a-zA-Z]/g, '')
    : 'Unknown'
  const citeKey = `${firstAuthorLastName}${article.year ?? 'nd'}`

  const bibtex = [
    `@article{${citeKey},`,
    `  title   = {${article.title}},`,
    `  author  = {${authors.join(' and ')}},`,
    `  journal = {${journal.name}},`,
    article.volume ? `  volume  = {${article.volume}},` : null,
    article.issue  ? `  number  = {${article.issue}},`  : null,
    article.year   ? `  year    = {${article.year}},`   : null,
    article.pages  ? `  pages   = {${article.pages}},`  : null,
    article.doi    ? `  doi     = {${article.doi}}`     : null,
    `}`,
  ].filter(Boolean).join('\n')

  return (
    <div className="min-h-screen bg-white">
      {/* Journal colour bar */}
      <div className="text-white" style={{ backgroundColor: journal.cover_color }}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <Link
            href={`/journals/${slug}`}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-white/70 hover:text-white mb-5 transition-colors"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            {journal.short_name} — {journal.name}
          </Link>

          <div className="flex items-start gap-4">
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 shadow"
              style={{ backgroundColor: journal.accent_color }}
            >
              <BookMarked className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex flex-wrap gap-2 mb-2">
                {article.volume && (
                  <span className="text-[11px] font-medium bg-white/10 px-2.5 py-0.5 rounded-full text-white/80">
                    Vol. {article.volume}, No. {article.issue} · {article.year}
                  </span>
                )}
                {article.pages && (
                  <span className="text-[11px] font-medium bg-white/10 px-2.5 py-0.5 rounded-full text-white/80">
                    pp. {article.pages}
                  </span>
                )}
              </div>
              <h1 className="text-xl sm:text-3xl font-bold leading-snug tracking-tight">
                {article.title}
              </h1>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Main */}
          <div className="lg:col-span-2 space-y-8">

            {/* Authors */}
            {authors.length > 0 && (
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-400 mb-1.5">Authors</p>
                <p className="text-sm text-gray-800 font-medium">{authors.join(', ')}</p>
              </div>
            )}

            {/* Abstract */}
            {article.abstract && (
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-400 mb-2">Abstract</p>
                <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-line bg-gray-50 rounded-xl p-5 border border-gray-100">
                  {article.abstract}
                </p>
              </div>
            )}

            {/* Keywords */}
            {keywords.length > 0 && (
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-400 mb-2">Keywords</p>
                <div className="flex flex-wrap gap-2">
                  {keywords.map(kw => (
                    <span
                      key={kw}
                      className="text-xs font-medium px-2.5 py-1 rounded-full bg-gray-100 text-gray-700"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* BibTeX */}
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-400 mb-2">Cite this article</p>
              <div className="relative bg-white border border-gray-200 rounded-xl overflow-hidden">
                <pre className="text-xs text-gray-700 p-4 overflow-x-auto leading-relaxed font-mono whitespace-pre-wrap break-words">
                  {bibtex}
                </pre>
                <CopyButton text={bibtex} />
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-5">

            {/* PDF download */}
            {pdfUrl && (
              <a
                href={pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full text-sm font-semibold text-white py-3 px-4 rounded-xl transition-colors shadow-sm"
                style={{ backgroundColor: journal.accent_color }}
              >
                <Download className="w-4 h-4" /> Download PDF
              </a>
            )}

            {/* Article info */}
            <div className="bg-gray-50 rounded-2xl border border-gray-100 p-5 space-y-3 text-xs">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">Article info</p>
              <InfoRow label="Journal"  value={journal.name} />
              {journal.issn && <InfoRow label="ISSN" value={journal.issn} />}
              {article.volume && <InfoRow label="Volume"  value={`Vol. ${article.volume}, No. ${article.issue}`} />}
              {article.year   && <InfoRow label="Year"    value={String(article.year)} />}
              {article.pages  && <InfoRow label="Pages"   value={article.pages} />}
            </div>

            {/* DOI */}
            {article.doi && (
              <div className="bg-gray-50 rounded-2xl border border-gray-100 p-5 text-xs">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-400 mb-2">DOI</p>
                <a
                  href={`https://doi.org/${article.doi}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 font-medium hover:underline break-all"
                  style={{ color: journal.accent_color }}
                >
                  {article.doi} <ExternalLink className="w-3 h-3 shrink-0" />
                </a>
              </div>
            )}

            {/* Back link */}
            <Link
              href={`/journals/${slug}`}
              className="flex items-center justify-center gap-1.5 w-full text-xs font-medium text-gray-500 hover:text-gray-900 bg-gray-100 hover:bg-gray-200 py-2.5 px-4 rounded-xl transition-colors"
            >
              <ChevronLeft className="w-3.5 h-3.5" /> Back to journal
            </Link>
          </aside>
        </div>
      </div>
    </div>
  )
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex gap-2">
      <span className="text-gray-400 w-16 shrink-0">{label}</span>
      <span className="text-gray-800 font-medium">{value}</span>
    </div>
  )
}

// Client component just for the copy button
import CopyButton from './CopyButton'
