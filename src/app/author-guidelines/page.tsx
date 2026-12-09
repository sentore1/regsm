import Link from 'next/link'
import { FileText, CheckSquare, AlertCircle } from 'lucide-react'
import { createClient } from '@/lib/supabase/server'

export const instant = false

export const metadata = {
  title: 'Author Guidelines — REGSM Publishing',
  description: 'Complete author guidelines for submitting to REGSM journals — manuscript preparation, formatting, referencing, and submission checklist.',
}

const steps = [
  { num: '01', title: 'Check journal scope',    body: 'Before preparing your manuscript, confirm it falls within the aims and scope of your chosen journal. Desk-rejected manuscripts are most commonly out of scope.' },
  { num: '02', title: 'Prepare your manuscript', body: 'Use the formatting guidelines below. Remove all identifying author information from the manuscript file for double-blind review.' },
  { num: '03', title: 'Complete the checklist',  body: 'Work through the submission checklist before uploading. Incomplete submissions are returned without review.' },
  { num: '04', title: 'Submit online',           body: 'Upload your manuscript (PDF or DOCX) and complete the metadata form. You will receive an acknowledgement email immediately.' },
  { num: '05', title: 'Peer review',             body: 'Your manuscript is assigned to a handling editor who selects two independent reviewers. You will receive a decision within 8 weeks.' },
  { num: '06', title: 'Revision & acceptance',   body: 'If revisions are requested, respond in a point-by-point response letter. Accepted manuscripts are typeset and published online within 10 business days.' },
]

const formatting = [
  { label: 'File format',       value: 'PDF or DOCX (single file including figures and tables)' },
  { label: 'Word limit',        value: '6,000–10,000 words (excluding references and abstract)' },
  { label: 'Abstract',          value: 'Structured abstract, 200–300 words: Background, Methods, Results, Conclusions' },
  { label: 'Keywords',          value: '5–8 keywords; not repeating words in the title' },
  { label: 'Font',              value: 'Times New Roman or Arial, 12 pt, double-spaced' },
  { label: 'Margins',           value: '2.5 cm on all sides' },
  { label: 'Figures & tables',  value: 'Embedded in the manuscript file and also supplied as separate high-resolution files (≥ 300 dpi)' },
  { label: 'Referencing style', value: 'APA 7th edition throughout. Use DOI hyperlinks where available.' },
  { label: 'Headings',          value: 'Maximum three heading levels. Number sections 1, 1.1, 1.1.1.' },
  { label: 'Ethics statement',  value: 'Required for all studies involving human participants or animals. State the approving committee and reference number.' },
]

const checklist = [
  'Manuscript is anonymised — no author names, affiliations, or acknowledgements in the manuscript file',
  'Title page (with author details) prepared as a separate file',
  'Abstract is structured and within the 200–300 word limit',
  '5–8 keywords provided',
  'All figures and tables are cited in the text and have numbered captions',
  'References are formatted in APA 7th edition and all DOIs are verified',
  'Ethics statement included (if applicable)',
  'Conflicts of interest disclosed or declared as none',
  'All co-authors have approved the final submission',
  'Manuscript is within the word limit',
]

