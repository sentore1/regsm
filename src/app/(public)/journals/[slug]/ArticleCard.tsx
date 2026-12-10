'use client'
import Link from 'next/link'
import { Download } from 'lucide-react'

export default function ArticleCard({
  article,
  accentColor,
  journalSlug,
}: {
  article: any
  accentColor: string
  journalSlug: string
}) {
  const authors: string[] = Array.isArray(article.authors) ? article.authors : []
  const keywords: string[] = Array.isArray(article.keywords) ? article.keywords : []

  const bibtex = `@article{${article.id},\n  title={${article.title}},\n  author={${authors.join(' and ')}},\n  year={${article.year}},\n  doi={${article.doi ?? ''}}\n}`

  const detailHref = `/journals/${journalSlug}/article/${article.id}`

  return (
    <div className="bg-white rounded-xl shadow-sm p-5 hover:shadow-md transition-all group">
      <div className="flex items-start justify-between gap-3 mb-2">
        <Link href={detailHref}
          className="font-semibold text-[#0f2744] text-sm leading-snug flex-1 group-hover:underline underline-offset-2">
          {article.title}
        </Link>
        {article.pdf_url && article.pdf_url !== '#' && (
          <a href={article.pdf_url} target="_blank" rel="noopener noreferrer"
            onClick={e => e.stopPropagation()}
            className="shrink-0 flex items-center gap-1 text-[11px] font-medium text-gray-500 hover:text-gray-900 bg-gray-100 hover:bg-gray-200 px-2 py-1 rounded transition-colors">
            <Download className="w-3 h-3" /> PDF
          </a>
        )}
      </div>
      {authors.length > 0 && (
        <p className="text-xs text-gray-500 mb-2">{authors.join(', ')}</p>
      )}
      {article.abstract && (
        <p className="text-xs text-gray-400 leading-relaxed mb-3 line-clamp-3">{article.abstract}</p>
      )}
      <div className="flex flex-wrap items-center gap-2">
        {keywords.slice(0, 4).map((kw: string) => (
          <span key={kw} className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">{kw}</span>
        ))}
        {article.pages && (
          <span className="ml-auto text-[11px] text-gray-400">pp. {article.pages}</span>
        )}
      </div>
      <div className="mt-3 pt-3 border-t border-gray-100 flex items-center justify-between text-[11px] text-gray-400">
        <span>
          {article.doi
            ? <>DOI: <a href={`https://doi.org/${article.doi}`} target="_blank" rel="noopener noreferrer"
                onClick={e => e.stopPropagation()}
                className="hover:underline" style={{ color: accentColor }}>{article.doi}</a></>
            : <Link href={detailHref} className="hover:underline" style={{ color: accentColor }}>Read article →</Link>
          }
        </span>
        {article.doi && (
          <button
            onClick={() => navigator.clipboard.writeText(bibtex).catch(() => {})}
            className="text-[11px] font-medium text-gray-500 hover:text-gray-900 bg-gray-100 hover:bg-gray-200 px-2 py-0.5 rounded transition-colors">
            Cite (BibTeX)
          </button>
        )}
      </div>
    </div>
  )
}
