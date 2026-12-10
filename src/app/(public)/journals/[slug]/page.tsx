import { notFound } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import JournalNav from './JournalNav'
import ArticleCard from './ArticleCard'
import { FileText, ExternalLink, BookMarked } from 'lucide-react'
import { createStaticClient } from '@/lib/supabase/static'
import { connection } from 'next/server'

export async function generateStaticParams() {
  const sb = createStaticClient()
  const { data } = await sb.from('journals').select('slug').eq('active', true)
  return (data ?? []).map(j => ({ slug: j.slug }))
}

export default async function JournalPage({ params }: { params: Promise<{ slug: string }> }) {
  await connection()
  const { slug } = await params
  const sb = await createClient()

  // Fetch journal
  const { data: journal } = await sb
    .from('journals')
    .select('*')
    .eq('slug', slug)
    .eq('active', true)
    .single()

  if (!journal) notFound()

  // Fetch editorial board
  const { data: board } = await sb
    .from('editorial_board')
    .select('*')
    .eq('journal_id', journal.id)
    .order('sort_order')

  // Fetch published articles
  const { data: allArticles } = await sb
    .from('articles')
    .select('*')
    .eq('journal_id', journal.id)
    .eq('status', 'published')
    .order('created_at', { ascending: false })

  const articles = allArticles ?? []

  const currentArticles = articles.filter(
    a => (a.volume === journal.current_volume && a.issue === journal.current_issue) || (a.volume === null && a.issue === null)
  )
  const archiveArticles = articles.filter(
    a => !(a.volume === journal.current_volume && a.issue === journal.current_issue)
  )

  const publicationTypes: string[] = Array.isArray(journal.publication_types)
    ? journal.publication_types
    : []

  return (
    <div className="min-h-screen bg-white">
      {/* Journal Hero */}
      <div className="text-white relative overflow-hidden" style={{ backgroundColor: journal.cover_color }}>
        <div className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: 'linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <div className="w-20 h-20 rounded-2xl flex items-center justify-center shrink-0 shadow-lg"
              style={{ backgroundColor: journal.accent_color }}>
              <BookMarked className="w-10 h-10 text-white" />
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap gap-2 mb-3">
                {journal.issn && (
                  <span className="text-[11px] font-medium bg-white/10 px-2.5 py-1 rounded-full text-white/80">
                    ISSN: {journal.issn}
                  </span>
                )}
                {journal.eissn && (
                  <span className="text-[11px] font-medium bg-white/10 px-2.5 py-1 rounded-full text-white/80">
                    E-ISSN: {journal.eissn}
                  </span>
                )}
                {journal.frequency && (
                  <span className="text-[11px] font-medium bg-white/10 px-2.5 py-1 rounded-full text-white/80">
                    {journal.frequency}
                  </span>
                )}
                {journal.impact_factor && (
                  <span className="text-[11px] font-medium bg-white/10 px-2.5 py-1 rounded-full text-white/80">
                    IF: {journal.impact_factor}
                  </span>
                )}
              </div>
              <h1 className="text-2xl sm:text-4xl font-bold tracking-tight leading-tight mb-2">
                {journal.name}
              </h1>
              <p className="text-white/70 text-sm max-w-2xl leading-relaxed">{journal.description}</p>
              {publicationTypes.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-3">
                  {publicationTypes.map((pt: string) => (
                    <span key={pt} className="text-[10px] font-medium bg-white/10 px-2 py-0.5 rounded-full text-white/80">
                      {pt}
                    </span>
                  ))}
                </div>
              )}
            </div>
            <Link
              href={`/journals/${journal.slug}/submit`}
              className="shrink-0 font-semibold px-5 py-3 rounded-lg text-sm transition-colors shadow-lg"
              style={{ backgroundColor: journal.accent_color, color: journal.cover_color }}
            >
              Submit Manuscript
            </Link>
          </div>
        </div>
      </div>

      {/* Sub-Nav */}
      <JournalNav slug={journal.slug} accentColor={journal.accent_color} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-10">

            {/* Current Issue */}
            <section id="current-issue">
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-xl font-bold text-[#0f2744]">
                  Current Issue — Vol. {journal.current_volume}, No. {journal.current_issue} ({journal.current_year})
                </h2>
              </div>
              {currentArticles.length === 0 ? (
                <div className="bg-gray-50 rounded-xl shadow-sm p-10 text-center">
                  <FileText className="w-8 h-8 text-gray-300 mx-auto mb-2" />
                  <p className="text-sm text-gray-400">No articles published in this issue yet.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {currentArticles.map(article => (
                    <ArticleCard key={article.id} article={article} accentColor={journal.accent_color} journalSlug={journal.slug} />
                  ))}
                </div>
              )}
            </section>

            {/* Archives */}
            {archiveArticles.length > 0 && (
              <section id="archives">
                <h2 className="text-xl font-bold text-[#0f2744] mb-5">Archives</h2>
                <div className="space-y-4">
                  {archiveArticles.map(article => (
                    <ArticleCard key={article.id} article={article} accentColor={journal.accent_color} journalSlug={journal.slug} />
                  ))}
                </div>
              </section>
            )}

            {/* Author Guidelines */}
            <section id="author-guidelines" className="bg-gray-50 rounded-2xl shadow-sm p-6">
              <h2 className="text-xl font-bold text-[#0f2744] mb-4">Author Guidelines</h2>
              <div className="space-y-3 text-sm text-gray-600 leading-relaxed">
                <p><strong className="text-gray-900">Manuscript Preparation:</strong> Submit in PDF or DOCX format, double-spaced, 12pt Times New Roman, with numbered lines. Maximum 10,000 words excluding references.</p>
                <p><strong className="text-gray-900">Abstract:</strong> Structured abstract of 200–300 words with Background, Methods, Results, and Conclusions sections.</p>
                <p><strong className="text-gray-900">References:</strong> APA 7th edition. All references must be cited in text. DOIs required where available.</p>
                <p><strong className="text-gray-900">Peer Review:</strong> Double-blind peer review. Remove all identifying information from the manuscript file.</p>
                <p><strong className="text-gray-900">Ethics:</strong> Research involving human subjects must include IRB/ethics committee approval statement.</p>
                {publicationTypes.length > 0 && (
                  <p><strong className="text-gray-900">Accepted Article Types:</strong> {publicationTypes.join(', ')}.</p>
                )}
              </div>
              <Link
                href={`/journals/${journal.slug}/submit`}
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold px-4 py-2.5 rounded-lg transition-colors text-white"
                style={{ backgroundColor: journal.accent_color }}
              >
                <FileText className="w-4 h-4" /> Start Submission
              </Link>
            </section>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            {/* About */}
            <div className="bg-gray-50 rounded-2xl shadow-sm p-5">
              <h3 className="font-bold text-[#0f2744] mb-3 text-sm uppercase tracking-wider">About</h3>
              <p className="text-xs text-gray-600 leading-relaxed">{journal.scope}</p>
            </div>

            {/* Editor */}
            {journal.editor && (
              <div className="bg-gray-50 rounded-2xl shadow-sm p-5">
                <h3 className="font-bold text-[#0f2744] mb-3 text-sm uppercase tracking-wider">Editor-in-Chief</h3>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0"
                    style={{ backgroundColor: journal.cover_color }}>
                    {journal.editor.split(' ').slice(1, 3).map((n: string) => n[0]).join('')}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-gray-900">{journal.editor}</div>
                    <div className="text-xs text-gray-500">{journal.editor_affiliation}</div>
                  </div>
                </div>
              </div>
            )}

            {/* Editorial Board */}
            {board && board.length > 0 && (
              <div id="editorial-board" className="bg-gray-50 rounded-2xl border border-gray-200 p-5">
                <h3 className="font-bold text-[#0f2744] mb-3 text-sm uppercase tracking-wider">Editorial Board</h3>
                <div className="space-y-3">
                  {board.map(member => (
                    <div key={member.id} className="flex items-start gap-2.5">
                      <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-[10px] font-bold shrink-0 mt-0.5"
                        style={{ backgroundColor: journal.accent_color }}>
                        {member.name.split(' ').slice(-2).map((n: string) => n[0]).join('')}
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-gray-900">{member.name}</div>
                        <div className="text-[11px] text-gray-500">{member.role}</div>
                        <div className="text-[11px] text-gray-400">{member.affiliation}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Quick Links */}
            <div className="bg-gray-50 rounded-2xl border border-gray-200 p-5">
              <h3 className="font-bold text-[#0f2744] mb-3 text-sm uppercase tracking-wider">Quick Links</h3>
              <div className="space-y-2">
                {[
                  { label: 'Submit Manuscript',  href: `/journals/${journal.slug}/submit` },
                  { label: 'Author Guidelines',  href: `#author-guidelines` },
                  { label: 'Editorial Board',    href: `#editorial-board` },
                  { label: 'Archives',           href: `#archives` },
                ].map(link => (
                  <Link key={link.label} href={link.href}
                    className="flex items-center justify-between text-xs text-gray-600 hover:text-[#0f2744] py-1.5 border-b border-gray-100 last:border-0 transition-colors">
                    {link.label}
                    <ExternalLink className="w-3 h-3 text-gray-400" />
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}
