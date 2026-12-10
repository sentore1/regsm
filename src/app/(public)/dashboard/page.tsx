'use client'
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { FileText, Clock, CheckCircle, XCircle, RefreshCw, BookOpen, Plus, LogOut, Trash2 } from 'lucide-react'

type Submission = {
  id: string
  journal_slug: string
  title: string
  status: string
  created_at: string
  authors_list: string
  review_comment: string | null
}

type Journal = {
  id: string
  slug: string
  name: string
  short_name: string
  cover_color: string
  impact_factor: string | null
  frequency: string | null
}

const STATUS_CONFIG: Record<string, { label: string; color: string; icon: any }> = {
  submitted:          { label: 'Submitted',          color: 'bg-blue-600 text-white',        icon: Clock },
  under_review:       { label: 'Under Review',       color: 'bg-yellow-500 text-white',      icon: RefreshCw },
  revisions_required: { label: 'Revisions Required', color: 'bg-orange-600 text-white',      icon: RefreshCw },
  accepted:           { label: 'Accepted',           color: 'bg-green-600 text-white',       icon: CheckCircle },
  published:          { label: 'Published',          color: 'bg-emerald-700 text-white',     icon: BookOpen },
  rejected:           { label: 'Rejected',           color: 'bg-red-600 text-white',         icon: XCircle },
}

