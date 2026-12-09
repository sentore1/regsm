'use client'
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import AdminShell from '../AdminShell'
import Link from 'next/link'
import { Plus, Pencil, FileText, Globe, FileEdit } from 'lucide-react'

const STATUS_STYLE: Record<string, string> = {
  draft:     'bg-gray-100 text-gray-600',
  published: 'bg-emerald-100 text-emerald-700',
  retracted: 'bg-red-100 text-red-600',
}

export default function AdminArticlesPage() {
  const [articles, setArticles]   = useState<any[]>([])
  const [journals, setJournals]   = useState<any[]>([])
  const [filterJ,  setFilterJ]    = useState('')
  const [filterS,  setFilterS]    = useState('')
  const [loading,  setLoading]    = useState(true)

  async function load() {
    const sb = createClient()
    const [{ data: arts }, { data: jrnls }] = await Promise.all([
      sb.from('articles')
        .select('id, title, authors, status, volume, issue, year, journal_id, journals(name, short_name, cover_color)')
        .order('created_at', { ascending: false }),
      sb.from('journals').select('id, name, short_name').order('name'),
    ])
    setArticles(arts ?? [])
    setJournals(jrnls ?? [])
    setLoading(false)
  }

  useEffect(() => { load() }, [])

  async function setStatus(id: string, status: string) {
    const sb = createClient()
    await sb.from('articles').update({ status }).eq('id', id)
    setArticles(prev => prev.map(a => a.id === id ? { ...a, status } : a))
  }

  const filtered = articles.filter(a => {
    if (filterJ && a.journal_id !== filterJ) return false
    if (filterS && a.status !== filterS) return false
    return true
  })

  return (
    <AdminShell>
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Articles</h1>
            <p className="text-sm text-gray-500 mt-1">Manage all articles across journals.</p>
          </div>
          <Link href="/admin/articles/new"
            className="inline-flex items-center gap-2 bg-[#0f2744] hover:bg-[#1a3a5c] text-white text-sm font-semibold px-4 py-2.5 rounded-lg transition-colors shrink-0">
            <Plus className="w-4 h-4" /> New Article
          </Link>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3">
          <select value={filterJ} onChange={e => setFilterJ(e.target.value)}
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#0f2744] bg-white">
            <option value="">All journals</option>
            {journals.map(j => <option key={j.id} value={j.id}>{j.short_name} — {j.name}</option>)}
          </select>
          <select value={filterS} onChange={e => setFilterS(e.target.value)}
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#0f2744] bg-white">
            <option value="">All statuses</option>
            <option value="draft">Draft</option>
            <option value="published">Published</option>
            <option value="retracted">Retracted</option>
          </select>
          <span className="text-xs text-gray-400 self-center ml-1">{filtered.length} article{filtered.length !== 1 ? 's' : ''}</span>
        </div>

        {/* Table */}
        {loading ? (
          <div className="bg-white rounded-xl border border-gray-200 p-12 text-center text-gray-400">Loading…</div>
        ) : filtered.length === 0 ? (
          <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
            <FileText className="w-10 h-10 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500 font-medium text-sm">No articles found</p>
            <Link href="/admin/articles/new"
              className="mt-4 inline-block bg-[#0f2744] text-white text-xs font-semibold px-4 py-2 rounded-lg">
              Add first article
            </Link>
          </div>
        ) : (
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 text-xs text-gray-500 font-medium uppercase tracking-wider">
                  <th className="text-left px-5 py-3">Title</th>
                  <th className="text-left px-4 py-3 hidden sm:table-cell">Journal</th>
                  <th className="text-left px-4 py-3 hidden md:table-cell">Vol / Issue</th>
                  <th className="text-left px-4 py-3">Status</th>
                  <th className="text-right px-5 py-3">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filtered.map(a => {
                  const j = a.journals as any
                  return (
                    <tr key={a.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-5 py-4 max-w-xs">
                        <div className="font-medium text-gray-900 leading-snug line-clamp-2 text-sm">{a.title}</div>
                        {a.authors?.length > 0 && (
                          <div className="text-xs text-gray-400 mt-0.5 truncate">
                            {(a.authors as string[]).join(', ')}
                          </div>
                        )}
                      </td>
                      <td className="px-4 py-4 hidden sm:table-cell">
                        {j && (
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2 py-0.5 rounded-full text-white"
                            style={{ backgroundColor: j.cover_color }}>
                            {j.short_name}
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-4 hidden md:table-cell text-xs text-gray-500">
                        {a.volume && `Vol. ${a.volume}, No. ${a.issue} (${a.year})`}
                      </td>
                      <td className="px-4 py-4">
                        <select value={a.status}
                          onChange={e => setStatus(a.id, e.target.value)}
                          className={`text-xs font-semibold px-2.5 py-1 rounded-full border-0 cursor-pointer outline-none ${STATUS_STYLE[a.status]}`}>
                          <option value="draft">Draft</option>
                          <option value="published">Published</option>
                          <option value="retracted">Retracted</option>
                        </select>
                      </td>
                      <td className="px-5 py-4 text-right">
                        <Link href={`/admin/articles/${a.id}/edit`}
                          className="inline-flex items-center gap-1 text-xs font-medium text-gray-500 hover:text-[#0f2744] transition-colors">
                          <Pencil className="w-3.5 h-3.5" /> Edit
                        </Link>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </AdminShell>
  )
}
