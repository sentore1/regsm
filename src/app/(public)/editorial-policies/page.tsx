import Link from 'next/link'
import { Shield, Eye, RefreshCw, FileText, AlertTriangle, CheckCircle } from 'lucide-react'

export const metadata = {
  title: 'Editorial Policies — REGSM Publishing',
  description: 'Read the editorial policies governing peer review, publication ethics, authorship, corrections, and retractions at REGSM Publishing.',
}

const sections = [
  {
    id: 'peer-review',
    icon: Eye,
    title: 'Peer Review Process',
    content: [
      {
        heading: 'Double-blind review',
        body: 'All submissions undergo double-blind peer review: author identities are hidden from reviewers and reviewer identities are hidden from authors. This protects objectivity on both sides.',
      },
      {
        heading: 'Reviewer selection',
        body: 'The handling editor selects at least two independent reviewers with demonstrable expertise in the manuscript\'s subject area. Reviewers must declare any potential conflicts of interest before accepting an invitation.',
      },
      {
        heading: 'Review timeline',
        body: 'Authors receive an initial decision (accept, minor revisions, major revisions, or reject) within 8 weeks of submission. Revised manuscripts are typically re-reviewed within 4 weeks.',
      },
      {
        heading: 'Editorial decisions',
        body: 'Final decisions rest with the Editor-in-Chief of each journal. Editorial decisions are based solely on scholarly merit, originality, and fit with the journal\'s scope — never on author identity, affiliation, or funding source.',
      },
    ],
  },
  {
    id: 'ethics',
    icon: Shield,
    title: 'Publication Ethics',
    content: [
      {
        heading: 'Originality and plagiarism',
        body: 'Submitted manuscripts must be original and must not be under consideration elsewhere. All submissions are screened for plagiarism before review. Authors must cite all sources accurately and fully.',
      },
      {
        heading: 'Data integrity',
        body: 'Authors must not fabricate, falsify, or selectively report data. Underlying datasets should be preserved and, where appropriate, made available as supplementary material or via a public repository.',
      },
      {
        heading: 'Conflict of interest',
        body: 'Authors must disclose all financial and non-financial relationships that could be perceived to influence the results or interpretation. Undisclosed conflicts discovered after publication will result in a correction notice.',
      },
      {
        heading: 'Ethical approval',
        body: 'Research involving human participants, personal data, or animals must include the name of the approving ethics committee and the approval reference number. Informed consent procedures must be described.',
      },
    ],
  },
  {
    id: 'authorship',
    icon: FileText,
    title: 'Authorship & Contributorship',
    content: [
      {
        heading: 'Authorship criteria',
        body: 'Authorship requires: (1) substantial contribution to conception, design, data collection, or analysis; (2) drafting or critically revising the manuscript; (3) approval of the final version; and (4) accountability for the work. Individuals who meet only some criteria should be listed in the acknowledgements.',
      },
      {
        heading: 'Corresponding author',
        body: 'The corresponding author acts as the point of contact during review and post-publication. They are responsible for ensuring all co-authors have approved the final submission and agreed to the authorship list.',
      },
      {
        heading: 'Changes to authorship',
        body: 'Requests to add, remove, or reorder authors after submission must be submitted in writing by the corresponding author and approved by all listed authors. Such requests are carefully scrutinised and may delay review.',
      },
    ],
  },
  {
    id: 'corrections',
    icon: RefreshCw,
    title: 'Corrections & Retractions',
    content: [
      {
        heading: 'Corrections',
        body: 'If an author identifies a significant error in a published article, they should contact the editorial office immediately. Corrections are published as a citable erratum linked to the original article. Minor typographical errors may be corrected in an online version note.',
      },
      {
        heading: 'Retractions',
        body: 'Articles may be retracted if they contain critical errors that invalidate the conclusions, or if there is evidence of research misconduct. Retraction notices are published with a clear statement of the reason and remain permanently linked to the original article.',
      },
      {
        heading: 'Expressions of concern',
        body: 'Where an investigation into alleged misconduct is ongoing and the article remains in question, REGSM may issue an Expression of Concern to alert readers. This notice will be updated or removed once the investigation concludes.',
      },
    ],
  },
  {
    id: 'complaints',
    icon: AlertTriangle,
    title: 'Complaints & Appeals',
    content: [
      {
        heading: 'Appeals process',
        body: 'Authors who believe their manuscript was rejected due to a procedural error or a demonstrably incorrect technical assessment may appeal to the Editor-in-Chief within 30 days of the decision. Appeals must clearly state the grounds and must not simply re-argue the science.',
      },
      {
        heading: 'Complaints',
        body: 'Complaints about editorial conduct, reviewer behaviour, or publication ethics should be directed in writing to the REGSM editorial office. All complaints are logged, investigated impartially, and responded to within 15 working days.',
      },
    ],
  },
]

