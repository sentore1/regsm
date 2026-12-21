'use client'
import { useState } from 'react'
import { Search } from 'lucide-react'
import Link from 'next/link'

type Article = {
  id: string
  title: string
  authors: string[] | null
  abstract: string | null
  keywords: string[] | null
  volume: number | null
  issue: number | null
  year: number | null
}

type Props = {
  articles: Article[]
  journalSlug: string
  accentColor: string
}

export default function JournalSearchClient({ articles, journalSlug, accentColor }: Props) {
  const [query, setQuery] = useState('')

  const results = query.trim().length > 1
    ? articles.filter(a =>
        a.title.toLowerCase().includes(query.toLowerCase()) ||
        a.abstract?.toLowerCase().includes(query.toLowerCase()) ||
        a.keywords?.some(k => k.toLowerCase().includes(query.toLowerCase())) ||
        a.authors?.some(au => au.toLowerCase().includes(query.toLowerCase()))
      )
    : []

  return (
    <div className="max-w-2xl mx-auto relative">
      <div className="flex items-center bg-white rounded-xl overflow-hidden border border-gray-200 shadow-lg">
        <Search className="w-4 h-4 text-gray-400 ml-4 shrink-0" />
        <input
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Search articles in this journal…"
          className="flex-1 px-3 py-3.5 text-gray-900 text-sm outline-none placeholder:text-gray-300"
        />
        <button 
          className="text-white text-sm font-medium px-5 py-3.5 transition-colors hover:opacity-90"
          style={{ backgroundColor: accentColor }}
        >
          Search
        </button>
      </div>

      {results.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-xl border border-gray-200 z-20 max-h-80 overflow-y-auto text-left">
          {results.map(a => (
            <Link
              key={a.id}
              href={`/journals/${journalSlug}/article/${a.id}`}
              className="block px-4 py-3 hover:bg-gray-50 border-b border-gray-100 last:border-0"
              onClick={() => setQuery('')}
            >
              <div className="text-xs font-semibold text-gray-900 leading-snug mb-0.5 line-clamp-1">
                {a.title}
              </div>
              <div className="text-[11px] text-gray-500">
                {a.authors?.join(', ')}
                {a.volume && ` · Vol. ${a.volume}, No. ${a.issue} (${a.year})`}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
