'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { CheckCircle, Upload, FileText, ClipboardList, ChevronRight, ChevronLeft } from 'lucide-react'

type Journal = {
  id: string
  slug: string
  name: string
  short_name: string
  cover_color: string
  accent_color: string
  publication_types?: string[] | null
}

const STEPS = [
  { id: 1, label: 'Checklist', icon: ClipboardList },
  { id: 2, label: 'Upload',    icon: Upload },
  { id: 3, label: 'Metadata',  icon: FileText },
  { id: 4, label: 'Confirm',   icon: CheckCircle },
]

const CHECKLIST_ITEMS = [
  'The manuscript has not been previously published and is not under consideration elsewhere.',
  'The manuscript file is in PDF or DOCX format.',
  'All authors have been listed with their affiliations.',
  'The abstract is 200–300 words in structured format.',
  'References follow APA 7th edition format with DOIs where available.',
  'All identifying information has been removed for blind peer review.',
  'Ethics approval statement is included (if applicable).',
]

export default function SubmitClient({ journal }: { journal: Journal }) {
  const router  = useRouter()
  const [step,       setStep]       = useState(1)
  const [checklist,  setChecklist]  = useState<boolean[]>(new Array(CHECKLIST_ITEMS.length).fill(false))
  const [file,       setFile]       = useState<File | null>(null)
  const [form,       setForm]       = useState({ title: '', abstract: '', keywords: '', authors: '', coverLetter: '', articleType: '' })
  const [submitting, setSubmitting] = useState(false)
  const [submitted,  setSubmitted]  = useState(false)
  const [error,      setError]      = useState('')
  const [authChecked, setAuthChecked] = useState(false)

  // Guard: redirect to login if not signed in
  useEffect(() => {
    async function checkAuth() {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        router.replace(`/auth/login?next=/journals/${journal.slug}/submit`)
        return
      }
      setAuthChecked(true)
    }
    checkAuth()
  }, [router, journal.slug])

  if (!authChecked) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="w-8 h-8 border-2 border-[#0f2744] border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  const allChecked = checklist.every(Boolean)
  const pubTypes: string[] = Array.isArray(journal.publication_types) ? journal.publication_types : []

  async function handleSubmit() {
    setSubmitting(true)
    setError('')
    try {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) { router.push('/auth/login'); return }

      // Upload file to Storage if one was selected
      let file_url: string | null = null
      let file_name: string | null = null
      if (file) {
        const ext = file.name.split('.').pop()
        const path = `${user.id}/${Date.now()}.${ext}`
        const { error: upErr } = await supabase.storage
          .from('manuscripts')
          .upload(path, file, { upsert: true })
        if (upErr) throw new Error('File upload failed: ' + upErr.message)
        const { data: urlData } = supabase.storage.from('manuscripts').getPublicUrl(path)
        file_url  = urlData.publicUrl
        file_name = file.name
      }

      const { error: err } = await supabase.from('submissions').insert({
        journal_slug: journal.slug,
        journal_id:   journal.id,
        author_id:    user.id,
        title:        form.title,
        abstract:     form.abstract,
        keywords:     form.keywords,
        authors_list: form.authors,
        cover_letter: form.coverLetter,
        file_name,
        file_url,
        status:       'submitted',
      })
      if (err) throw err
      setSubmitted(true)
    } catch (e: any) {
      setError(e.message ?? 'Submission failed. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5"
            style={{ backgroundColor: journal.cover_color }}>
            <CheckCircle className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-[#0f2744] mb-3">Submission Received!</h2>
          <p className="text-gray-500 text-sm mb-6 leading-relaxed">
            Your manuscript has been submitted to <strong>{journal.name}</strong>. Track your submission status in your dashboard.
          </p>
          <div className="flex gap-3 justify-center">
            <button onClick={() => router.push('/dashboard')}
              className="bg-[#0f2744] text-white text-sm font-semibold px-5 py-2.5 rounded-lg hover:bg-[#1a3a5c] transition-colors">
              Go to Dashboard
            </button>
            <button onClick={() => router.push(`/journals/${journal.slug}`)}
              className="border border-gray-200 text-gray-700 text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-gray-50 transition-colors">
              Back to Journal
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="text-white py-10" style={{ backgroundColor: journal.cover_color }}>
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <p className="text-white/60 text-xs mb-1">{journal.name}</p>
          <h1 className="text-2xl font-bold">Submit Manuscript</h1>
          {pubTypes.length > 0 && (
            <p className="text-white/60 text-xs mt-1">Accepted types: {pubTypes.join(', ')}</p>
          )}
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
          {/* Step 1 — Checklist */}
          {step === 1 && (
            <div>
              <h2 className="text-lg font-bold text-[#0f2744] mb-1">Submission Checklist</h2>
              <p className="text-sm text-gray-500 mb-6">Confirm all items before proceeding.</p>
              <div className="space-y-3">
                {CHECKLIST_ITEMS.map((item, i) => (
                  <label key={i} className="flex items-start gap-3 cursor-pointer">
                    <input type="checkbox" checked={checklist[i]}
                      onChange={e => { const n = [...checklist]; n[i] = e.target.checked; setChecklist(n) }}
                      className="mt-0.5 w-4 h-4 rounded accent-[#0f2744] shrink-0" />
                    <span className={`text-sm leading-relaxed ${checklist[i] ? 'text-gray-900' : 'text-gray-500'}`}>{item}</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Step 2 — Upload */}
          {step === 2 && (
            <div>
              <h2 className="text-lg font-bold text-[#0f2744] mb-1">Upload Manuscript</h2>
              <p className="text-sm text-gray-500 mb-6">Accepted formats: PDF, DOCX. Max size: 20 MB.</p>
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
                    <p className="font-semibold text-gray-700 text-sm">Click to upload or drag & drop</p>
                    <p className="text-xs text-gray-400 mt-1">PDF or DOCX, up to 20 MB</p>
                  </>
                )}
              </label>
            </div>
          )}

          {/* Step 3 — Metadata */}
          {step === 3 && (
            <div>
              <h2 className="text-lg font-bold text-[#0f2744] mb-1">Manuscript Details</h2>
              <p className="text-sm text-gray-500 mb-6">Enter metadata for your submission.</p>
              <div className="space-y-4">
                {pubTypes.length > 0 && (
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Article Type *</label>
                    <select value={form.articleType} onChange={e => setForm({ ...form, articleType: e.target.value })}
                      className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#0f2744] focus:ring-1 focus:ring-[#0f2744] bg-white">
                      <option value="">— Select type —</option>
                      {pubTypes.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                )}
                <Field label="Title *" value={form.title}       onChange={v => setForm({ ...form, title: v })}        placeholder="Full manuscript title" />
                <Field label="Abstract * (200–300 words)" value={form.abstract} onChange={v => setForm({ ...form, abstract: v })}
                  placeholder="Background, Methods, Results, Conclusions" rows={5} />
                <Field label="Keywords * (comma-separated, 4–8)" value={form.keywords} onChange={v => setForm({ ...form, keywords: v })}
                  placeholder="e.g. ecology, mammals, Africa" />
                <Field label="All Authors * (Name, Affiliation; separated by semicolons)" value={form.authors}
                  onChange={v => setForm({ ...form, authors: v })} placeholder="Jane Doe, University of X; John Smith, Institute of Y" rows={3} />
                <Field label="Cover Letter (optional)" value={form.coverLetter} onChange={v => setForm({ ...form, coverLetter: v })}
                  placeholder="Brief message to the editor…" rows={3} />
              </div>
            </div>
          )}

          {/* Step 4 — Review */}
          {step === 4 && (
            <div>
              <h2 className="text-lg font-bold text-[#0f2744] mb-1">Review & Submit</h2>
              <p className="text-sm text-gray-500 mb-6">Review your submission before finalizing.</p>
              <div className="space-y-0">
                <Row label="Journal"  value={journal.name} />
                {form.articleType && <Row label="Type"    value={form.articleType} />}
                <Row label="Title"    value={form.title    || '—'} />
                <Row label="Authors"  value={form.authors  || '—'} />
                <Row label="Keywords" value={form.keywords || '—'} />
                <Row label="File"     value={file?.name    ?? 'No file uploaded'} />
                <Row label="Abstract" value={form.abstract ? form.abstract.slice(0, 120) + '…' : '—'} />
              </div>
              {error && <p className="mt-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-3">{error}</p>}
            </div>
          )}

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-100">
            <button onClick={() => setStep(s => Math.max(1, s - 1))} disabled={step === 1}
              className="flex items-center gap-1.5 text-sm font-medium text-gray-500 hover:text-gray-900 disabled:opacity-30 disabled:cursor-not-allowed transition-colors">
              <ChevronLeft className="w-4 h-4" /> Back
            </button>
            {step < 4 ? (
              <button onClick={() => setStep(s => s + 1)} disabled={step === 1 && !allChecked}
                className="flex items-center gap-1.5 bg-[#0f2744] hover:bg-[#1a3a5c] disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors">
                Continue <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button onClick={handleSubmit} disabled={submitting || !form.title || !form.abstract}
                className="flex items-center gap-1.5 text-white text-sm font-semibold px-6 py-2.5 rounded-lg transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                style={{ backgroundColor: journal.accent_color }}>
                {submitting ? 'Submitting…' : 'Submit Manuscript'}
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
