'use client'
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import AdminShell from '../AdminShell'
import Link from 'next/link'
import { Plus, Pencil, BookOpen, ToggleLeft, ToggleRight, ChevronRight } from 'lucide-react'

export default function AdminJournalsPage() {
  const [journals, setJournals] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  async function load() {
    const sb = createClient()
    const { data } = await sb
      .from('journals')
      .select('id, slug, name, short_name, frequency, impact_factor, active, current_volume, current_issue, current_year, cover_color, accent_color')
      .order('name')
    setJournals(data ?? [])
    setLoading(false)
  }

  useEffect(() => { load() }, [])

  async function toggleActive(id: string, current: boolean) {
    const sb = createClient()
    await sb.from('journals').update({ active: !current }).eq('id', id)
    setJournals(prev => prev.map(j => j.id === id ? { ...j, active: !current } : j))
  }

  return (
    <AdminShell>
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Journals</h1>
            <p className="text-sm text-gray-500 mt-1">Manage your published journals.</p>
          </div>
          <Link href="/admin/journals/new"
            className="inline-flex items-center gap-2 bg-[#0f2744] hover:bg-[#1a3a5c] text-white text-sm font-semibold px-4 py-2.5 rounded-lg transition-colors">
            <Plus className="w-4 h-4" /> New Journal
          </Link>
        </div>

        {loading ? (
          <div className="bg-white rounded-xl border border-gray-200 p-12 text-center text-gray-400">Loading…</div>
        ) : journals.length === 0 ? (
          <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
            <BookOpen className="w-10 h-10 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500 font-medium text-sm">No journals yet</p>
            <Link href="/admin/journals/new" className="mt-4 inline-block bg-[#0f2744] text-white text-xs font-semibold px-4 py-2 rounded-lg">
              Create your first journal
            </Link>
          </div>
        ) : (
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 text-xs text-gray-500 font-medium uppercase tracking-wider">
                  <th className="text-left px-5 py-3">Journal</th>
                  <th className="text-left px-4 py-3 hidden sm:table-cell">Volume / Issue</th>
                  <th className="text-left px-4 py-3 hidden md:table-cell">Frequency</th>
                  <th className="text-left px-4 py-3 hidden md:table-cell">IF</th>
                  <th className="text-left px-4 py-3">Status</th>
                  <th className="text-right px-5 py-3">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {journals.map(j => (
                  <tr key={j.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg flex items-center justify-center text-white text-[10px] font-bold shrink-0"
                          style={{ backgroundColor: j.cover_color }}>
                          {j.short_name.slice(0, 2)}
                        </div>
                        <div>
                          <div className="font-semibold text-gray-900 leading-tight">{j.name}</div>
                          <div className="text-xs text-gray-400">{j.short_name} · {j.slug}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4 hidden sm:table-cell text-gray-600 text-xs">
                      Vol. {j.current_volume}, No. {j.current_issue} ({j.current_year})
                    </td>
                    <td className="px-4 py-4 hidden md:table-cell text-gray-600 text-xs">{j.frequency}</td>
                    <td className="px-4 py-4 hidden md:table-cell text-gray-600 text-xs">{j.impact_factor}</td>
                    <td className="px-4 py-4">
                      <button onClick={() => toggleActive(j.id, j.active)}
                        className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full transition-colors ${
                          j.active ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-500'
                        }`}>
                        {j.active
                          ? <><ToggleRight className="w-3.5 h-3.5" /> Active</>
                          : <><ToggleLeft className="w-3.5 h-3.5" /> Inactive</>}
                      </button>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <Link href={`/admin/journals/${j.id}/edit`}
                        className="inline-flex items-center gap-1 text-xs font-medium text-gray-500 hover:text-[#0f2744] transition-colors">
                        <Pencil className="w-3.5 h-3.5" /> Edit
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </AdminShell>
  )
}
