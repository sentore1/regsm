'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { FileText, Clock, Eye, RefreshCw, CheckCircle, XCircle, BookOpen, ArrowRight } from 'lucide-react'

type Submission = {
  id: string
  title: string
  journal_slug: string
  status: string
  created_at: string
  updated_at: string
  keywords: string
  abstract: string
}

const statusConfig: Record<string, { label: string; color: string; icon: React.ElementType; description: string }> = {
  submitted: {
    label: 'Submitted',
    color: 'bg-blue-100 text-blue-700',
    icon: FileText,
    description: 'Your manuscript has been received and is awaiting assignment to a handling editor.',
  },
  under_review: {
    label: 'Under Review',
    color: 'bg-yellow-100 text-yellow-700',
    icon: Eye,
    description: 'Your manuscript is currently being reviewed by independent peer reviewers.',
  },
  revisions_required: {
    label: 'Revisions Required',
    color: 'bg-orange-100 text-orange-700',
    icon: RefreshCw,
    description: 'Reviewer comments have been sent to you. Please submit your revised manuscript.',
  },
  accepted: {
    label: 'Accepted',
    color: 'bg-green-100 text-green-700',
    icon: CheckCircle,
    description: 'Congratulations — your manuscript has been accepted for publication.',
  },
  published: {
    label: 'Published',
    color: 'bg-emerald-100 text-emerald-700',
    icon: BookOpen,
    description: 'Your article is live and freely available to readers worldwide.',
  },
  rejected: {
    label: 'Rejected',
    color: 'bg-red-100 text-red-700',
    icon: XCircle,
    description: 'Your manuscript was not accepted. Please review the editorial feedback before resubmitting.',
  },
}

const statusOrder = ['submitted', 'under_review', 'revisions_required', 'accepted', 'published']

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
}

function StatusPipeline({ current }: { current: string }) {
  if (current === 'rejected') return null
  return (
    <div className="flex items-center gap-0 overflow-x-auto pb-1">
      {statusOrder.map((s, i) => {
        const reached = statusOrder.indexOf(current) >= i
        const active = s === current
        const cfg = statusConfig[s]
        const Icon = cfg.icon
        return (
          <div key={s} className="flex items-center shrink-0">
            <div className={`flex flex-col items-center gap-1 ${active ? 'opacity-100' : reached ? 'opacity-80' : 'opacity-30'}`}>
              <div className={`w-7 h-7 rounded-full flex items-center justify-center border-2 transition-all ${
                active ? 'border-[#025134] bg-[#025134]' : reached ? 'border-[#025134] bg-white' : 'border-gray-200 bg-white'
              }`}>
                <Icon className={`w-3.5 h-3.5 ${active ? 'text-white' : reached ? 'text-[#025134]' : 'text-gray-300'}`} />
              </div>
              <span className={`text-[9px] font-medium whitespace-nowrap ${active ? 'text-[#025134]' : reached ? 'text-[#374151]' : 'text-[#9ca3af]'}`}>
                {cfg.label}
              </span>
            </div>
            {i < statusOrder.length - 1 && (
              <div className={`w-8 h-0.5 mb-4 mx-0.5 shrink-0 ${statusOrder.indexOf(current) > i ? 'bg-[#025134]' : 'bg-gray-200'}`} />
            )}
          </div>
        )
      })}
    </div>
  )
}

