'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Save, Trash2, Globe } from 'lucide-react'
import ImageUpload from '@/components/ui/ImageUpload'

type ArticleFormProps = {
  initial?: any
  mode: 'new' | 'edit'
}

const BLANK = {
  journal_id: '',
  title: '',
  authors: '',
  abstract: '',
  keywords: '',
  doi: '',
  pages: '',
  volume: '',
  issue: '',
  year: new Date().getFullYear(),
  status: 'draft',
  pdf_url: '',
  submission_id: '',
  cover_image_url: null as string | null,
}

export default function ArticleForm({ initial, mode }: ArticleFormProps) {
  const router  = useRouter()
  const [form,     setForm]     = useState<any>(
    initial
      ? {
          ...initial,
          authors:  Array.isArray(initial.authors)  ? initial.authors.join(', ')  : (initial.authors  ?? ''),
          keywords: Array.isArray(initial.keywords) ? initial.keywords.join(', ') : (initial.keywords ?? ''),
        }
      : BLANK
  )
  const [journals,     setJournals]     = useState<any[]>([])
  const [submissions,  setSubmissions]  = useState<any[]>([])
  const [saving,       setSaving]       = useState(false)
  const [error,        setError]        = useState('')

  useEffect(() => {
    async function load() {
      const sb = createClient()
      const [{ data: jrnls }, { data: subs }] = await Promise.all([
        sb.from('journals').select('id, name, short_name, current_volume, current_issue, current_year').order('name'),
        sb.from('submissions').select('id, title, journal_slug, status').in('status', ['accepted']).order('created_at', { ascending: false }),
      ])
      setJournals(jrnls ?? [])
      setSubmissions(subs ?? [])
    }
    load()
  }, [])

  // Auto-fill volume/issue/year when journal changes
  function handleJournalChange(jid: string) {
    const j = journals.find(j => j.id === jid)
    setForm((prev: any) => ({
      ...prev,
      journal_id: jid,
      volume: j ? j.current_volume : prev.volume,
      issue:  j ? j.current_issue  : prev.issue,
      year:   j ? j.current_year   : prev.year,
    }))
  }

  function set(field: string, value: any) {
    setForm((prev: any) => ({ ...prev, [field]: value }))
  }

  async function handleSave(publish = false) {
    setSaving(true)
    setError('')
    try {
      const sb = createClient()
      const payload = {
        ...form,
        status:   publish ? 'published' : form.status,
        authors:  form.authors.split(',').map((s: string) => s.trim()).filter(Boolean),
        keywords: form.keywords.split(',').map((s: string) => s.trim()).filter(Boolean),
        volume:   form.volume ? Number(form.volume) : null,
        issue:    form.issue  ? Number(form.issue)  : null,
        year:     form.year   ? Number(form.year)   : null,
        submission_id: form.submission_id || null,
      }

      if (mode === 'new') {
        const { error: err } = await sb.from('articles').insert(payload)
        if (err) throw err
      } else {
        const { error: err } = await sb.from('articles').update(payload).eq('id', initial.id)
        if (err) throw err
      }

      router.push('/admin/articles')
      router.refresh()
    } catch (e: any) {
      setError(e.message ?? 'Save failed.')
    } finally {
      setSaving(false)
    }
  }

  async function handleDelete() {
    if (!confirm('Delete this article? This cannot be undone.')) return
    const sb = createClient()
    await sb.from('articles').delete().eq('id', initial.id)
    router.push('/admin/articles')
    router.refresh()
  }

  const F = ({ label, field, type = 'text', placeholder = '', hint = '' }: {
    label: string; field: string; type?: string; placeholder?: string; hint?: string
  }) => (
    <div>
      <label className="block text-xs font-semibold text-gray-700 mb-1.5">{label}</label>
      <input type={type} value={form[field] ?? ''} placeholder={placeholder}
        onChange={e => set(field, e.target.value)}
        className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#0f2744] focus:ring-1 focus:ring-[#0f2744] transition-colors" />
      {hint && <p className="text-[11px] text-gray-400 mt-1">{hint}</p>}
    </div>
  )

  const selectedJournal = journals.find(j => j.id === form.journal_id)

  return (
    <div className="max-w-3xl mx-auto space-y-8">

      {/* Journal + submission link */}
      <section className="bg-white rounded-xl border border-gray-200 p-6 space-y-5">
        <h2 className="font-bold text-gray-900 text-sm uppercase tracking-wider">Journal & Source</h2>
        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1.5">Journal *</label>
          <select value={form.journal_id} onChange={e => handleJournalChange(e.target.value)}
            className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#0f2744] focus:ring-1 focus:ring-[#0f2744] bg-white">
            <option value="">— Select journal —</option>
            {journals.map(j => <option key={j.id} value={j.id}>{j.name}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1.5">Link to Accepted Submission (optional)</label>
          <select value={form.submission_id ?? ''} onChange={e => set('submission_id', e.target.value)}
            className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#0f2744] focus:ring-1 focus:ring-[#0f2744] bg-white">
            <option value="">— None / manually entered —</option>
            {submissions.map(s => <option key={s.id} value={s.id}>{s.title} ({s.journal_slug})</option>)}
          </select>
          <p className="text-[11px] text-gray-400 mt-1">Link this article to an accepted author submission to close the loop.</p>
        </div>
      </section>

      {/* Article details */}
      <section className="bg-white rounded-xl border border-gray-200 p-6 space-y-5">
        <h2 className="font-bold text-gray-900 text-sm uppercase tracking-wider">Article Details</h2>
        <F label="Title *" field="title" placeholder="Full article title" />
        <F label="Authors * (comma-separated)" field="authors"
          placeholder="Jane Doe, John Smith, Alice Osei"
          hint="Each name separated by a comma. Use full names as they should appear in citations." />
        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1.5">Abstract</label>
          <textarea value={form.abstract ?? ''} rows={5}
            placeholder="Full abstract text…"
            onChange={e => set('abstract', e.target.value)}
            className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#0f2744] focus:ring-1 focus:ring-[#0f2744] transition-colors resize-none" />
        </div>
        <F label="Keywords (comma-separated)" field="keywords" placeholder="ecology, mammals, Africa" />
        <F label="DOI" field="doi" placeholder="e.g. 10.xxxxx/ta.2024.9.1.001" />
        <F label="Pages" field="pages" placeholder="e.g. 1–22" />
        <F label="PDF / Full-text URL" field="pdf_url" placeholder="https://…" />
      </section>

      {/* Cover image */}
      <section className="bg-white rounded-xl border border-gray-200 p-6 space-y-5">
        <h2 className="font-bold text-gray-900 text-sm uppercase tracking-wider">Cover Image</h2>
        <ImageUpload
          value={form.cover_image_url ?? null}
          onChange={url => set('cover_image_url', url)}
          folder="articles"
          label="Article Cover Image (optional — shown on landing page cards)"
        />
      </section>

      {/* Volume / issue */}
      <section className="bg-white rounded-xl border border-gray-200 p-6 space-y-5">
        <h2 className="font-bold text-gray-900 text-sm uppercase tracking-wider">Issue Placement</h2>        {selectedJournal && (
          <p className="text-xs text-gray-400">
            Current issue: Vol. {selectedJournal.current_volume}, No. {selectedJournal.current_issue} ({selectedJournal.current_year})
          </p>
        )}
        <div className="grid grid-cols-3 gap-4">
          <F label="Volume" field="volume" type="number" />
          <F label="Issue"  field="issue"  type="number" />
          <F label="Year"   field="year"   type="number" />
        </div>
      </section>

      {/* Publication type / status */}
      <section className="bg-white rounded-xl border border-gray-200 p-6 space-y-5">
        <h2 className="font-bold text-gray-900 text-sm uppercase tracking-wider">Status</h2>
        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1.5">Publication Status</label>
          <select value={form.status} onChange={e => set('status', e.target.value)}
            className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#0f2744] focus:ring-1 focus:ring-[#0f2744] bg-white">
            <option value="draft">Draft — not visible to public</option>
            <option value="published">Published — visible on journal page</option>
            <option value="retracted">Retracted</option>
          </select>
        </div>
      </section>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl px-4 py-3">{error}</div>
      )}

      {/* Actions */}
      <div className="flex items-center justify-between pb-4">
        {mode === 'edit' ? (
          <button onClick={handleDelete} type="button"
            className="inline-flex items-center gap-2 text-sm font-medium text-red-500 hover:text-red-700 transition-colors">
            <Trash2 className="w-4 h-4" /> Delete article
          </button>
        ) : <span />}

        <div className="flex gap-3">
          <button onClick={() => router.back()} type="button"
            className="text-sm font-medium text-gray-500 hover:text-gray-900 px-4 py-2.5 border border-gray-200 rounded-lg transition-colors">
            Cancel
          </button>
          {form.status !== 'published' && (
            <button onClick={() => handleSave(true)} disabled={saving || !form.title || !form.journal_id}
              className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors">
              <Globe className="w-4 h-4" /> {saving ? 'Publishing…' : 'Save & Publish'}
            </button>
          )}
          <button onClick={() => handleSave(false)} disabled={saving || !form.title || !form.journal_id}
            className="inline-flex items-center gap-2 bg-[#0f2744] hover:bg-[#1a3a5c] disabled:opacity-50 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors">
            <Save className="w-4 h-4" /> {saving ? 'Saving…' : mode === 'new' ? 'Save Draft' : 'Save Changes'}
          </button>
        </div>
      </div>
    </div>
  )
}
