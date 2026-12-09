'use client'
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import AdminShell from './AdminShell'
import Link from 'next/link'
import { BookOpen, FileText, Inbox, Users, ArrowRight, Clock, CheckCircle } from 'lucide-react'

export default function AdminOverview() {
  const [stats, setStats] = useState({ journals: 0, articles: 0, submissions: 0, users: 0 })
  const [recentSubs, setRecentSubs] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      const sb = createClient()
      const [
        { count: jCount },
        { count: aCount },
        { count: sCount },
        { count: uCount },
        { data: subs },
      ] = await Promise.all([
        sb.from('journals').select('*', { count: 'exact', head: true }),
        sb.from('articles').select('*', { count: 'exact', head: true }),
        sb.from('submissions').select('*', { count: 'exact', head: true }),
        sb.from('profiles').select('*', { count: 'exact', head: true }),
        sb.from('submissions').select('id, title, status, created_at, journal_slug')
          .order('created_at', { ascending: false }).limit(5),
      ])
      setStats({
        journals: jCount ?? 0,
        articles: aCount ?? 0,
        submissions: sCount ?? 0,
        users: uCount ?? 0,
      })
      setRecentSubs(subs ?? [])
      setLoading(false)
    }
    load()
  }, [])

  const STATUS_COLOR: Record<string, string> = {
    submitted:          'bg-blue-100 text-blue-700',
    under_review:       'bg-yellow-100 text-yellow-700',
    revisions_required: 'bg-orange-100 text-orange-700',
    accepted:           'bg-green-100 text-green-700',
    published:          'bg-emerald-100 text-emerald-700',
    rejected:           'bg-red-100 text-red-700',
  }

  return (
    <AdminShell>
      <div className="max-w-5xl mx-auto space-y-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Overview</h1>
          <p className="text-sm text-gray-500 mt-1">Welcome to the REGSM admin panel.</p>
        </div>

        {/* Stat cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Journals',    value: stats.journals,    icon: BookOpen, href: '/admin/journals',    color: 'bg-blue-50 text-blue-600' },
            { label: 'Articles',    value: stats.articles,    icon: FileText, href: '/admin/articles',    color: 'bg-emerald-50 text-emerald-600' },
            { label: 'Submissions', value: stats.submissions, icon: Inbox,    href: '/admin/submissions', color: 'bg-orange-50 text-orange-600' },
            { label: 'Users',       value: stats.users,       icon: Users,    href: '/admin/users',       color: 'bg-purple-50 text-purple-600' },
          ].map(({ label, value, icon: Icon, href, color }) => (
            <Link key={label} href={href}
              className="bg-white rounded-xl border border-gray-200 p-5 flex items-center gap-4 hover:shadow-md transition-shadow group">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${color}`}>
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900">{loading ? '…' : value}</div>
                <div className="text-xs text-gray-500">{label}</div>
              </div>
              <ArrowRight className="w-4 h-4 text-gray-300 ml-auto group-hover:text-gray-500 transition-colors" />
            </Link>
          ))}
        </div>

        {/* Recent submissions */}
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
            <h2 className="font-bold text-gray-900 text-sm">Recent Submissions</h2>
            <Link href="/admin/submissions" className="text-xs text-emerald-600 hover:underline font-medium">View all</Link>
          </div>
          {loading ? (
            <div className="p-8 text-center text-gray-400 text-sm">Loading…</div>
          ) : recentSubs.length === 0 ? (
            <div className="p-8 text-center text-gray-400 text-sm">No submissions yet.</div>
          ) : (
            <div className="divide-y divide-gray-100">
              {recentSubs.map(sub => (
                <div key={sub.id} className="px-5 py-3.5 flex items-center gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-gray-900 truncate">{sub.title}</div>
                    <div className="text-xs text-gray-400 mt-0.5">
                      {sub.journal_slug} · {new Date(sub.created_at).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </div>
                  </div>
                  <span className={`shrink-0 text-[11px] font-semibold px-2 py-0.5 rounded-full capitalize ${STATUS_COLOR[sub.status] ?? 'bg-gray-100 text-gray-600'}`}>
                    {sub.status.replace('_', ' ')}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quick actions */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Link href="/admin/journals/new"
            className="bg-[#0f2744] hover:bg-[#1a3a5c] text-white rounded-xl p-5 flex items-center gap-3 transition-colors">
            <BookOpen className="w-5 h-5 shrink-0" />
            <div>
              <div className="text-sm font-bold">Add Journal</div>
              <div className="text-xs text-white/60 mt-0.5">Create a new journal</div>
            </div>
          </Link>
          <Link href="/admin/articles/new"
            className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl p-5 flex items-center gap-3 transition-colors">
            <FileText className="w-5 h-5 shrink-0" />
            <div>
              <div className="text-sm font-bold">Publish Article</div>
              <div className="text-xs text-white/60 mt-0.5">Add or publish an article</div>
            </div>
          </Link>
          <Link href="/admin/submissions"
            className="bg-orange-500 hover:bg-orange-600 text-white rounded-xl p-5 flex items-center gap-3 transition-colors">
            <Inbox className="w-5 h-5 shrink-0" />
            <div>
              <div className="text-sm font-bold">Review Submissions</div>
              <div className="text-xs text-white/60 mt-0.5">Manage incoming manuscripts</div>
            </div>
          </Link>
        </div>
      </div>
    </AdminShell>
  )
}
