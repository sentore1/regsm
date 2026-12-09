import Link from 'next/link'
import { Globe, Unlock, BookOpen, Users, TrendingUp, CheckCircle } from 'lucide-react'

export const metadata = {
  title: 'Open Access — REGSM Publishing',
  description: 'Understand the open access model at REGSM Publishing — how we fund publication, what licences we use, and why free access to research benefits science.',
}

const benefits = [
  {
    icon: Globe,
    title: 'Worldwide readership',
    body: 'Open access removes the paywall. Any researcher, policymaker, student, or practitioner — anywhere in the world — can read, download, and share your work without a subscription.',
  },
  {
    icon: TrendingUp,
    title: 'Higher citation impact',
    body: 'Studies consistently show that open-access articles receive more citations than paywalled equivalents. Greater visibility means greater influence on your field.',
  },
  {
    icon: Users,
    title: 'Public benefit',
    body: 'Research funded by public grants should be publicly available. REGSM\'s open-access model ensures taxpayer-funded science is returned to the public in full.',
  },
  {
    icon: BookOpen,
    title: 'Immediate availability',
    body: 'Articles are published online and assigned a DOI the same day acceptance is confirmed — no embargo, no delayed access, no gated abstracts.',
  },
]

const licences = [
  {
    name: 'CC BY 4.0',
    label: 'Default licence',
    description:
      'The Creative Commons Attribution 4.0 International licence allows anyone to share and adapt the work for any purpose, provided the original authors and source are credited.',
    highlight: true,
  },
  {
    name: 'CC BY-NC 4.0',
    label: 'Non-commercial',
    description:
      'Permits sharing and adaptation for non-commercial purposes only. Available on request where the funding mandate requires it. Authors must specify this preference at submission.',
    highlight: false,
  },
  {
    name: 'CC BY-ND 4.0',
    label: 'No derivatives',
    description:
      'Allows sharing with attribution but prohibits derivative works. Used rarely and only where institutional policy requires it. Contact the editorial office to discuss.',
    highlight: false,
  },
]

const faqs = [
  {
    q: 'Is there an article processing charge (APC)?',
    a: 'REGSM currently operates a no-APC model for all three journals. Publication is free to authors. We are sustained by institutional support and grant funding, allowing us to maintain true open access without shifting costs to authors.',
  },
  {
    q: 'Can I deposit my article in an institutional repository?',
    a: 'Yes. Under CC BY 4.0, the published version of record may be deposited immediately in any institutional or subject repository, including PubMed Central, Europe PMC, or your university\'s open repository.',
  },
  {
    q: 'Does REGSM comply with funder open-access mandates?',
    a: 'Yes. Our immediate open-access policy with CC BY 4.0 meets the requirements of Plan S, Wellcome Trust, NIH, UKRI, and most other major funders. Contact us if you need a specific compliance letter.',
  },
  {
    q: 'What is the REGSM self-archiving policy?',
    a: 'Authors may post the accepted manuscript (post-print) on their personal webpage, institutional repository, or preprint server at any time. The published PDF may also be shared immediately after publication.',
  },
]

export default function OpenAccessPage() {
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
            Open Access at REGSM
          </h1>
          <p className="max-w-xl text-sm sm:text-[15px] text-emerald-100/80 leading-relaxed mb-8">
            Every article published in a REGSM journal is immediately and permanently free to
            read, download, and share. No paywalls. No embargoes. No article processing charges.
          </p>
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-2">
            <Unlock className="w-4 h-4 text-emerald-300" />
            <span className="text-sm font-medium text-white">100% Open Access · Zero APCs</span>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <span className="block text-[11px] font-semibold uppercase tracking-widest text-[#025134] mb-2">
              Why it matters
            </span>
            <h2 className="text-2xl sm:text-[28px] font-bold text-[#111827] tracking-tight">
              The case for open access
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {benefits.map(({ icon: Icon, title, body }) => (
              <div
                key={title}
                className="bg-[#f7f8fa] rounded-xl border border-gray-200/75 p-6 flex gap-4"
              >
                <div className="w-9 h-9 rounded-lg bg-white border border-gray-200 flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4 text-[#025134]" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#111827] mb-1">{title}</h3>
                  <p className="text-xs text-[#6b7280] leading-relaxed">{body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Licences */}
      <section className="bg-[#f7f8fa] border-t border-gray-200/60 py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <span className="block text-[11px] font-semibold uppercase tracking-widest text-[#025134] mb-2">
              Licensing
            </span>
            <h2 className="text-2xl sm:text-[28px] font-bold text-[#111827] tracking-tight mb-2">
              Creative Commons licences
            </h2>
            <p className="text-sm text-[#6b7280] max-w-lg">
              All REGSM articles are published under a Creative Commons licence. The default is
              CC BY 4.0 — the most permissive and widely accepted open-access licence.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {licences.map(({ name, label, description, highlight }) => (
              <div
                key={name}
                className={`rounded-xl border p-5 flex flex-col gap-3 ${
                  highlight
                    ? 'bg-white border-[#025134]/20 ring-1 ring-[#025134]/10'
                    : 'bg-white border-gray-200/75'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-sm font-bold text-[#111827]">{name}</span>
                  {highlight && (
                    <span className="text-[10px] font-semibold bg-emerald-100 text-[#025134] px-2 py-0.5 rounded-full">
                      Default
                    </span>
                  )}
                  {!highlight && (
                    <span className="text-[10px] font-medium text-[#9ca3af] bg-gray-100 px-2 py-0.5 rounded-full">
                      {label}
                    </span>
                  )}
                </div>
                <p className="text-xs text-[#6b7280] leading-relaxed flex-1">{description}</p>
                <a
                  href={`https://creativecommons.org/licenses/${name.toLowerCase().replace(' ', '-').replace('cc-', '')}/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] font-medium text-[#025134] hover:underline"
                >
                  Read full licence →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-white border-t border-gray-200/60 py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <span className="block text-[11px] font-semibold uppercase tracking-widest text-[#025134] mb-2">
              Common questions
            </span>
            <h2 className="text-2xl sm:text-[28px] font-bold text-[#111827] tracking-tight">
              Open access FAQs
            </h2>
          </div>
          <div className="space-y-4 max-w-3xl">
            {faqs.map(({ q, a }) => (
              <div
                key={q}
                className="bg-[#f7f8fa] rounded-xl border border-gray-200/75 p-5"
              >
                <div className="flex gap-3">
                  <CheckCircle className="w-4 h-4 text-[#025134] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-[#111827] mb-1.5">{q}</p>
                    <p className="text-xs text-[#6b7280] leading-relaxed">{a}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#025134] py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="text-xl font-bold text-white mb-1 tracking-tight">
              Publish open access with REGSM
            </h2>
            <p className="text-sm text-emerald-100/80">
              Free for authors. Immediate access for readers. Globally compliant.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0 flex-wrap">
            <Link
              href="/faq"
              className="px-5 py-2.5 border border-white/30 text-white text-sm font-medium rounded-md hover:bg-white/10 transition-colors"
            >
              More FAQs
            </Link>
            <Link
              href="/auth/register"
              className="px-5 py-2.5 bg-white text-[#025134] text-sm font-semibold rounded-md hover:bg-emerald-50 transition-colors"
            >
              Submit now
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