export default async function AuthorGuidelinesPage() {
  const sb = await createClient()
  const { data: journals } = await sb
    .from('journals')
    .select('id, slug, name, short_name, issn, cover_color, accent_color, scope, impact_factor, frequency, publication_types')
    .eq('active', true)
    .order('name')

  const jrnls = journals ?? []

  return (
    <>
      {/* Hero */}
      <section className="relative text-white pt-16 pb-20"
        style={{
          backgroundColor: '#025134',
          backgroundImage: 'linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-block text-[11px] font-semibold uppercase tracking-widest text-emerald-300/80 mb-4">Authors</span>
          <h1 className="text-3xl sm:text-4xl font-bold leading-tight tracking-tight mb-4 max-w-2xl">Author Guidelines</h1>
          <p className="max-w-xl text-sm sm:text-[15px] text-emerald-100/80 leading-relaxed mb-8">
            Everything you need to prepare and submit a manuscript to any REGSM journal — formatting requirements, the submission workflow, and the pre-submission checklist.
          </p>
          <div className="flex items-center gap-3 flex-wrap">
            <Link href="/auth/register"
              className="px-5 py-2.5 bg-white text-[#025134] text-sm font-semibold rounded-md shadow-sm hover:bg-emerald-50 transition-colors">
              Submit a manuscript
            </Link>
            <Link href="#checklist"
              className="px-5 py-2.5 border border-white/30 text-white text-sm font-medium rounded-md hover:bg-white/10 transition-colors">
              Jump to checklist
            </Link>
          </div>
        </div>
      </section>

      {/* On-page nav */}
      <div className="bg-white border-b border-gray-200/80 sticky top-14 z-30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex gap-1 overflow-x-auto scrollbar-none py-0">
            {[
              ['#workflow',   'Submission Workflow'],
              ['#formatting', 'Formatting'],
              ['#references', 'References'],
              ['#checklist',  'Checklist'],
              ['#journals',   'Choose a Journal'],
            ].map(([href, label]) => (
              <a key={href} href={href}
                className="shrink-0 px-3.5 py-3 text-xs font-medium text-[#6b7280] hover:text-[#111827] border-b-2 border-transparent hover:border-[#025134] transition-colors whitespace-nowrap">
                {label}
              </a>
            ))}
          </nav>
        </div>
      </div>

      {/* Workflow */}
      <section id="workflow" className="bg-white py-16 sm:py-20 scroll-mt-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <span className="block text-[11px] font-semibold uppercase tracking-widest text-[#025134] mb-2">How it works</span>
            <h2 className="text-2xl sm:text-[28px] font-bold text-[#111827] tracking-tight">Submission workflow</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {steps.map(({ num, title, body }) => (
              <div key={num} className="bg-[#f7f8fa] rounded-xl border border-gray-200/75 p-5">
                <div className="text-2xl font-bold text-gray-200 mb-3 font-mono">{num}</div>
                <h3 className="text-sm font-semibold text-[#111827] mb-1.5">{title}</h3>
                <p className="text-xs text-[#6b7280] leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Formatting */}
      <section id="formatting" className="bg-[#f7f8fa] border-t border-gray-200/60 py-16 sm:py-20 scroll-mt-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <span className="block text-[11px] font-semibold uppercase tracking-widest text-[#025134] mb-2">Manuscript preparation</span>
            <h2 className="text-2xl sm:text-[28px] font-bold text-[#111827] tracking-tight">Formatting requirements</h2>
          </div>
          <div className="bg-white rounded-xl border border-gray-200/75 overflow-hidden">
            {formatting.map(({ label, value }, i) => (
              <div key={label} className={`flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-6 px-5 py-4 ${i !== formatting.length - 1 ? 'border-b border-gray-100' : ''}`}>
                <span className="text-xs font-semibold text-[#374151] sm:w-36 shrink-0">{label}</span>
                <span className="text-xs text-[#6b7280] leading-relaxed">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* References */}
      <section id="references" className="bg-white border-t border-gray-200/60 py-16 sm:py-20 scroll-mt-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <span className="block text-[11px] font-semibold uppercase tracking-widest text-[#025134] mb-2">Referencing</span>
            <h2 className="text-2xl sm:text-[28px] font-bold text-[#111827] tracking-tight">APA 7th edition</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
            {[
              { label: 'Journal article', example: 'Smith, J. A., & Jones, B. C. (2023). African buffalo parasite prevalence. Theriologica Africana, 9(1), 23–42. https://doi.org/10.xxxxx' },
              { label: 'Book chapter',    example: 'Chen, L. (2022). Environmental governance frameworks. In M. Davis (Ed.), Sustainability in practice (pp. 112–134). Springer.' },
              { label: 'Report',          example: 'World Health Organization. (2023). Global health statistics 2023. WHO Press.' },
              { label: 'Website',         example: 'United Nations Environment Programme. (2024, March 15). Biodiversity targets. https://www.unep.org/resources/biodiversity' },
            ].map(({ label, example }) => (
              <div key={label} className="bg-[#f7f8fa] rounded-xl border border-gray-200/75 p-5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#025134] mb-2">{label}</p>
                <p className="text-xs text-[#374151] leading-relaxed font-mono bg-white border border-gray-200 rounded-lg p-3">{example}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 flex items-start gap-3 bg-amber-50 border border-amber-100 rounded-xl p-4 max-w-4xl">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <p className="text-xs text-[#6b7280] leading-relaxed">
              Include a live DOI hyperlink for all articles where one is available. References with broken or missing DOIs may delay the review process.
            </p>
          </div>
        </div>
      </section>

      {/* Checklist */}
      <section id="checklist" className="bg-[#f7f8fa] border-t border-gray-200/60 py-16 sm:py-20 scroll-mt-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <span className="block text-[11px] font-semibold uppercase tracking-widest text-[#025134] mb-2">Before you submit</span>
            <h2 className="text-2xl sm:text-[28px] font-bold text-[#111827] tracking-tight">Pre-submission checklist</h2>
            <p className="text-sm text-[#6b7280] mt-1 max-w-lg">All items must be completed before submitting. The online submission wizard will also ask you to confirm each point.</p>
          </div>
          <div className="bg-white rounded-xl border border-gray-200/75 overflow-hidden max-w-3xl">
            {checklist.map((item, i) => (
              <div key={i} className={`flex items-start gap-3 px-5 py-4 ${i !== checklist.length - 1 ? 'border-b border-gray-100' : ''}`}>
                <CheckSquare className="w-4 h-4 text-[#025134] shrink-0 mt-0.5" />
                <span className="text-xs text-[#374151] leading-relaxed">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Choose journal */}
      <section id="journals" className="bg-white border-t border-gray-200/60 py-16 sm:py-20 scroll-mt-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <span className="block text-[11px] font-semibold uppercase tracking-widest text-[#025134] mb-2">Portfolio</span>
            <h2 className="text-2xl sm:text-[28px] font-bold text-[#111827] tracking-tight">Choose the right journal</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {jrnls.map(j => {
              const pubTypes: string[] = Array.isArray(j.publication_types) ? j.publication_types : []
              return (
                <div key={j.id} className="bg-[#f7f8fa] rounded-xl border border-gray-200/75 overflow-hidden">
                  <div className="h-16 flex items-center justify-center relative" style={{ backgroundColor: j.cover_color }}>
                    <div className="absolute inset-0 opacity-10"
                      style={{ backgroundImage: 'linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
                    <span className="relative text-white font-bold text-sm">{j.short_name}</span>
                  </div>
                  <div className="p-4">
                    <h3 className="text-sm font-semibold text-[#111827] mb-1 leading-snug">{j.name}</h3>
                    <p className="text-xs text-[#9ca3af] mb-1">
                      {j.issn ? `ISSN ${j.issn}` : ''}
                      {j.issn && j.impact_factor ? ' · ' : ''}
                      {j.impact_factor ? `IF ${j.impact_factor}` : ''}
                      {j.frequency ? ` · ${j.frequency}` : ''}
                    </p>
                    {pubTypes.length > 0 && (
                      <p className="text-[11px] text-emerald-700 font-medium mb-2">{pubTypes.join(', ')}</p>
                    )}
                    <p className="text-xs text-[#6b7280] leading-relaxed line-clamp-3 mb-4">{j.scope}</p>
                    <Link href={`/journals/${j.slug}/submit`}
                      className="block text-center text-xs font-semibold text-white py-2 rounded-lg transition-colors"
                      style={{ backgroundColor: j.accent_color }}>
                      Submit to {j.short_name}
                    </Link>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}
