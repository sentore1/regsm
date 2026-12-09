'use client'
import { useState } from 'react'
import Link from 'next/link'
import { ChevronDown } from 'lucide-react'

const faqGroups = [
  {
    group: 'Submissions',
    items: [
      {
        q: 'How do I submit a manuscript?',
        a: 'Create a free REGSM author account, then visit the submission page of your chosen journal and follow the four-step wizard: checklist, file upload, metadata, and confirmation. You will receive an acknowledgement email once your submission is logged.',
      },
      {
        q: 'Is there a submission fee or article processing charge?',
        a: 'No. REGSM operates a no-APC model. Submission and publication are completely free for all authors. We are sustained by institutional support, so we never charge authors or readers.',
      },
      {
        q: 'Can I submit to more than one REGSM journal simultaneously?',
        a: 'No. Simultaneous submission to multiple journals — whether within or outside the REGSM portfolio — is not permitted. The manuscript must be under consideration at only one journal at a time.',
      },
      {
        q: 'What file formats are accepted?',
        a: 'We accept PDF and DOCX files. The manuscript must be a single file containing the main text, figures, and tables. A separate title page (with author details) should be uploaded as a second file during the metadata step.',
      },
      {
        q: 'My manuscript is in LaTeX. What should I do?',
        a: 'Please compile your LaTeX manuscript to PDF before submitting. If your manuscript is accepted, the production team will request the original source files for typesetting.',
      },
    ],
  },
  {
    group: 'Peer Review',
    items: [
      {
        q: 'How long does the review process take?',
        a: 'Most manuscripts receive an initial decision within 8 weeks of submission. Revised manuscripts are typically re-reviewed within 4 weeks. We send status updates if a review is taking longer than expected.',
      },
      {
        q: 'Is peer review double-blind?',
        a: 'Yes. REGSM uses double-blind review for all journals. Author identities are hidden from reviewers, and reviewer identities are hidden from authors throughout the review process.',
      },
      {
        q: 'Can I appeal a rejection?',
        a: 'Yes. If you believe the rejection was based on a factual error or a demonstrably flawed technical assessment, you may submit a written appeal to the Editor-in-Chief within 30 days. Appeals that simply re-argue the science without new evidence are not considered.',
      },
      {
        q: 'Can I suggest or exclude specific reviewers?',
        a: 'You may suggest up to three potential reviewers during submission, provided they have no conflict of interest with your work. You may also request that up to two individuals be excluded, with a brief reason. The editor is not obliged to follow these suggestions.',
      },
    ],
  },
  {
    group: 'After Acceptance',
    items: [
      {
        q: 'How quickly will my article be published after acceptance?',
        a: 'Accepted manuscripts are typeset, assigned a DOI, and published online within 10 business days of final acceptance. Authors receive a proof to review before the article goes live.',
      },
      {
        q: 'Can I share my published article freely?',
        a: 'Yes. All REGSM articles are published under CC BY 4.0, which allows anyone to share, copy, distribute, and adapt the work for any purpose, provided the original authors and source are credited.',
      },
      {
        q: 'Can I deposit my article in PubMed Central or my institutional repository?',
        a: 'Yes, immediately. Under our open-access policy there is no embargo. The published version of record (the final PDF) may be deposited in any repository on the day of publication.',
      },
      {
        q: 'How do I correct an error in my published article?',
        a: 'Contact the editorial office as soon as you identify the error. Minor errors may be corrected via an online note; significant errors affecting the results or conclusions require a formal erratum notice. All corrections are published as citable records linked to the original article.',
      },
    ],
  },
  {
    group: 'Accounts & Technical',
    items: [
      {
        q: 'How do I reset my password?',
        a: 'On the sign-in page, click "Forgot password" and enter the email address associated with your account. You will receive a reset link within a few minutes. Check your spam folder if it does not arrive.',
      },
      {
        q: 'Can I track the status of my submission?',
        a: 'Yes. Log in to your REGSM dashboard to see the current status of every submission — from "Submitted" through "Under Review", "Revisions Required", "Accepted", to "Published".',
      },
      {
        q: 'The submission system is not accepting my file. What should I do?',
        a: 'Check that your file is PDF or DOCX, is under 30 MB, and does not have a password or digital rights management (DRM) restriction applied. If the problem persists, contact our technical support team at authors@regsm.org.',
      },
      {
        q: 'How do I update my affiliation or contact details?',
        a: 'Log in and go to your profile page from the dashboard. You can update your name, affiliation, ORCID, and email address at any time. Changes take effect immediately.',
      },
    ],
  },
]

function AccordionItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border-b border-gray-100 last:border-0">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-start justify-between gap-4 py-4 text-left"
      >
        <span className={`text-sm font-medium transition-colors ${open ? 'text-[#025134]' : 'text-[#111827]'}`}>
          {q}
        </span>
        <ChevronDown
          className={`w-4 h-4 shrink-0 mt-0.5 text-[#9ca3af] transition-transform ${open ? 'rotate-180 text-[#025134]' : ''}`}
        />
      </button>
      {open && (
        <div className="pb-4 pr-8">
          <p className="text-sm text-[#6b7280] leading-relaxed">{a}</p>
        </div>
      )}
    </div>
  )
}

export default function FaqPage() {
  const [activeGroup, setActiveGroup] = useState(faqGroups[0].group)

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
            Support
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold leading-tight tracking-tight mb-4">
            Frequently Asked Questions
          </h1>
          <p className="max-w-lg text-sm sm:text-[15px] text-emerald-100/80 leading-relaxed">
            Quick answers to the most common questions about submitting, peer review, publication, and your author account.
          </p>
        </div>
      </section>

      {/* Tab nav */}
      <div className="bg-white border-b border-gray-200/80 sticky top-14 z-30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex gap-1 overflow-x-auto scrollbar-none">
            {faqGroups.map(({ group }) => (
              <button
                key={group}
                onClick={() => setActiveGroup(group)}
                className={`shrink-0 px-4 py-3 text-xs font-medium border-b-2 transition-colors whitespace-nowrap ${
                  activeGroup === group
                    ? 'border-[#025134] text-[#025134]'
                    : 'border-transparent text-[#6b7280] hover:text-[#111827]'
                }`}
              >
                {group}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* FAQ content */}
      <section className="bg-white py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">

            {/* Sidebar */}
            <aside className="hidden lg:block lg:col-span-1">
              <div className="sticky top-28 bg-[#f7f8fa] rounded-xl border border-gray-200/75 p-5">
                <p className="text-[11px] font-semibold uppercase tracking-widest text-[#9ca3af] mb-3">
                  Categories
                </p>
                <ul className="space-y-1">
                  {faqGroups.map(({ group, items }) => (
                    <li key={group}>
                      <button
                        onClick={() => setActiveGroup(group)}
                        className={`w-full flex items-center justify-between gap-2 text-xs py-1.5 px-2 rounded-md transition-colors text-left ${
                          activeGroup === group
                            ? 'bg-white border border-gray-200 text-[#025134] font-semibold'
                            : 'text-[#374151] hover:text-[#025134]'
                        }`}
                      >
                        <span>{group}</span>
                        <span className="text-[10px] text-[#9ca3af] font-normal shrink-0">
                          {items.length}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 pt-5 border-t border-gray-200">
                  <p className="text-[11px] text-[#9ca3af] mb-3">Can't find what you need?</p>
                  <Link
                    href="/contact"
                    className="block text-center text-xs font-medium text-[#025134] border border-[#025134]/30 rounded-lg px-3 py-2 hover:bg-emerald-50 transition-colors"
                  >
                    Contact us
                  </Link>
                </div>
              </div>
            </aside>

            {/* Main */}
            <main className="lg:col-span-3">
              {faqGroups
                .filter(g => g.group === activeGroup)
                .map(({ group, items }) => (
                  <div key={group}>
                    <h2 className="text-lg font-bold text-[#111827] mb-6">{group}</h2>
                    <div className="bg-white rounded-xl border border-gray-200/75 px-5 divide-y divide-gray-100">
                      {items.map(({ q, a }) => (
                        <AccordionItem key={q} q={q} a={a} />
                      ))}
                    </div>
                  </div>
                ))}

              <div className="mt-8 bg-[#f7f8fa] rounded-xl border border-gray-200/75 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-sm text-[#374151]">
                  Still have questions? Our support team is ready to help.
                </p>
                <div className="flex items-center gap-3 shrink-0">
                  <Link
                    href="/help"
                    className="text-xs font-medium text-[#374151] border border-gray-200 bg-white px-4 py-2 rounded-md hover:bg-gray-50 transition-colors"
                  >
                    Help centre
                  </Link>
                  <Link
                    href="/contact"
                    className="text-xs font-semibold text-white bg-[#025134] hover:bg-[#01442b] px-4 py-2 rounded-md transition-colors"
                  >
                    Contact us
                  </Link>
                </div>
              </div>
            </main>
          </div>
        </div>
      </section>
    </>
  )
}
