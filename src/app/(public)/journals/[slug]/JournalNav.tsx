'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const tabs = [
  { label: 'Current Issue', href: '' },
  { label: 'Archives', href: '#archives' },
  { label: 'Editorial Board', href: '#editorial-board' },
  { label: 'Author Guidelines', href: '#author-guidelines' },
]

export default function JournalNav({ slug, accentColor }: { slug: string; accentColor: string }) {
  return (
    <div className="bg-white border-b border-gray-200 sticky top-16 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-1 overflow-x-auto scrollbar-hide">
          {tabs.map(tab => (
            <a
              key={tab.label}
              href={`/journals/${slug}${tab.href}`}
              className="shrink-0 text-sm font-medium text-gray-500 hover:text-gray-900 px-4 py-3.5 border-b-2 border-transparent hover:border-gray-300 transition-colors whitespace-nowrap"
            >
              {tab.label}
            </a>
          ))}
          <Link
            href={`/journals/${slug}/submit`}
            className="ml-auto shrink-0 text-xs font-semibold px-4 py-2 my-2 rounded-lg text-white transition-colors"
            style={{ backgroundColor: accentColor }}
          >
            Submit Manuscript
          </Link>
        </div>
      </div>
    </div>
  )
}
