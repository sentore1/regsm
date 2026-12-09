import Link from 'next/link'
import { FileText, User, BookOpen, Settings, Upload, Search, ChevronRight } from 'lucide-react'

export const metadata = {
  title: 'Help Centre — REGSM Publishing',
  description: 'Find answers, guides, and step-by-step instructions for submitting manuscripts, managing your REGSM author account, and tracking your submission.',
}

const categories = [
  {
    icon: Upload,
    title: 'Submitting a Manuscript',
    slug: 'submitting',
    articles: [
      'How do I create an account?',
      'Which journal should I submit to?',
      'What file formats are accepted?',
      'How do I anonymise my manuscript?',
      'Can I submit to more than one journal at once?',
    ],
  },
  {
    icon: Search,
    title: 'Tracking Your Submission',
    slug: 'tracking',
    articles: [
      'How do I check the status of my submission?',
      'What do the submission statuses mean?',
      'How long does peer review take?',
      'What happens after I receive reviewer comments?',
      'How do I submit a revised manuscript?',
    ],
  },
  {
    icon: User,
    title: 'Your Author Account',
    slug: 'account',
    articles: [
      'How do I update my profile information?',
      'I forgot my password — how do I reset it?',
      'How do I add an ORCID to my profile?',
      'Can I change my email address?',
      'How do I delete my account?',
    ],
  },
  {
    icon: BookOpen,
    title: 'Peer Review',
    slug: 'peer-review',
    articles: [
      'How does double-blind review work at REGSM?',
      'Who selects reviewers for my manuscript?',
      'Can I suggest or exclude reviewers?',
      'What is the appeals process for a rejection?',
      'How do I become a reviewer?',
    ],
  },
  {
    icon: FileText,
    title: 'After Publication',
    slug: 'post-publication',
    articles: [
      'How do I share my published article?',
      'Can I deposit my article in a repository?',
      'How do I report an error in my published article?',
      'How do I cite a REGSM article?',
      'How do I request a correction or retraction?',
    ],
  },
  {
    icon: Settings,
    title: 'Technical Issues',
    slug: 'technical',
    articles: [
      'The file upload is not working — what should I do?',
      'I am not receiving email notifications.',
      'The page is not loading correctly in my browser.',
      'How do I clear my browser cache?',
      'Who do I contact for urgent technical help?',
    ],
  },
]

const popularArticles = [
  { title: 'How to submit your first manuscript', category: 'Submitting', href: '#' },
  { title: 'What do submission statuses mean?', category: 'Tracking', href: '#' },
  { title: 'Double-blind review — a guide for authors', category: 'Peer Review', href: '#' },
  { title: 'Sharing your published article under CC BY', category: 'After Publication', href: '#' },
  { title: 'Resetting your password', category: 'Account', href: '#' },
]

export default function HelpPage() {
  return (
    <>
      {/* Hero with search */}
      <section
        className="relative text-white pt-16 pb-24"
        style={{
          backgroundColor: '#025134',
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <span className="inline-block text-[11px] font-semibold uppercase tracking-widest text-emerald-300/80 mb-4">
            Support
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold leading-tight tracking-tight mb-4">
            Help Centre
          </h1>
          <p className="text-sm sm:text-[15px] text-emerald-100/80 leading-relaxed mb-8 max-w-lg mx-auto">
            Step-by-step guides for every part of the REGSM submission process — from creating
            your account to sharing your published article.
          </p>
          {/* Static search bar (visual — links to contact for real help) */}
          <div className="max-w-xl mx-auto flex items-center bg-white rounded-xl overflow-hidden shadow-lg border border-black/5">
            <Search className="w-4 h-4 text-gray-400 ml-4 shrink-0" />
            <input
              type="text"
              placeholder="Search help articles…"
              className="flex-1 px-3 py-3.5 text-gray-900 text-sm outline-none placeholder:text-gray-400"
            />
            <Link
              href="/contact"
              className="bg-[#025134] hover:bg-[#01442b] text-white text-sm font-medium px-5 py-3.5 transition-colors shrink-0"
            >
              Ask us
            </Link>
          </div>
        </div>
      </section>

      {/* Popular articles */}
      <section className="bg-white border-b border-gray-200/60 py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-[#025134] mb-5">
            Most read
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {popularArticles.map(({ title, category, href }) => (
              <a
                key={title}
                href={href}
                className="group bg-[#f7f8fa] hover:bg-white border border-gray-200/75 hover:border-gray-300 rounded-xl px-4 py-3.5 flex items-center justify-between gap-3 transition-all"
              >
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[#9ca3af]">{category}</span>
                  <p className="text-xs font-medium text-[#111827] mt-0.5 leading-snug group-hover:text-[#025134] transition-colors">
                    {title}
                  </p>
                </div>
                <ChevronRight className="w-4 h-4 text-[#9ca3af] group-hover:text-[#025134] shrink-0 transition-colors" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Categories grid */}
      <section className="bg-[#f7f8fa] py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <span className="block text-[11px] font-semibold uppercase tracking-widest text-[#025134] mb-2">
              Browse by topic
            </span>
            <h2 className="text-2xl sm:text-[28px] font-bold text-[#111827] tracking-tight">
              All help categories
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {categories.map(({ icon: Icon, title, articles }) => (
              <div
                key={title}
                className="bg-white rounded-xl border border-gray-200/75 overflow-hidden hover:shadow-md transition-all"
              >
                <div className="px-5 pt-5 pb-4 border-b border-gray-100 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4 text-[#025134]" />
                  </div>
                  <h3 className="text-sm font-semibold text-[#111827]">{title}</h3>
                </div>
                <ul className="px-5 py-3 space-y-1">
                  {articles.map(a => (
                    <li key={a}>
                      <a
                        href="#"
                        className="flex items-center gap-2 text-xs text-[#374151] hover:text-[#025134] py-1.5 transition-colors group"
                      >
                        <ChevronRight className="w-3 h-3 text-[#9ca3af] group-hover:text-[#025134] shrink-0 transition-colors" />
                        {a}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Still need help */}
      <section className="bg-white border-t border-gray-200/60 py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#025134] rounded-2xl p-8 sm:p-10 text-white flex flex-col md:flex-row md:items-center justify-between gap-6"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)',
              backgroundSize: '48px 48px',
            }}
          >
            <div>
              <h2 className="text-lg font-bold mb-1 tracking-tight">Still need help?</h2>
              <p className="text-sm text-emerald-100/80">
                If you can't find the answer here, our support team usually replies within 2 business days.
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0 flex-wrap">
              <Link
                href="/faq"
                className="px-4 py-2 border border-white/30 text-white text-xs font-medium rounded-md hover:bg-white/10 transition-colors"
              >
                Read FAQs
              </Link>
              <Link
                href="/contact"
                className="px-4 py-2 bg-white text-[#025134] text-xs font-semibold rounded-md hover:bg-emerald-50 transition-colors"
              >
                Contact us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
