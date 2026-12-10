'use client'
import { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { CheckCircle, Upload, FileText, ClipboardList, ChevronRight, ChevronLeft, RefreshCw } from 'lucide-react'

const STEPS = [
  { id: 1, label: 'Details',  icon: FileText },
  { id: 2, label: 'Upload',   icon: Upload },
  { id: 3, label: 'Confirm',  icon: CheckCircle },
]

export default function ResubmitPage() {
  const router = useRouter()
  const { id } = useParams<{ id: string }>()

  const [loading,    setLoading]    = useState(true)
  const [step,       setStep]       = useState(1)
  const [journal,    setJournal]    = useState<any>(null)
  const [original,   setOriginal]   = useState<any>(null)
  const [file,       setFile]       = useState<File | null>(null)
  const [form,       setForm]       = useState({ title: '', abstract: '', keywords: '', authors: '', coverLetter: '' })
  const [submitting, setSubmitting] = useState(false)
  const [submitted,  setSubmitted]  = useState(false)
  const [error,      setError]      = useState('')

  useEffect(() => {
    async function load() {
      const sb = createClient()
      const { data: { user } } = await sb.auth.getUser()
      if (!user) { router.replace('/auth/login'); return }

      const { data: sub } = await sb.from('submissions')
        .select('*, journals(id, slug, name, short_name, cover_color, accent_color)')
        .eq('id', id)
        .eq('author_id', user.id)
        .single()

      if (!sub) { router.replace('/dashboard'); return }

      setOriginal(sub)
      setJournal(sub.journals)
      setForm({
        title:       sub.title        ?? '',
        abstract:    sub.abstract     ?? '',
        keywords:    sub.keywords     ?? '',
        authors:     sub.authors_list ?? '',
        coverLetter: sub.cover_letter ?? '',
      })
      setLoading(false)
    }
    load()
  }, [id, router])

  async function handleSubmit() {
    setSubmitting(true)
    setError('')
    try {
      const sb = createClient()
      const { data: { user } } = await sb.auth.getUser()
      if (!user) { router.push('/auth/login'); return }

      // Upload new file to Storage if one was selected
      let file_url: string | null = original.file_url ?? null
      let file_name: string | null = original.file_name ?? null
      if (file) {
        const ext = file.name.split('.').pop()
        const path = `${user.id}/${Date.now()}.${ext}`
        const { error: upErr } = await sb.storage
          .from('manuscripts')
          .upload(path, file, { upsert: true })
        if (upErr) throw new Error('File upload failed: ' + upErr.message)
        const { data: urlData } = sb.storage.from('manuscripts').getPublicUrl(path)
        file_url  = urlData.publicUrl
        file_name = file.name
      }

      const { error: err } = await sb.from('submissions').update({
        title:          form.title,
        abstract:       form.abstract,
        keywords:       form.keywords,
        authors_list:   form.authors,
        cover_letter:   form.coverLetter,
        file_name,
        file_url,
        status:         'submitted',
        review_comment: null,
        updated_at:     new Date().toISOString(),
      }).eq('id', original.id).eq('author_id', user.id)
      if (err) throw err
      setSubmitted(true)
    } catch (e: any) {
      setError(e.message ?? 'Submission failed. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-[#0f2744] border-t-transparent rounded-full animate-spin" />
    </div>
  )

  if (submitted) return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5 bg-emerald-600">
          <CheckCircle className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-[#0f2744] mb-3">Resubmission Received!</h2>
        <p className="text-gray-500 text-sm mb-6 leading-relaxed">
          Your revised manuscript has been submitted to <strong>{journal?.name}</strong>. Track its status in your dashboard.
        </p>
        <button onClick={() => router.push('/dashboard')}
          className="bg-[#0f2744] text-white text-sm font-semibold px-5 py-2.5 rounded-lg hover:bg-[#1a3a5c] transition-colors">
          Back to Dashboard
        </button>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="text-white py-10" style={{ backgroundColor: journal?.cover_color ?? '#0f2744' }}>
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <p className="text-white/60 text-xs mb-1">{journal?.name}</p>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <RefreshCw className="w-5 h-5" /> Edit & Resubmit
          </h1>
          <p className="text-white/60 text-xs mt-1">Editing: {original?.title}</p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        {/* Step indicator */}
        <div className="flex items-center mb-8">
          {STEPS.map((s, i) => {
            const Icon   = s.icon
            const active = step === s.id
            const done   = step > s.id
            return (
              <div key={s.id} className="flex items-center flex-1 last:flex-none">
                <div className={`flex items-center gap-2 ${active ? 'text-[#0f2744]' : done ? 'text-green-600' : 'text-gray-400'}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-colors
                    ${active ? 'border-[#0f2744] bg-[#0f2744] text-white' : done ? 'border-green-500 bg-green-500 text-white' : 'border-gray-300 bg-white text-gray-400'}`}>
                    {done ? '✓' : s.id}
                  </div>
                  <span className="hidden sm:inline text-xs font-medium">{s.label}</span>
                </div>
                {i < STEPS.length - 1 && (
                  <div className={`flex-1 h-0.5 mx-2 ${step > s.id ? 'bg-green-400' : 'bg-gray-200'}`} />
                )}
              </div>
            )
          })}
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 shadow-sm">
          {/* Step 1 — Edit details */}
          {step === 1 && (
            <div>
              <h2 className="text-lg font-bold text-[#0f2744] mb-1">Edit Manuscript Details</h2>
              <p className="text-sm text-gray-500 mb-6">Update your manuscript information before resubmitting.</p>
              <div className="space-y-4">
                <Field label="Title *"                              value={form.title}       onChange={v => setForm({ ...form, title: v })}       placeholder="Full manuscript title" />
                <Field label="Abstract * (200–300 words)"          value={form.abstract}    onChange={v => setForm({ ...form, abstract: v })}    placeholder="Background, Methods, Results, Conclusions" rows={5} />
                <Field label="Keywords * (comma-separated, 4–8)"  value={form.keywords}    onChange={v => setForm({ ...form, keywords: v })}    placeholder="e.g. ecology, mammals, Africa" />
                <Field label="All Authors * (Name, Affiliation; separated by semicolons)" value={form.authors} onChange={v => setForm({ ...form, authors: v })} placeholder="Jane Doe, University of X; John Smith, Institute of Y" rows={3} />
                <Field label="Cover Letter (optional)"             value={form.coverLetter} onChange={v => setForm({ ...form, coverLetter: v })} placeholder="Brief message to the editor…" rows={3} />
              </div>
            </div>
          )}

          {/* Step 2 — Upload */}
          {step === 2 && (
            <div>
              <h2 className="text-lg font-bold text-[#0f2744] mb-1">Upload Revised Manuscript</h2>
              <p className="text-sm text-gray-500 mb-6">Upload a new file or keep the previous one.</p>
              <label className={`flex flex-col items-center justify-center border-2 border-dashed rounded-xl p-10 cursor-pointer transition-colors
                ${file ? 'border-green-400 bg-green-50' : 'border-gray-300 hover:border-[#0f2744] hover:bg-gray-50'}`}>
                <input type="file" accept=".pdf,.docx,.doc" className="hidden"
                  onChange={e => setFile(e.target.files?.[0] ?? null)} />
                {file ? (
                  <>
                    <CheckCircle className="w-10 h-10 text-green-500 mb-3" />
                    <p className="font-semibold text-gray-900 text-sm">{file.name}</p>
                    <p className="text-xs text-gray-500 mt-1">{(file.size / 1024 / 1024).toFixed(2)} MB — Click to replace</p>
                  </>
                ) : (
                  <>
                    <Upload className="w-10 h-10 text-gray-400 mb-3" />
                    <p className="font-semibold text-gray-700 text-sm">Click to upload revised file</p>
                    {original?.file_name && (
                      <p className="text-xs text-gray-400 mt-1">Previous file: {original.file_name} (will be kept if no new file uploaded)</p>
                    )}
                  </>
                )}
              </label>
            </div>
          )}

          {/* Step 3 — Confirm */}
          {step === 3 && (
            <div>
              <h2 className="text-lg font-bold text-[#0f2744] mb-1">Review & Resubmit</h2>
              <p className="text-sm text-gray-500 mb-6">Confirm your updated submission.</p>
              <div className="space-y-0">
                <Row label="Journal"  value={journal?.name ?? '—'} />
                <Row label="Title"    value={form.title    || '—'} />
                <Row label="Authors"  value={form.authors  || '—'} />
                <Row label="Keywords" value={form.keywords || '—'} />
                <Row label="File"     value={file?.name ?? original?.file_name ?? 'No file'} />
                <Row label="Abstract" value={form.abstract ? form.abstract.slice(0, 120) + '…' : '—'} />
              </div>
              {error && <p className="mt-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-3">{error}</p>}
            </div>
          )}

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-100">
            <button onClick={() => step === 1 ? router.push('/dashboard') : setStep(s => s - 1)}
              className="flex items-center gap-1.5 text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors">
              <ChevronLeft className="w-4 h-4" /> {step === 1 ? 'Cancel' : 'Back'}
            </button>
            {step < 3 ? (
              <button onClick={() => setStep(s => s + 1)} disabled={step === 1 && (!form.title || !form.abstract)}
                className="flex items-center gap-1.5 bg-[#0f2744] hover:bg-[#1a3a5c] disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors">
                Continue <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button onClick={handleSubmit} disabled={submitting}
                className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white text-sm font-semibold px-6 py-2.5 rounded-lg transition-colors">
                <RefreshCw className="w-4 h-4" />
                {submitting ? 'Submitting…' : 'Resubmit Manuscript'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

function Field({ label, value, onChange, placeholder, rows }: {
  label: string; value: string; onChange: (v: string) => void; placeholder?: string; rows?: number
}) {
  const cls = "w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#0f2744] focus:ring-1 focus:ring-[#0f2744] transition-colors"
  return (
    <div>
      <label className="block text-xs font-semibold text-gray-700 mb-1.5">{label}</label>
      {rows ? (
        <textarea value={value} onChange={e => onChange(e.target.value)} rows={rows} placeholder={placeholder} className={`${cls} resize-none`} />
      ) : (
        <input value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} className={cls} />
      )}
    </div>
  )
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex gap-3 py-2.5 border-b border-gray-100 last:border-0">
      <span className="text-gray-400 w-24 shrink-0 text-xs font-medium pt-0.5">{label}</span>
      <span className="text-gray-900 text-sm leading-relaxed">{value}</span>
    </div>
  )
}
