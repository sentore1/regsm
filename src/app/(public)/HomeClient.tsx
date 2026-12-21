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
      <div className="bg-blue-900 text-white text-[11px] sm:text-xs py-2 px-4 text-center tracking-wide border-b border-blue-800">
        <span className="inline-flex items-center gap-1.5 justify-center">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-white/70" />
          <span>Open access with responsible peer-review and publication ethics.</span>
        </span>
      </div>

      {/* Hero */}
      <section className="relative text-black pt-4 pb-16 sm:pb-20"
        style={{
          backgroundColor: '#FFFFFF',
        }}>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center mt-10 sm:mt-14">
          <h1 className="text-2xl sm:text-3xl font-bold text-black leading-tight tracking-tight mb-4">
            Peer-reviewed journals across<br />disciplines for african science.
          </h1>
          <p className="max-w-xl mx-auto text-xs sm:text-sm md:text-[15px] text-gray-700 leading-relaxed font-normal mb-6">
            Submit, review, and discover cutting-edge research.
          </p>

          {/* Search */}
          <div id="search" className="max-w-2xl mx-auto relative">
            <div className="flex items-center bg-white rounded-xl overflow-hidden border border-gray-200 shadow-lg">
              <Search className="w-4 h-4 text-gray-400 ml-4 shrink-0" />
              <input
                type="text"
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Search articles, authors, keywords…"
                className="flex-1 px-3 py-3.5 text-gray-900 text-sm outline-none placeholder:text-gray-500"
              />
              <button className="bg-[#0083FF] hover:bg-[#0070DD] text-white text-sm font-medium px-5 py-3.5 transition-colors">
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

        {/* Journals Grid */}
        <div id="journals" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
            <div>
              <span className="block text-[11px] font-semibold uppercase tracking-wider text-black mb-1.5">Our Publications</span>
              <h2 className="text-2xl sm:text-[28px] font-bold text-[#111827] tracking-tight">Hosted Journals</h2>
              <p className="text-xs sm:text-sm text-[#6b7280] mt-1">Peer-reviewed, open-access journals spanning key research disciplines.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {journals.map(journal => (
              <Link key={journal.id} href={`/journals/${journal.slug}`}
                className="group bg-white rounded-xl border border-gray-200/75 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col">
                <div className="aspect-[16/5] overflow-hidden relative flex items-center justify-center"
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
                  <div className="relative px-5 py-3 w-full flex items-center justify-center h-full"
                    style={journal.cover_image_url ? { background: 'linear-gradient(to top, rgba(0,0,0,0.55) 0%, transparent 60%)' } : {}}>
                    <p className="text-white font-bold text-sm sm:text-base leading-tight text-center">{journal.name}</p>
                  </div>
                </div>
                <div className="p-4 flex-1 flex flex-col">
                  <p className="text-xs text-[#6b7280] leading-relaxed line-clamp-2">{journal.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA section */}
      <section className="bg-white pt-6 sm:pt-8 pb-12 overflow-hidden">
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
                className="px-4 py-2 text-xs sm:text-[13px] font-semibold text-white bg-[#0083FF] hover:bg-[#0070DD] rounded-md shadow-sm transition-colors">
                Get started
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="border-t border-blue-800/20 pt-6 pb-0" style={{ backgroundColor: '#1e3a8a' }}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/20">
            <div className="max-w-md">
              <h2 className="text-xl sm:text-2xl font-bold text-white leading-snug tracking-tight">
                Publish your research<br />with Regional Science Media
              </h2>
              <p className="text-xs sm:text-[13px] text-white/80 mt-2 leading-relaxed">
                Peer review, open access publishing, and a global readership across three high-impact journals.
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <Link href="/#journals"
                className="px-4 py-2 text-xs sm:text-[13px] font-medium text-white bg-white/15 hover:bg-white/25 rounded-md shadow-sm transition-colors">
                Browse journals
              </Link>
              <Link href="/auth/register"
                className="px-4 py-2 text-xs sm:text-[13px] font-semibold text-[#0083FF] bg-white hover:bg-blue-50 rounded-md shadow-sm transition-colors">
                Get started
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
