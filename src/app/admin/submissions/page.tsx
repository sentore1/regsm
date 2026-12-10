'use client'
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import AdminShell from '../AdminShell'
import Link from 'next/link'
import { ChevronDown, ChevronUp, FileText, ArrowRight, CheckCircle } from 'lucide-react'

const STATUSES = ['submitted', 'under_review', 'revisions_required', 'accepted', 'published', 'rejected']

const STATUS_STYLE: Record<string, string> = {
  submitted:          'bg-blue-100 text-blue-700',
  under_review:       'bg-yellow-100 text-yellow-700',
  revisions_required: 'bg-orange-100 text-orange-700',
  accepted:           'bg-green-100 text-green-700',
  published:          'bg-emerald-100 text-emerald-700',
  rejected:           'bg-red-100 text-red-700',
}

export default function AdminSubmissionsPage() {
  const [submissions, setSubmissions] = useState<any[]>([])
  const [filterS, setFilterS]         = useState('')
  const [filterJ, setFilterJ]         = useState('')
  const [journals, setJournals]       = useState<any[]>([])
  const [expanded, setExpanded]       = useState<string | null>(null)
  const [loading,  setLoading]        = useState(true)
  const [notes,    setNotes]          = useState<Record<string, string>>({})
  const [comments, setComments]       = useState<Record<string, string>>({})
  const [savingNote,    setSavingNote]    = useState<string | null>(null)
  const [savingComment, setSavingComment] = useState<string | null>(null)
  const [promoting, setPromoting]     = useState<string | null>(null)

  async function load() {
    const sb = createClient()
    const [{ data: subs }, { data: jrnls }] = await Promise.all([
      sb.from('submissions')
        .select('*, profiles(full_name, affiliation, role)')
        .order('created_at', { ascending: false }),
      sb.from('journals').select('id, name, short_name, slug').order('name'),
    ])
    setSubmissions(subs ?? [])
    setJournals(jrnls ?? [])
    // seed notes + comments state
    const n: Record<string, string> = {}
    const c: Record<string, string> = {}
    ;(subs ?? []).forEach((s: any) => {
      n[s.id] = s.editor_notes    ?? ''
      c[s.id] = s.review_comment  ?? ''
    })
    setNotes(n)
    setComments(c)
    setLoading(false)
  }

  useEffect(() => { load() }, [])

  async function updateStatus(id: string, status: string) {
    const sb = createClient()
    await sb.from('submissions').update({ status }).eq('id', id)
    setSubmissions(prev => prev.map(s => s.id === id ? { ...s, status } : s))
  }

  async function saveNotes(id: string) {
    setSavingNote(id)
    const sb = createClient()
    await sb.from('submissions').update({ editor_notes: notes[id] }).eq('id', id)
    setSavingNote(null)
  }

  async function saveComment(id: string) {
    setSavingComment(id)
    const sb = createClient()
    await sb.from('submissions').update({ review_comment: comments[id] }).eq('id', id)
    setSubmissions(prev => prev.map(s => s.id === id ? { ...s, review_comment: comments[id] } : s))
    setSavingComment(null)
  }

  async function promoteToArticle(sub: any) {
    setPromoting(sub.id)
    try {
      const sb = createClient()

      // Check if article already exists for this submission
      const { data: existing } = await sb
        .from('articles')
        .select('id')
        .eq('submission_id', sub.id)
        .maybeSingle()
      if (existing) {
        alert('This submission is already published on the site.')
        return
      }

      const { data: journal, error: je } = await sb.from('journals').select('id, current_volume, current_issue, current_year').eq('slug', sub.journal_slug).single()
      if (je) throw new Error('Journal lookup failed: ' + je.message)
      if (!journal) throw new Error('Journal not found for slug: ' + sub.journal_slug)
      const { error } = await sb.from('articles').insert({
        journal_id:    journal.id,
        title:         sub.title,
        authors:       sub.authors_list
                         ? sub.authors_list.split(';').map((a: string) => a.split(',')[0].trim()).filter(Boolean)
                         : [],
        abstract:      sub.abstract,
        keywords:      sub.keywords
                         ? sub.keywords.split(',').map((k: string) => k.trim()).filter(Boolean)
                         : [],
        status:        'published',
        submission_id: sub.id,
        pdf_url:       sub.file_url ?? null,
        volume:        journal.current_volume ?? null,
        issue:         journal.current_issue  ?? null,
        year:          journal.current_year   ?? null,
      })
      if (error) throw new Error(`Article insert failed: ${error.message} (code: ${error.code}, details: ${error.details})`)
      await updateStatus(sub.id, 'published')
      alert('Article published successfully! It will now appear on the landing page.')
      await load()
    } catch (e: any) {
      alert('Failed to promote: ' + e.message)
    } finally {
      setPromoting(null)
    }
  }

  const filtered = submissions.filter(s => {
    if (filterS && s.status !== filterS) return false
    if (filterJ && s.journal_slug !== filterJ) return false
    return true
  })

  const journalSlugs = [...new Set(submissions.map(s => s.journal_slug))]

  return (
    <AdminShell>
      <div className="max-w-5xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Submissions</h1>
          <p className="text-sm text-gray-500 mt-1">Review and manage incoming manuscript submissions.</p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3 items-center">
          <select value={filterS} onChange={e => setFilterS(e.target.value)}
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#0f2744] bg-white">
            <option value="">All statuses</option>
            {STATUSES.map(s => <option key={s} value={s}>{s.replace('_', ' ')}</option>)}
          </select>
          <select value={filterJ} onChange={e => setFilterJ(e.target.value)}
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#0f2744] bg-white">
            <option value="">All journals</option>
            {journalSlugs.map(s => {
              const j = journals.find(j => j.slug === s)
              return <option key={s} value={s}>{j ? `${j.short_name} — ${j.name}` : s}</option>
            })}
          </select>
          <span className="text-xs text-gray-400 ml-1">{filtered.length} submission{filtered.length !== 1 ? 's' : ''}</span>
        </div>

        {loading ? (
          <div className="bg-white rounded-xl border border-gray-200 p-12 text-center text-gray-400">Loading…</div>
        ) : filtered.length === 0 ? (
          <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
            <FileText className="w-10 h-10 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500 text-sm font-medium">No submissions found.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map(sub => {
              const isOpen = expanded === sub.id
              const journal = journals.find(j => j.slug === sub.journal_slug)
              const author = sub.profiles as any
              return (
                <div key={sub.id} className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                  {/* Row header */}
                  <button className="w-full px-5 py-4 flex items-center gap-3 text-left hover:bg-gray-50 transition-colors"
                    onClick={() => setExpanded(isOpen ? null : sub.id)}>
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-sm text-gray-900 leading-snug line-clamp-1">{sub.title}</div>
                      <div className="text-xs text-gray-400 mt-0.5 flex items-center gap-2 flex-wrap">
                        <span>{journal?.short_name ?? sub.journal_slug}</span>
                        <span className="text-gray-200">·</span>
                        <span>{author?.full_name ?? 'Unknown author'}</span>
                        <span className="text-gray-200">·</span>
                        <span>{new Date(sub.created_at).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                      </div>
                    </div>
                    <span className={`shrink-0 text-[11px] font-semibold px-2.5 py-1 rounded-full capitalize ${STATUS_STYLE[sub.status] ?? 'bg-gray-100 text-gray-600'}`}>
                      {sub.status.replace('_', ' ')}
                    </span>
                    {isOpen ? <ChevronUp className="w-4 h-4 text-gray-400 shrink-0" /> : <ChevronDown className="w-4 h-4 text-gray-400 shrink-0" />}
                  </button>

                  {/* Expanded detail */}
                  {isOpen && (
                    <div className="border-t border-gray-100 px-5 py-5 space-y-5">
                      {/* Meta */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                        <div className="space-y-2">
                          <Row label="Submission ID"  value={sub.id.slice(0, 8) + '…'} />
                          <Row label="Journal"        value={journal?.name ?? sub.journal_slug} />
                          <Row label="Author"         value={author?.full_name ?? '—'} />
                          <Row label="Affiliation"    value={author?.affiliation ?? '—'} />
                          <Row label="Authors listed" value={sub.authors_list ?? '—'} />
                        </div>
                        <div className="space-y-2">
                          <Row label="Submitted"  value={new Date(sub.created_at).toLocaleString()} />
                          <Row label="Keywords"   value={sub.keywords ?? '—'} />
                          <Row label="File"       value={sub.file_name ?? 'No file'} />
                          <Row label="Cover letter" value={sub.cover_letter ? '✓ Included' : '—'} />
                        </div>
                      </div>

                      {/* Abstract */}
                      {sub.abstract && (
                        <div>
                          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Abstract</p>
                          <p className="text-sm text-gray-700 leading-relaxed bg-gray-50 rounded-lg p-3">{sub.abstract}</p>
                        </div>
                      )}

                      {/* Review comment — visible to author */}
                      <div>
                        <label className="text-xs font-semibold text-orange-600 uppercase tracking-wider block mb-1.5">
                          Review Comment <span className="normal-case font-normal text-gray-400">(visible to author — use for revision requests)</span>
                        </label>
                        <div className="flex gap-2">
                          <textarea rows={3}
                            value={comments[sub.id] ?? ''}
                            onChange={e => setComments(prev => ({ ...prev, [sub.id]: e.target.value }))}
                            placeholder="Explain what revisions are needed. The author will see this in their dashboard…"
                            className="flex-1 border border-orange-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-orange-400 focus:ring-1 focus:ring-orange-200 resize-none bg-orange-50/30" />
                          <button onClick={() => saveComment(sub.id)}
                            disabled={savingComment === sub.id}
                            className="shrink-0 text-xs font-semibold text-white bg-orange-500 hover:bg-orange-600 disabled:opacity-60 px-3 py-2 rounded-lg transition-colors self-start min-w-[56px]">
                            {savingComment === sub.id ? (
                              <span className="flex items-center gap-1 justify-center">
                                <svg className="animate-spin w-3 h-3" fill="none" viewBox="0 0 24 24">
                                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                                </svg>
                                Sending
                              </span>
                            ) : 'Send'}
                          </button>
                        </div>
                        {sub.review_comment && (
                          <p className="text-[11px] text-orange-600 mt-1">✓ Comment sent to author</p>
                        )}
                      </div>

                      {/* Editor notes */}
                      <div>
                        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-1.5">
                          Editor Notes (internal — not visible to author)
                        </label>
                        <div className="flex gap-2">
                          <textarea rows={2}
                            value={notes[sub.id] ?? ''}
                            onChange={e => setNotes(prev => ({ ...prev, [sub.id]: e.target.value }))}
                            placeholder="Add notes visible only to editors…"
                            className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#0f2744] resize-none" />
                          <button onClick={() => saveNotes(sub.id)}
                            disabled={savingNote === sub.id}
                            className="shrink-0 text-xs font-semibold text-white bg-[#0f2744] hover:bg-[#1a3a5c] disabled:opacity-60 px-3 py-2 rounded-lg transition-colors self-start min-w-[56px]">
                            {savingNote === sub.id ? (
                              <span className="flex items-center gap-1 justify-center">
                                <svg className="animate-spin w-3 h-3" fill="none" viewBox="0 0 24 24">
                                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                                </svg>
                                Saving
                              </span>
                            ) : 'Save'}
                          </button>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex flex-wrap items-center gap-3 pt-1">
                        {/* Status changer — 'published' is set automatically via Promote to Article */}
                        <div className="flex items-center gap-2">
                          <label className="text-xs text-gray-500 font-medium shrink-0">Set status:</label>
                          <select value={sub.status}
                            onChange={e => updateStatus(sub.id, e.target.value)}
                            className="border border-gray-200 rounded-lg px-2.5 py-1.5 text-xs outline-none focus:border-[#0f2744] bg-white font-medium">
                            {STATUSES.filter(s => s !== 'published').map(s => <option key={s} value={s}>{s.replace(/_/g, ' ')}</option>)}
                            {sub.status === 'published' && <option value="published">published</option>}
                          </select>
                        </div>

                        {/* Promote to article — for accepted, or published-but-no-article */}
                        {(sub.status === 'accepted' || sub.status === 'published') && (
                          <button
                            onClick={() => promoteToArticle(sub)}
                            disabled={promoting === sub.id}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white px-3 py-1.5 rounded-lg transition-colors">
                            <CheckCircle className="w-3.5 h-3.5" />
                            {promoting === sub.id ? 'Creating…' : 'Publish to Site'}
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </div>
    </AdminShell>
  )
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex gap-2">
      <span className="text-gray-400 w-28 shrink-0">{label}</span>
      <span className="text-gray-700 font-medium break-all">{value}</span>
    </div>
  )
}