export default function DashboardPage() {
  const router = useRouter()
  const [user,        setUser]        = useState<any>(null)
  const [profile,     setProfile]     = useState<any>(null)
  const [submissions, setSubmissions] = useState<Submission[]>([])
  const [journals,    setJournals]    = useState<Journal[]>([])
  const [loading,     setLoading]     = useState(true)

  useEffect(() => {
    async function load() {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      setUser(user)
      if (!user) { setLoading(false); return }

      const [{ data: prof }, { data: subs }, { data: jrnls }] = await Promise.all([
        supabase.from('profiles').select('*').eq('id', user.id).single(),
        supabase.from('submissions').select('*').eq('author_id', user.id).order('created_at', { ascending: false }),
        supabase.from('journals').select('id, slug, name, short_name, cover_color, impact_factor, frequency').eq('active', true).order('name'),
      ])
      setProfile(prof)
      setSubmissions(subs ?? [])
      setJournals(jrnls ?? [])
      setLoading(false)
    }
    load()
  }, [])

  if (loading) return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-[#0f2744] border-t-transparent rounded-full animate-spin" />
    </div>
  )

  async function deleteSubmission(id: string) {
    if (!confirm('Are you sure you want to delete this submission? This cannot be undone.')) return
    const supabase = createClient()
    const { error } = await supabase.from('submissions').delete().eq('id', id)
    if (error) { alert('Failed to delete: ' + error.message); return }
    setSubmissions(prev => prev.filter(s => s.id !== id))
  }

  async function signOut() {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push('/')
    router.refresh()
  }
  if (!user) return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="text-center max-w-sm">
        <div className="w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
          <FileText className="w-7 h-7 text-gray-400" />
        </div>
        <h2 className="text-xl font-bold text-[#0f2744] mb-2">Sign in to access your dashboard</h2>
        <p className="text-gray-500 text-sm mb-6">Track your submissions, manage reviews, and monitor publication status.</p>
        <div className="flex gap-3 justify-center">
          <Link href="/auth/login"
            className="bg-[#0f2744] text-white text-sm font-semibold px-5 py-2.5 rounded-lg hover:bg-[#1a3a5c] transition-colors">
            Sign In
          </Link>
          <Link href="/auth/register"
            className="border border-gray-200 text-gray-700 text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-gray-50 transition-colors">
            Register
          </Link>
        </div>
      </div>
    </div>
  )

  const statusCounts = Object.keys(STATUS_CONFIG).reduce((acc, k) => {
    acc[k] = submissions.filter(s => s.status === k).length
    return acc
  }, {} as Record<string, number>)

  // Show admin link if user is editor/admin
  const isAdmin = profile?.role === 'admin' || profile?.role === 'editor'

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-[#0f2744] text-white py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div>
            <p className="text-white/60 text-xs mb-1">Author Dashboard</p>
            <h1 className="text-2xl font-bold">Welcome, {profile?.full_name ?? user.email?.split('@')[0]}</h1>
            <p className="text-white/60 text-sm mt-1">{profile?.affiliation ?? 'No affiliation set'}</p>
          </div>
          <div className="hidden sm:flex gap-3 items-center">
            <Link href="/dashboard/submit"
              className="flex items-center gap-1.5 bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-semibold px-3 py-2 rounded-lg transition-colors">
              <Plus className="w-3.5 h-3.5" /> New Submission
            </Link>
            {isAdmin && (
              <Link href="/admin"
                className="flex items-center gap-1.5 bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-semibold px-3 py-2 rounded-lg transition-colors">
                Admin Panel →
              </Link>
            )}
            <button onClick={signOut}
              className="flex items-center gap-1.5 bg-red-500 hover:bg-red-600 text-white text-xs font-semibold px-3 py-2 rounded-lg transition-colors">
              <LogOut className="w-3.5 h-3.5" /> Sign Out
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Status Summary */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-8">
          {Object.entries(STATUS_CONFIG).map(([key, cfg]) => {
            const Icon = cfg.icon
            return (
              <div key={key} className="bg-white rounded-xl shadow-sm p-4 text-center">
                <Icon className="w-4 h-4 mx-auto mb-1.5 text-gray-400" />
                <div className="text-2xl font-bold text-[#0f2744]">{statusCounts[key] ?? 0}</div>
                <div className="text-[11px] text-gray-500 mt-0.5 leading-tight">{cfg.label}</div>
              </div>
            )
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Submissions list */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
                <h2 className="font-bold text-[#0f2744]">My Submissions</h2>
                <span className="text-xs text-gray-400">{submissions.length} total</span>
              </div>

              {submissions.length === 0 ? (
                <div className="py-16 text-center">
                  <FileText className="w-10 h-10 text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-500 text-sm font-medium">No submissions yet</p>
                  <p className="text-gray-400 text-xs mt-1 mb-5">Submit your first manuscript to get started</p>
                  <Link href="/dashboard/submit"
                    className="bg-[#0f2744] text-white text-xs font-semibold px-4 py-2 rounded-lg hover:bg-[#1a3a5c] transition-colors">
                    Submit Manuscript
                  </Link>
                </div>
              ) : (
                <div className="divide-y divide-gray-100">
                  {submissions.map(sub => {
                    const cfg  = STATUS_CONFIG[sub.status] ?? STATUS_CONFIG.submitted
                    const Icon = cfg.icon
                    const journal = journals.find(j => j.slug === sub.journal_slug)
                    return (
                      <div key={sub.id} className="px-5 py-4 hover:bg-gray-50 transition-colors">
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex-1 min-w-0">
                            <h3 className="text-sm font-semibold text-[#0f2744] leading-snug line-clamp-2 mb-1">{sub.title}</h3>
                            <p className="text-xs text-gray-400">
                              {journal?.short_name ?? sub.journal_slug} · {new Date(sub.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                            </p>
                            {/* Review comment — shown to author when status is revisions_required or any status with a comment */}
                            {sub.review_comment && (
                              <div className="mt-2 bg-orange-600 rounded-lg px-3 py-2.5">
                                <p className="text-[11px] font-semibold text-white mb-1 uppercase tracking-wide">Editor Comment</p>
                                <p className="text-xs text-white leading-relaxed">{sub.review_comment}</p>
                              </div>
                            )}
                            <div className="flex items-center gap-2 mt-3">
                              {sub.status === 'revisions_required' && (
                                <Link href={`/dashboard/resubmit/${sub.id}`}
                                  className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-white bg-[#0f2744] hover:bg-[#1a3a5c] px-3 py-1.5 rounded-lg transition-colors">
                                  <RefreshCw className="w-3 h-3" /> Edit & Resubmit
                                </Link>
                              )}
                              <button onClick={() => deleteSubmission(sub.id)}
                                className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-white bg-red-500 hover:bg-red-600 px-3 py-1.5 rounded-lg transition-colors">
                                <Trash2 className="w-3 h-3" /> Delete
                              </button>
                            </div>
                          </div>
                          <span className={`shrink-0 inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full ${cfg.color}`}>
                            <Icon className="w-3 h-3" /> {cfg.label}
                          </span>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* Quick submit */}
            <div className="bg-white rounded-2xl shadow-sm p-5">
              <h3 className="font-bold text-[#0f2744] mb-4 text-sm">Submit to a Journal</h3>
              {journals.length === 0 ? (
                <p className="text-xs text-gray-400">No journals available.</p>
              ) : (
                <div className="space-y-3">
                  {journals.map(j => (
                    <Link key={j.id} href={`/journals/${j.slug}/submit`}
                      className="flex items-center gap-3 p-3 rounded-xl border border-gray-100 hover:border-gray-300 hover:bg-gray-50 transition-all group">
                      <div className="w-9 h-9 rounded-lg flex items-center justify-center text-white text-[10px] font-bold shrink-0"
                        style={{ backgroundColor: j.cover_color }}>
                        {j.short_name.slice(0, 2)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-semibold text-gray-900 leading-tight line-clamp-1">{j.name}</div>
                        <div className="text-[11px] text-gray-400 mt-0.5">
                          {j.impact_factor ? `IF ${j.impact_factor}` : ''}
                          {j.impact_factor && j.frequency ? ' · ' : ''}
                          {j.frequency ?? ''}
                        </div>
                      </div>
                      <Plus className="w-4 h-4 text-gray-400 group-hover:text-[#0f2744] shrink-0 transition-colors" />
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Profile card */}
            <div className="bg-white rounded-2xl shadow-sm p-5">
              <h3 className="font-bold text-[#0f2744] mb-3 text-sm">Profile</h3>
              <div className="space-y-2 text-xs text-gray-600">
                <div className="flex justify-between">
                  <span className="text-gray-400">Email</span>
                  <span className="font-medium text-gray-900 truncate ml-2">{user.email}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Role</span>
                  <span className="font-medium text-gray-900 capitalize">{profile?.role ?? 'Author'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Affiliation</span>
                  <span className="font-medium text-gray-900 truncate ml-2">{profile?.affiliation ?? '—'}</span>
                </div>
              </div>
              {isAdmin && (
                <Link href="/admin"
                  className="mt-4 flex items-center justify-center gap-2 w-full bg-[#0f2744] hover:bg-[#1a3a5c] text-white text-xs font-semibold px-4 py-2 rounded-lg transition-colors">
                  Go to Admin Panel →
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