export default function EditorialPoliciesPage() {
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
            Company
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold leading-tight tracking-tight mb-4 max-w-2xl">
            Editorial Policies
          </h1>
          <p className="max-w-xl text-sm sm:text-[15px] text-emerald-100/80 leading-relaxed">
            REGSM Publishing upholds the highest standards of publication ethics. These policies
            apply to all journals in our portfolio and govern every stage from submission to
            post-publication correction.
          </p>
        </div>
      </section>

      {/* On-page nav */}
      <div className="bg-white border-b border-gray-200/80 sticky top-14 z-30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex gap-1 overflow-x-auto scrollbar-none py-0">
            {sections.map(s => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="shrink-0 px-3.5 py-3 text-xs font-medium text-[#6b7280] hover:text-[#111827] border-b-2 border-transparent hover:border-[#025134] transition-colors whitespace-nowrap"
              >
                {s.title}
              </a>
            ))}
          </nav>
        </div>
      </div>

      {/* Content */}
      <div className="bg-white py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">

            {/* Sidebar */}
            <aside className="lg:col-span-1 hidden lg:block">
              <div className="sticky top-28 bg-gray-50 rounded-xl border border-gray-200/75 p-5">
                <p className="text-[11px] font-semibold uppercase tracking-widest text-[#6b7280] mb-3">
                  On this page
                </p>
                <ul className="space-y-2">
                  {sections.map(s => (
                    <li key={s.id}>
                      <a
                        href={`#${s.id}`}
                        className="text-xs text-[#374151] hover:text-[#025134] transition-colors flex items-center gap-1.5"
                      >
                        <s.icon className="w-3 h-3 text-[#9ca3af]" />
                        {s.title}
                      </a>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 pt-5 border-t border-gray-200">
                  <p className="text-[11px] text-[#9ca3af] leading-relaxed mb-3">
                    Questions about these policies?
                  </p>
                  <Link
                    href="/contact"
                    className="block text-center text-xs font-medium text-[#025134] border border-[#025134]/30 rounded-lg px-3 py-2 hover:bg-emerald-50 transition-colors"
                  >
                    Contact editorial office
                  </Link>
                </div>
              </div>
            </aside>

            {/* Main */}
            <main className="lg:col-span-3 space-y-14">
              {sections.map(({ id, icon: Icon, title, content }) => (
                <section key={id} id={id} className="scroll-mt-28">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 text-[#025134]" />
                    </div>
                    <h2 className="text-lg sm:text-xl font-bold text-[#111827]">{title}</h2>
                  </div>
                  <div className="space-y-5">
                    {content.map(({ heading, body }) => (
                      <div key={heading} className="border-l-2 border-gray-200 pl-5">
                        <h3 className="text-sm font-semibold text-[#111827] mb-1">{heading}</h3>
                        <p className="text-sm text-[#6b7280] leading-relaxed">{body}</p>
                      </div>
                    ))}
                  </div>
                </section>
              ))}

              {/* Compliance note */}
              <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-5 flex gap-3">
                <CheckCircle className="w-5 h-5 text-[#025134] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-[#111827] mb-1">COPE membership</p>
                  <p className="text-xs text-[#6b7280] leading-relaxed">
                    REGSM Publishing adheres to the guidelines of the Committee on Publication
                    Ethics (COPE). All editorial and publishing staff are trained on COPE core
                    practices, and unresolved ethics disputes may be escalated to COPE for
                    independent guidance.
                  </p>
                </div>
              </div>
            </main>
          </div>
        </div>
      </div>

      {/* Footer CTA */}
      <section className="bg-[#f7f8fa] border-t border-gray-200/60 py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div>
            <p className="text-sm font-semibold text-[#111827]">Ready to submit?</p>
            <p className="text-xs text-[#6b7280] mt-0.5">Review the author guidelines before preparing your manuscript.</p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/author-guidelines"
              className="px-4 py-2 text-xs font-medium text-[#374151] bg-white border border-gray-200 rounded-md shadow-sm hover:bg-gray-50 transition-colors"
            >
              Author guidelines
            </Link>
            <Link
              href="/auth/register"
              className="px-4 py-2 text-xs font-semibold text-white bg-[#0ea563] hover:bg-[#0b8e54] rounded-md shadow-sm transition-colors"
            >
              Get started
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
