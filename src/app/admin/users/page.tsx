'use client'
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import AdminShell from '../AdminShell'
import { Users } from 'lucide-react'

const ROLES = ['author', 'reviewer', 'editor', 'admin']
const ROLE_STYLE: Record<string, string> = {
  author:   'bg-gray-100 text-gray-600',
  reviewer: 'bg-blue-100 text-blue-700',
  editor:   'bg-purple-100 text-purple-700',
  admin:    'bg-red-100 text-red-700',
}

export default function AdminUsersPage() {
  const [users,   setUsers]   = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [search,  setSearch]  = useState('')

  useEffect(() => {
    async function load() {
      const sb = createClient()
      const { data } = await sb
        .from('profiles')
        .select('id, full_name, affiliation, role, created_at')
        .order('created_at', { ascending: false })
      setUsers(data ?? [])
      setLoading(false)
    }
    load()
  }, [])

  async function updateRole(id: string, role: string) {
    const sb = createClient()
    await sb.from('profiles').update({ role }).eq('id', id)
    setUsers(prev => prev.map(u => u.id === id ? { ...u, role } : u))
  }

  const filtered = users.filter(u => {
    if (!search.trim()) return true
    const q = search.toLowerCase()
    return (
      u.full_name?.toLowerCase().includes(q) ||
      u.affiliation?.toLowerCase().includes(q) ||
      u.role?.toLowerCase().includes(q)
    )
  })

  return (
    <AdminShell>
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Users</h1>
            <p className="text-sm text-gray-500 mt-1">Manage user roles and access.</p>
          </div>
        </div>

        {/* Search */}
        <input type="text" value={search} onChange={e => setSearch(e.target.value)}
          placeholder="Search by name, affiliation or role…"
          className="w-full max-w-sm border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#0f2744] focus:ring-1 focus:ring-[#0f2744]" />

        {loading ? (
          <div className="bg-white rounded-xl border border-gray-200 p-12 text-center text-gray-400">Loading…</div>
        ) : filtered.length === 0 ? (
          <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
            <Users className="w-10 h-10 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500 text-sm font-medium">No users found.</p>
          </div>
        ) : (
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 text-xs text-gray-500 font-medium uppercase tracking-wider">
                  <th className="text-left px-5 py-3">User</th>
                  <th className="text-left px-4 py-3 hidden sm:table-cell">Affiliation</th>
                  <th className="text-left px-4 py-3 hidden md:table-cell">Joined</th>
                  <th className="text-left px-5 py-3">Role</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filtered.map(u => (
                  <tr key={u.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-[#0f2744] flex items-center justify-center text-white text-xs font-bold shrink-0">
                          {u.full_name ? u.full_name.split(' ').slice(0,2).map((n: string) => n[0]).join('') : '?'}
                        </div>
                        <div>
                          <div className="font-semibold text-gray-900">{u.full_name ?? '—'}</div>
                          <div className="text-xs text-gray-400">{u.id.slice(0, 8)}…</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4 hidden sm:table-cell text-xs text-gray-500">{u.affiliation ?? '—'}</td>
                    <td className="px-4 py-4 hidden md:table-cell text-xs text-gray-500">
                      {new Date(u.created_at).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </td>
                    <td className="px-5 py-4">
                      <select value={u.role}
                        onChange={e => updateRole(u.id, e.target.value)}
                        className={`text-xs font-semibold px-2.5 py-1 rounded-full border-0 cursor-pointer outline-none ${ROLE_STYLE[u.role] ?? 'bg-gray-100 text-gray-600'}`}>
                        {ROLES.map(r => <option key={r} value={r} className="bg-white text-gray-900 font-normal capitalize">{r}</option>)}
                      </select>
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