export default function TrackPage() {
  const [user, setUser] = useState<{ email: string } | null>(null)
  const [loading, setLoading] = useState(true)
  const [submissions, setSubmissions] = useState<Submission[]>([])
  const [selected, setSelected] = useState<Submission | null>(null)

  useEffect(() => {
    const supabase = createClient()
    supabase.auth.getUser().then(async ({ data: { user } }) => {
      if (!user) { setLoading(false); return }
      setUser({ email: user.email ?? '' })
      const { data } = await supabase
        .from('submissions')
        .select('id,title,journal_slug,status,created_at,updated_at,keywords,abstract')
        .eq('author_id', user.id)
        .order('created_at', { ascending: false })
      setSubmissions((data as Submission[]) ?? [])
      if (data && data.length > 0) setSelected(data[0] as Submission)
      setLoading(false)
    })
  }, [])

  return (
    <>
      {/* Hero */}
      <section
        className="relative text-white pt-16 pb-20"
        style={{
          backgroundColor: '#025134',
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-block text-[11px] font-semibold uppercase tracking-widest text-emerald-300/80 mb-4">
            Authors
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold leading-tight tracking-tight mb-4">
            Track Your Submission
          </h1>
          <p className="max-w-lg text-sm sm:text-[15px] text-emerald-100/80 leading-relaxed">
            Check the real-time status of every manuscript you have submitted to a REGSM journal.
          </p>
        </div>
      </section>

      <section className="bg-[#f7f8fa] min-h-[60vh] py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Loading */}
          {loading && (
            <div className="flex justify-center py-24">
              <div className="w-8 h-8 border-2 border-[#025134] border-t-transparent rounded-full animate-spin" />
            </div>
          )}

          {/* Unauthenticated */}
          {!loading && !user && (
            <div className="max-w-md mx-auto text-center pt-16">
              <div className="w-14 h-14 rounded-full bg-white border border-gray-200 flex items-center justify-center mx-auto mb-4">
                <Clock className="w-6 h-6 text-[#025134]" />
              </div>
              <h2 className="text-lg font-bold text-[#111827] mb-2">Sign in to track submissions</h2>
              <p className="text-sm text-[#6b7280] mb-7 leading-relaxed">
                Your submission history is linked to your REGSM author account. Sign in to see
                live status updates for all your manuscripts.
              </p>
              <div className="flex items-center justify-center gap-3">
                <Link
                  href="/auth/login"
                  className="px-5 py-2.5 bg-[#025134] text-white text-sm font-semibold rounded-md hover:bg-[#01442b] transition-colors"
                >
                  Sign in
                </Link>
                <Link
                  href="/auth/register"
                  className="px-5 py-2.5 border border-gray-200 text-[#374151] text-sm font-medium rounded-md bg-white hover:bg-gray-50 transition-colors"
                >
                  Create account
                </Link>
              </div>
            </div>
          )}

          {/* No submissions yet */}
          {!loading && user && submissions.length === 0 && (
            <div className="max-w-md mx-auto text-center pt-16">
              <div className="w-14 h-14 rounded-full bg-white border border-gray-200 flex items-center justify-center mx-auto mb-4">
                <FileText className="w-6 h-6 text-[#025134]" />
              </div>
              <h2 className="text-lg font-bold text-[#111827] mb-2">No submissions yet</h2>
              <p className="text-sm text-[#6b7280] mb-7 leading-relaxed">
                You haven't submitted a manuscript yet. Browse our journals to get started.
              </p>
              <div className="flex items-center justify-center gap-3">
                <Link
                  href="/#journals"
                  className="px-5 py-2.5 bg-[#025134] text-white text-sm font-semibold rounded-md hover:bg-[#01442b] transition-colors"
                >
                  Browse journals
                </Link>
                <Link
                  href="/author-guidelines"
                  className="px-5 py-2.5 border border-gray-200 text-[#374151] text-sm font-medium rounded-md bg-white hover:bg-gray-50 transition-colors"
                >
                  Author guidelines
                </Link>
              </div>
            </div>
          )}

          {/* Submissions list + detail */}
          {!loading && user && submissions.length > 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">

              {/* List */}
              <div className="lg:col-span-2 space-y-3">
                <p className="text-[11px] font-semibold uppercase tracking-widest text-[#9ca3af] mb-3">
                  {submissions.length} submission{submissions.length !== 1 ? 's' : ''}
                </p>
                {submissions.map(sub => {
                  const cfg = statusConfig[sub.status] ?? statusConfig.submitted
                  const Icon = cfg.icon
                  return (
                    <button
                      key={sub.id}
                      onClick={() => setSelected(sub)}
                      className={`w-full text-left bg-white rounded-xl border p-4 transition-all hover:shadow-sm ${
                        selected?.id === sub.id ? 'border-[#025134]/30 ring-1 ring-[#025134]/10' : 'border-gray-200/75'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <p className="text-xs font-semibold text-[#111827] leading-snug line-clamp-2">
                          {sub.title}
                        </p>
                        <ArrowRight className="w-3.5 h-3.5 text-[#9ca3af] shrink-0 mt-0.5" />
                      </div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className={`inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full ${cfg.color}`}>
                          <Icon className="w-2.5 h-2.5" />
                          {cfg.label}
                        </span>
                        <span className="text-[10px] text-[#9ca3af]">{formatDate(sub.created_at)}</span>
                      </div>
                    </button>
                  )
                })}
              </div>

              {/* Detail panel */}
              {selected && (() => {
                const cfg = statusConfig[selected.status] ?? statusConfig.submitted
                const Icon = cfg.icon
                return (
                  <div className="lg:col-span-3 bg-white rounded-xl border border-gray-200/75 p-6 h-fit shadow-sm">
                    <div className="mb-5">
                      <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full mb-3 ${cfg.color}`}>
                        <Icon className="w-3.5 h-3.5" />
                        {cfg.label}
                      </span>
                      <h2 className="text-base font-bold text-[#111827] leading-snug mb-1">{selected.title}</h2>
                      <p className="text-xs text-[#9ca3af]">
                        Submitted {formatDate(selected.created_at)}
                        {selected.updated_at !== selected.created_at && ` · Updated ${formatDate(selected.updated_at)}`}
                      </p>
                    </div>

                    <div className="mb-6">
                      <p className="text-xs font-semibold text-[#374151] mb-1">Current status</p>
                      <div className="bg-[#f7f8fa] rounded-lg border border-gray-100 p-3">
                        <p className="text-xs text-[#6b7280] leading-relaxed">{cfg.description}</p>
                      </div>
                    </div>

                    {/* Pipeline */}
                    <div className="mb-6">
                      <p className="text-xs font-semibold text-[#374151] mb-3">Progress</p>
                      <StatusPipeline current={selected.status} />
                    </div>

                    {/* Metadata */}
                    <div className="space-y-3 border-t border-gray-100 pt-5">
                      {[
                        { label: 'Journal', value: selected.journal_slug.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase()) },
                        { label: 'Submission ID', value: selected.id.slice(0, 8).toUpperCase() },
                        { label: 'Keywords', value: selected.keywords || '—' },
                      ].map(({ label, value }) => (
                        <div key={label} className="flex gap-4">
                          <span className="text-xs font-semibold text-[#374151] w-28 shrink-0">{label}</span>
                          <span className="text-xs text-[#6b7280] leading-relaxed">{value}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-6 flex items-center gap-3 flex-wrap">
                      <Link
                        href="/dashboard"
                        className="px-4 py-2 text-xs font-semibold text-white bg-[#025134] hover:bg-[#01442b] rounded-md transition-colors"
                      >
                        Open dashboard
                      </Link>
                      <Link
                        href="/contact"
                        className="px-4 py-2 text-xs font-medium text-[#374151] border border-gray-200 bg-white hover:bg-gray-50 rounded-md transition-colors"
                      >
                        Contact editorial office
                      </Link>
                    </div>
                  </div>
                )
              })()}
            </div>
          )}

        </div>
      </section>
    </>
  )
}
