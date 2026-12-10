'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Search, FileText } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'

type Journal = {
  id: string
  slug: string
  name: string
  short_name: string
  issn: string | null
  cover_color: string
  accent_color: string
  description: string | null
  impact_factor: string | null
  frequency: string | null
  cover_image_url: string | null
}

type Article = {
  id: string
  title: string
  authors: string[] | null
  abstract: string | null
  keywords: string[] | null
  volume: number | null
  issue: number | null
  year: number | null
  cover_image_url: string | null
  journal: Journal
}

export default function HomeClient({
  journals,
}: {
  journals: Journal[]
}) {
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)
  const [articles, setArticles] = useState<Article[]>([])

  useEffect(() => {
    const sb = createClient()
    sb.from('articles')
      .select('id, title, authors, abstract, keywords, volume, issue, year, journal_id, cover_image_url, journals(id, slug, name, short_name, cover_color, accent_color)')
      .eq('status', 'published')
      .order('created_at', { ascending: false })
      .limit(50)
      .then(({ data }) => {
        setArticles((data ?? []).map((a: any) => ({ ...a, journal: a.journals })).filter((a: any) => a.journal != null))
      })
  }, [])
  const PER_PAGE = 6
  const validArticles = articles
  const totalPages = Math.ceil(validArticles.length / PER_PAGE)
  const pagedArticles = validArticles.slice((page - 1) * PER_PAGE, page * PER_PAGE)

  const results = query.trim().length > 1
    ? articles.filter(a =>
        a.title.toLowerCase().includes(query.toLowerCase()) ||
        a.abstract?.toLowerCase().includes(query.toLowerCase()) ||
        a.keywords?.some(k => k.toLowerCase().includes(query.toLowerCase())) ||
        a.authors?.some(au => au.toLowerCase().includes(query.toLowerCase()))
      )
    : []

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-purple-950 text-white text-[11px] sm:text-xs py-2 px-4 text-center tracking-wide border-b border-purple-900">
        <span className="inline-flex items-center gap-1.5 justify-center">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-white/70" />
          <span>Now accepting submissions — Open Access publishing with rapid peer review</span>
          <Link href="/auth/register" className="underline underline-offset-2 text-white hover:text-purple-200 ml-1 font-medium">
            Submit now
          </Link>
        </span>
      </div>

      {/* Hero */}
      <section className="relative text-white pt-4 pb-36 sm:pb-48 md:pb-56"
        style={{
          backgroundColor: '#025134',
          backgroundImage: 'linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center mt-10 sm:mt-14">
          <div className="text-[11px] sm:text-xs font-medium text-emerald-200/80 tracking-wide mb-3.5">
            Open Access · Peer Reviewed · ISSN Registered
          </div>
          <h1 className="text-2xl sm:text-4xl md:text-[42px] font-semibold text-white leading-[1.18] tracking-tight mb-4">
            Advancing Scholarly Knowledge:<br className="hidden sm:inline" />
            Peer-Reviewed Journals Across Disciplines
          </h1>
          <p className="max-w-xl mx-auto text-xs sm:text-sm md:text-[15px] text-emerald-100/80 leading-relaxed font-normal mb-6">
            REGSM Publishing hosts rigorous peer-reviewed journals in Afrotropical environment and wildlife, African science, and mammal science. Submit, review, and discover cutting-edge research.
          </p>
          <div className="inline-flex items-center justify-center gap-2 flex-wrap mb-10">
            {['Wildlife & Environment', 'African Science', 'Mammal Science'].map(tag => (
              <span key={tag} className="px-2.5 py-0.5 rounded-full text-[10px] font-medium bg-white/10 text-emerald-100">
                {tag}
              </span>
            ))}
          </div>

          {/* Search */}
          <div id="search" className="max-w-2xl mx-auto relative">
            <div className="flex items-center bg-white rounded-xl shadow-lg overflow-hidden border border-black/5">
              <Search className="w-4 h-4 text-gray-400 ml-4 shrink-0" />
              <input
                type="text"
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Search articles, authors, keywords…"
                className="flex-1 px-3 py-3.5 text-gray-900 text-sm outline-none placeholder:text-gray-400"
              />
              <button className="bg-[#025134] hover:bg-[#01442b] text-white text-sm font-medium px-5 py-3.5 transition-colors">
                Search
              </button>
            </div>

            {results.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-xl border border-gray-200 z-20 max-h-80 overflow-y-auto text-left">
                {results.map(a => (
                  <Link
                    key={a.id}
                    href={`/journals/${a.journal.slug}`}
                    className="block px-4 py-3 hover:bg-gray-50 border-b border-gray-100 last:border-0"
                    onClick={() => setQuery('')}
                  >
                    <div className="text-xs font-semibold text-gray-900 leading-snug mb-0.5 line-clamp-1">{a.title}</div>
                    <div className="text-[11px] text-gray-500">
                      {a.authors?.join(', ')} · {a.journal.short_name}
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Overlapping featured image */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 -mb-28 sm:-mb-36 md:-mb-44 relative z-10 mt-10 sm:mt-14">
          <div className="rounded-xl overflow-hidden border border-black/5 aspect-[16/9]"
            style={{ boxShadow: '0 20px 50px -12px rgba(2, 44, 28, 0.22)' }}>
            <img
              src="/booklist-2024-science_web.webp"
              alt="REGSM 2024 Science Booklist"
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>
      </section>

      {/* Journals Grid */}
      <section id="journals" className="bg-white py-16 sm:py-20 pt-32 sm:pt-40 md:pt-48">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
            <div>
              <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#025134] mb-1.5">Our Publications</span>
              <h2 className="text-2xl sm:text-[28px] font-bold text-[#111827] tracking-tight">Hosted Journals</h2>
              <p className="text-xs sm:text-sm text-[#6b7280] mt-1">Peer-reviewed, open-access journals spanning key research disciplines.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {journals.map(journal => (
              <Link key={journal.id} href={`/journals/${journal.slug}`}
                className="group bg-white rounded-xl border border-gray-200/75 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col">
                <div className="aspect-[16/10] overflow-hidden relative flex items-center justify-center"
                  style={{ backgroundColor: journal.cover_color }}>
                  {journal.cover_image_url ? (
                    <img
                      src={journal.cover_image_url}
                      alt={journal.name}
                      className="w-full h-full object-cover object-center absolute inset-0"
                    />
                  ) : (
                    <div className="absolute inset-0 opacity-10"
                      style={{
                        backgroundImage: 'linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)',
                        backgroundSize: '32px 32px',
                      }}
                    />
                  )}
                  <div className="relative px-6 py-5 w-full flex flex-col justify-between h-full"
                    style={journal.cover_image_url ? { background: 'linear-gradient(to top, rgba(0,0,0,0.55) 0%, transparent 60%)' } : {}}>
                    <div className="self-start text-[10px] font-semibold uppercase tracking-widest px-2 py-0.5 rounded mb-auto"
                      style={{ backgroundColor: 'rgba(255,255,255,0.15)', color: 'rgba(255,255,255,0.85)' }}>
                      {journal.short_name}
                    </div>
                    <p className="text-white font-bold text-base sm:text-lg leading-snug mt-4">{journal.name}</p>
                  </div>
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <p className="text-xs text-[#6b7280] leading-relaxed mb-4 flex-1 line-clamp-3">{journal.description}</p>
                  <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-[11px]">
                    {journal.issn && (
                      <span className="px-2 py-0.5 rounded bg-gray-100 text-[#6b7280] font-medium">ISSN {journal.issn}</span>
                    )}
                    {journal.impact_factor && (
                      <span className="font-medium text-[#374151] hover:text-[#025134] transition-colors">IF {journal.impact_factor} →</span>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Articles */}
      <section className="bg-white py-16 sm:py-20 border-t border-gray-200/60">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-9">
            <span className="block text-[11px] font-semibold uppercase tracking-wider text-black mb-1.5">Recently Published</span>
            <h2 className="text-2xl sm:text-[28px] font-bold text-[#111827] tracking-tight">Latest Articles</h2>
            <p className="text-xs sm:text-sm text-[#6b7280] mt-1">Explore the most recently published research across all REGSM journals.</p>
          </div>

          {validArticles.length === 0 ? (
            <div className="bg-white rounded-xl border border-gray-200 p-10 text-center">
              <FileText className="w-8 h-8 text-gray-300 mx-auto mb-2" />
              <p className="text-sm text-gray-400">No articles published yet.</p>
            </div>
          ) : (
            <>
              <div className="space-y-4">
                {pagedArticles.map(article => (
                  <Link key={article.id} href={`/journals/${article.journal.slug}`}
                    className="group bg-white rounded-xl shadow-sm p-5 flex items-start gap-5 hover:shadow-md transition-all">
                    {/* Thumbnail — only shown when image exists */}
                    {article.cover_image_url && (
                      <div className="w-20 h-20 rounded-lg overflow-hidden shrink-0 border border-gray-100">
                        <img
                          src={article.cover_image_url}
                          alt={article.title}
                          className="w-full h-full object-cover object-center"
                        />
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full text-white shrink-0"
                          style={{ backgroundColor: article.journal.cover_color }}>
                          {article.journal.short_name}
                        </span>
                        {article.volume && (
                          <span className="text-[10px] text-[#9ca3af]">
                            Vol. {article.volume}, No. {article.issue} · {article.year}
                          </span>
                        )}
                      </div>
                      <h3 className="font-semibold text-[#111827] text-sm leading-snug mb-1 group-hover:text-[#025134] transition-colors line-clamp-2">
                        {article.title}
                      </h3>
                      {article.authors && (
                        <p className="text-xs text-[#6b7280] mb-1.5">{article.authors.join(', ')}</p>
                      )}
                      {article.abstract && (
                        <p className="text-xs text-[#9ca3af] leading-relaxed line-clamp-2">{article.abstract}</p>
                      )}
                    </div>
                  </Link>
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-between pt-6 mt-2">
                  <button
                    onClick={() => setPage(p => Math.max(1, p - 1))}
                    disabled={page === 1}
                    className="flex items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-[#025134] disabled:opacity-30 disabled:cursor-not-allowed transition-colors px-3 py-2 rounded-lg hover:bg-gray-100">
                    ← Previous
                  </button>
                  <div className="flex items-center gap-1.5">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                      <button key={p} onClick={() => setPage(p)}
                        className={`w-8 h-8 rounded-lg text-xs font-semibold transition-colors
                          ${p === page
                            ? 'bg-[#025134] text-white'
                            : 'text-gray-500 hover:bg-gray-100 hover:text-gray-900'
                          }`}>
                        {p}
                      </button>
                    ))}
                  </div>
                  <button
                    onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                    disabled={page === totalPages}
                    className="flex items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-[#025134] disabled:opacity-30 disabled:cursor-not-allowed transition-colors px-3 py-2 rounded-lg hover:bg-gray-100">
                    Next →
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* CTA section */}
      <section className="bg-white pt-16 sm:pt-20 pb-12 overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl mx-auto text-center mb-10 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#111827] tracking-tight mb-3">
              Streamline your manuscript submission
            </h2>
            <p className="text-xs sm:text-sm text-[#6b7280] leading-relaxed mb-6">
              Submit, track, and publish your research through our all-in-one online submission management system — built for authors, editors, and reviewers.
            </p>
            <div className="flex items-center justify-center gap-3">
              <Link href="/#journals"
                className="px-4 py-2 text-xs sm:text-[13px] font-medium text-[#374151] bg-white hover:bg-gray-50 border border-gray-200 rounded-md shadow-sm transition-colors">
                Browse journals
              </Link>
              <Link href="/auth/register"
                className="px-4 py-2 text-xs sm:text-[13px] font-semibold text-white bg-[#0ea563] hover:bg-[#0b8e54] rounded-md shadow-sm transition-colors">
                Get started
              </Link>
            </div>
          </div>
          <div className="max-w-4xl mx-auto rounded-2xl overflow-hidden" style={{ boxShadow: '0 -8px 24px -6px rgba(0,0,0,0.10), 0 8px 24px -6px rgba(0,0,0,0.10)' }}>
            <img src="/best-books-on-evolution-192256ad7c.png" alt="Best books on evolution" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="border-t border-green-800/20 pt-14 pb-0" style={{ backgroundColor: '#0ea563' }}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-12 border-b border-white/20">
            <div className="max-w-md">
              <h2 className="text-xl sm:text-2xl font-bold text-white leading-snug tracking-tight">
                Publish your research<br />with REGSM
              </h2>
              <p className="text-xs sm:text-[13px] text-white/80 mt-2 leading-relaxed">
                Fast peer review, open access publishing, and a global readership across three high-impact journals.
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <Link href="/#journals"
                className="px-4 py-2 text-xs sm:text-[13px] font-medium text-white bg-white/15 hover:bg-white/25 border border-white/30 rounded-md shadow-sm transition-colors">
                Browse journals
              </Link>
              <Link href="/auth/register"
                className="px-4 py-2 text-xs sm:text-[13px] font-semibold text-[#0ea563] bg-white hover:bg-green-50 rounded-md shadow-sm transition-colors">
                Get started
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
