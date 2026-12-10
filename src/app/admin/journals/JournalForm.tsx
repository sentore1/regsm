'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Save, Trash2, Plus, X } from 'lucide-react'
import ImageUpload from '@/components/ui/ImageUpload'

type BoardMember = { name: string; role: string; affiliation: string }

type JournalFormProps = {
  initial?: any
  boardInitial?: BoardMember[]
  mode: 'new' | 'edit'
}

const BLANK: any = {
  slug: '', name: '', short_name: '', issn: '', eissn: '',
  description: '', scope: '', cover_color: '#1e3a5f', accent_color: '#c9a84c',
  frequency: 'Biannual', impact_factor: '', current_volume: 1, current_issue: 1,
  current_year: new Date().getFullYear(), editor: '', editor_affiliation: '',
  publication_types: '', active: true, cover_image_url: null,
}

export default function JournalForm({ initial, boardInitial, mode }: JournalFormProps) {
  const router = useRouter()
  const [form, setForm] = useState<any>(initial ?? BLANK)
  const [board, setBoard] = useState<BoardMember[]>(boardInitial ?? [])
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  function set(field: string, value: any) {
    setForm((prev: any) => ({ ...prev, [field]: value }))
  }

  function addBoardMember() {
    setBoard(prev => [...prev, { name: '', role: '', affiliation: '' }])
  }

  function updateBoard(i: number, field: keyof BoardMember, value: string) {
    setBoard(prev => prev.map((m, idx) => idx === i ? { ...m, [field]: value } : m))
  }

  function removeBoard(i: number) {
    setBoard(prev => prev.filter((_, idx) => idx !== i))
  }

  async function handleSave() {
    setSaving(true)
    setError('')
    try {
      const sb = createClient()
      const payload = {
        ...form,
        publication_types: typeof form.publication_types === 'string'
          ? form.publication_types.split(',').map((s: string) => s.trim()).filter(Boolean)
          : form.publication_types,
        current_volume: Number(form.current_volume),
        current_issue: Number(form.current_issue),
        current_year: Number(form.current_year),
      }

      let journalId = initial?.id

      if (mode === 'new') {
        const { data, error: err } = await sb.from('journals').insert(payload).select('id').single()
        if (err) throw err
        journalId = data.id
      } else {
        const { error: err } = await sb.from('journals').update(payload).eq('id', initial.id)
        if (err) throw err
        // remove old board members, re-insert
        await sb.from('editorial_board').delete().eq('journal_id', initial.id)
      }

      // Insert board members
      if (board.length > 0) {
        const { error: bErr } = await sb.from('editorial_board').insert(
          board.filter(m => m.name.trim()).map((m, i) => ({ ...m, journal_id: journalId, sort_order: i }))
        )
        if (bErr) throw bErr
      }

      router.push('/admin/journals')
      router.refresh()
    } catch (e: any) {
      setError(e.message ?? 'Save failed.')
    } finally {
      setSaving(false)
    }
  }

  async function handleDelete() {
    if (!confirm('Delete this journal? This cannot be undone.')) return
    const sb = createClient()
    await sb.from('journals').delete().eq('id', initial.id)
    router.push('/admin/journals')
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

  const TA = ({ label, field, rows = 3, placeholder = '' }: {
    label: string; field: string; rows?: number; placeholder?: string
  }) => (
    <div>
      <label className="block text-xs font-semibold text-gray-700 mb-1.5">{label}</label>
      <textarea value={form[field] ?? ''} placeholder={placeholder} rows={rows}
        onChange={e => set(field, e.target.value)}
        className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#0f2744] focus:ring-1 focus:ring-[#0f2744] transition-colors resize-none" />
    </div>
  )

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      {/* Basic info */}
      <section className="bg-white rounded-xl border border-gray-200 p-6 space-y-5">
        <h2 className="font-bold text-gray-900 text-sm uppercase tracking-wider">Basic Information</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <F label="Journal Name *" field="name" placeholder="e.g. Theriologica Africana" />
          <F label="Short Name / Abbreviation *" field="short_name" placeholder="e.g. TA" />
          <F label="URL Slug *" field="slug" placeholder="e.g. theriologica-africana"
            hint="Used in URLs — lowercase, hyphens only. Cannot be changed after creation." />
          <F label="Frequency" field="frequency" placeholder="e.g. Biannual, Quarterly" />
          <F label="ISSN (print)" field="issn" placeholder="e.g. 2026-6049" />
          <F label="E-ISSN (online)" field="eissn" placeholder="e.g. 2026-6057" />
          <F label="Impact Factor" field="impact_factor" placeholder="e.g. 2.03" />
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">Status</label>
            <select value={form.active ? 'true' : 'false'} onChange={e => set('active', e.target.value === 'true')}
              className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#0f2744] focus:ring-1 focus:ring-[#0f2744]">
              <option value="true">Active (visible publicly)</option>
              <option value="false">Inactive (hidden)</option>
            </select>
          </div>
        </div>
        <TA label="Description" field="description" placeholder="One paragraph shown on journal cards…" />
        <TA label="Scope" field="scope" rows={4} placeholder="Full aims & scope text…" />
        <F label="Publication Types (comma-separated)" field="publication_types"
          placeholder="e.g. Original Articles, Review Articles"
          hint="These are shown on the journal page and submission form." />
      </section>

      {/* Current issue */}
      <section className="bg-white rounded-xl border border-gray-200 p-6 space-y-5">
        <h2 className="font-bold text-gray-900 text-sm uppercase tracking-wider">Current Issue</h2>
        <div className="grid grid-cols-3 gap-4">
          <F label="Volume" field="current_volume" type="number" />
          <F label="Issue" field="current_issue" type="number" />
          <F label="Year" field="current_year" type="number" />
        </div>
      </section>

      {/* Editor */}
      <section className="bg-white rounded-xl border border-gray-200 p-6 space-y-5">
        <h2 className="font-bold text-gray-900 text-sm uppercase tracking-wider">Editor-in-Chief</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <F label="Name & Title" field="editor" placeholder="e.g. Prof. John Mwenda, PhD" />
          <F label="Affiliation" field="editor_affiliation" placeholder="e.g. University of Nairobi" />
        </div>
      </section>

      {/* Cover colours */}
      <section className="bg-white rounded-xl border border-gray-200 p-6 space-y-5">
        <h2 className="font-bold text-gray-900 text-sm uppercase tracking-wider">Branding</h2>
        <div className="grid grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-2">Cover Colour</label>
            <div className="flex items-center gap-3">
              <input type="color" value={form.cover_color} onChange={e => set('cover_color', e.target.value)}
                className="w-10 h-10 rounded-lg border border-gray-200 cursor-pointer p-0.5" />
              <span className="text-sm font-mono text-gray-700">{form.cover_color}</span>
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-2">Accent Colour</label>
            <div className="flex items-center gap-3">
              <input type="color" value={form.accent_color} onChange={e => set('accent_color', e.target.value)}
                className="w-10 h-10 rounded-lg border border-gray-200 cursor-pointer p-0.5" />
              <span className="text-sm font-mono text-gray-700">{form.accent_color}</span>
            </div>
          </div>
        </div>
        {/* Preview badge */}
        <div className="mt-2 p-4 rounded-xl flex items-center gap-3" style={{ backgroundColor: form.cover_color }}>
          <div className="w-10 h-10 rounded-lg flex items-center justify-center text-white text-xs font-bold shrink-0"
            style={{ backgroundColor: form.accent_color }}>
            {(form.short_name || 'XX').slice(0, 2)}
          </div>
          <span className="text-white font-semibold text-sm">{form.name || 'Journal Name'}</span>
        </div>

        {/* Cover image */}
        <ImageUpload
          value={form.cover_image_url ?? null}
          onChange={url => set('cover_image_url', url)}
          folder="journals"
          label="Cover Image (optional — replaces colour background on cards)"
        />
      </section>

      {/* Editorial board */}
      <section className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-bold text-gray-900 text-sm uppercase tracking-wider">Editorial Board</h2>
          <button onClick={addBoardMember} type="button"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-600 hover:text-emerald-700 transition-colors">
            <Plus className="w-3.5 h-3.5" /> Add member
          </button>
        </div>
        {board.length === 0 && (
          <p className="text-sm text-gray-400">No board members yet. Click "Add member" to start.</p>
        )}
        {board.map((m, i) => (
          <div key={i} className="grid grid-cols-1 sm:grid-cols-3 gap-3 relative p-4 bg-gray-50 rounded-lg">
            <input value={m.name} placeholder="Full name"
              onChange={e => updateBoard(i, 'name', e.target.value)}
              className="border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#0f2744] bg-white" />
            <input value={m.role} placeholder="Role (e.g. Associate Editor)"
              onChange={e => updateBoard(i, 'role', e.target.value)}
              className="border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#0f2744] bg-white" />
            <div className="flex gap-2">
              <input value={m.affiliation} placeholder="Affiliation"
                onChange={e => updateBoard(i, 'affiliation', e.target.value)}
                className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#0f2744] bg-white" />
              <button onClick={() => removeBoard(i)} type="button"
                className="p-2 text-gray-400 hover:text-red-500 transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </section>

      {/* Error */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl px-4 py-3">{error}</div>
      )}

      {/* Actions */}
      <div className="flex items-center justify-between pb-4">
        {mode === 'edit' ? (
          <button onClick={handleDelete} type="button"
            className="inline-flex items-center gap-2 text-sm font-medium text-red-500 hover:text-red-700 transition-colors">
            <Trash2 className="w-4 h-4" /> Delete journal
          </button>
        ) : <span />}
        <div className="flex gap-3">
          <button onClick={() => router.back()} type="button"
            className="text-sm font-medium text-gray-500 hover:text-gray-900 px-4 py-2.5 border border-gray-200 rounded-lg transition-colors">
            Cancel
          </button>
          <button onClick={handleSave} disabled={saving || !form.name || !form.slug || !form.short_name}
            className="inline-flex items-center gap-2 bg-[#0f2744] hover:bg-[#1a3a5c] disabled:opacity-50 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors">
            <Save className="w-4 h-4" /> {saving ? 'Saving…' : mode === 'new' ? 'Create Journal' : 'Save Changes'}
          </button>
        </div>
      </div>
    </div>
  )
}
