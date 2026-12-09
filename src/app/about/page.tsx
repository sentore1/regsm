import Link from 'next/link'
import { BookOpen, Users, Award, Globe, Target, Lightbulb, Shield } from 'lucide-react'
import { createClient } from '@/lib/supabase/server'

export const instant = false

export const metadata = {
  title: 'About REGSM Publishing',
  description: 'Learn about REGSM Publishing — our mission, history, and the team behind peer-reviewed open access journals.',
}

const values = [
  {
    icon: Shield,
    title: 'Rigorous Peer Review',
    body: 'Every submission undergoes double-blind review by at least two independent experts. We uphold methodological integrity and scholarly standards without compromise.',
  },
  {
    icon: Globe,
    title: 'Open Access',
    body: 'All published research is freely accessible worldwide. We believe knowledge should not be locked behind paywalls — science belongs to everyone.',
  },
  {
    icon: Lightbulb,
    title: 'Interdisciplinary Impact',
    body: 'Our journals sit at the intersection of Afrotropical ecology, African science, and mammal science — fields that must speak to each other to solve real-world problems.',
  },
  {
    icon: Target,
    title: 'Author-Centred Service',
    body: 'From first submission to final publication, authors receive timely decisions, structured reviewer feedback, and dedicated editorial support throughout the process.',
  },
]

const milestones = [
  { year: '2022', event: 'REGSM Publishing founded; Afrotropical Environment and Wildlife launched.' },
  { year: '2023', event: 'Issues and Perspectives on African Science and Theriologica Africana added to the portfolio.' },
  { year: '2023', event: 'ISSN registration secured for all three journals; online submission system launched.' },
  { year: '2024', event: 'Open-access mandate adopted across all titles; author count surpasses 1,000.' },
]

export default async function AboutPage() {
  const sb = await createClient()
  const { data: journals } = await sb
    .from('journals')
    .select('id, slug, name, short_name, issn, cover_color, accent_color, impact_factor')
    .eq('active', true)
    .order('name')

  const jrnls = journals ?? []
  const avgIF = jrnls.length > 0
    ? (jrnls.reduce((s, j) => s + parseFloat(j.impact_factor ?? '0'), 0) / jrnls.length).toFixed(2)
    : '—'

  return (
    <>
      {/* Hero */}
      <section className="relative text-white pt-16 pb-20 sm:pb-28"
        style={{
          backgroundColor: '#025134',
          backgroundImage: 'linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-block text-[11px] font-semibold uppercase tracking-widest text-emerald-300/80 mb-4">Company</span>
          <h1 className="text-3xl sm:text-4xl md:text-[42px] font-bold leading-[1.15] tracking-tight mb-5 max-w-2xl">
            About REGSM Publishing
          </h1>
          <p className="max-w-xl text-sm sm:text-[15px] text-emerald-100/80 leading-relaxed">
            REGSM Publishing is an independent open-access publisher dedicated to advancing peer-reviewed research in Afrotropical environment and wildlife, African science, and mammal science. We exist to make rigorous scholarship free and accessible to every researcher, policymaker, and practitioner on the planet.
          </p>
          <div className="mt-8 flex items-center gap-3 flex-wrap">
            <Link href="/auth/register"
              className="px-5 py-2.5 bg-white text-[#025134] text-sm font-semibold rounded-md shadow-sm hover:bg-emerald-50 transition-colors">
              Submit your research
            </Link>
            <Link href="/#journals"
              className="px-5 py-2.5 border border-white/30 text-white text-sm font-medium rounded-md hover:bg-white/10 transition-colors">
              Browse journals
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white border-b border-gray-200/60">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
          {[
            { icon: BookOpen, value: String(jrnls.length), label: 'Active Journals' },
            { icon: Award,    value: avgIF,                label: 'Avg. Impact Factor' },
            { icon: Users,    value: '1,200+',             label: 'Registered Authors' },
            { icon: Globe,    value: '100%',               label: 'Open Access' },
          ].map(({ icon: Icon, value, label }) => (
            <div key={label} className="flex flex-col items-center gap-1">
              <Icon className="w-4 h-4 text-[#025134] mb-0.5" />
              <div className="text-xl font-bold text-[#111827]">{value}</div>
              <div className="text-xs text-[#6b7280]">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Mission */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="block text-[11px] font-semibold uppercase tracking-widest text-[#025134] mb-3">Our Mission</span>
              <h2 className="text-2xl sm:text-[28px] font-bold text-[#111827] tracking-tight mb-4">
                Connecting research to real-world impact
              </h2>
              <p className="text-sm text-[#6b7280] leading-relaxed mb-4">
                The problems facing African ecosystems, mammal populations, and the continent's scientific community are interconnected. REGSM was founded on the conviction that high-quality, openly accessible scholarship is one of the most direct levers we have to improve policy decisions and practitioner outcomes.
              </p>
              <p className="text-sm text-[#6b7280] leading-relaxed">
                We publish work that is empirically grounded, methodologically transparent, and written to be understood beyond the academy.
              </p>
            </div>
            <div className="rounded-xl overflow-hidden border border-gray-200/70 aspect-[4/3] bg-gray-100">
              <img src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=900&q=80"
                alt="Researchers collaborating" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-[#f7f8fa] border-t border-gray-200/60 py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <span className="block text-[11px] font-semibold uppercase tracking-widest text-[#025134] mb-2">What We Stand For</span>
            <h2 className="text-2xl sm:text-[28px] font-bold text-[#111827] tracking-tight">Our core values</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {values.map(({ icon: Icon, title, body }) => (
              <div key={title} className="bg-white rounded-xl border border-gray-200/75 p-6 flex gap-4">
                <div className="w-9 h-9 rounded-lg bg-emerald-50 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-[#025134]" />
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

      {/* Timeline */}
      <section className="bg-white border-t border-gray-200/60 py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <span className="block text-[11px] font-semibold uppercase tracking-widest text-[#025134] mb-2">History</span>
            <h2 className="text-2xl sm:text-[28px] font-bold text-[#111827] tracking-tight">Our milestones</h2>
          </div>
          <div className="relative border-l-2 border-gray-200 ml-4 space-y-8">
            {milestones.map(({ year, event }, i) => (
              <div key={i} className="relative pl-8">
                <div className="absolute -left-[9px] top-0.5 w-4 h-4 rounded-full bg-[#025134] border-2 border-white shadow" />
                <div className="text-[11px] font-semibold text-[#025134] mb-0.5 uppercase tracking-wider">{year}</div>
                <p className="text-sm text-[#374151]">{event}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Journals */}
      <section className="bg-[#f7f8fa] border-t border-gray-200/60 py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <span className="block text-[11px] font-semibold uppercase tracking-widest text-[#025134] mb-2">Portfolio</span>
            <h2 className="text-2xl sm:text-[28px] font-bold text-[#111827] tracking-tight">Our journals</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {jrnls.map(j => (
              <Link key={j.id} href={`/journals/${j.slug}`}
                className="group bg-white rounded-xl border border-gray-200/75 overflow-hidden hover:shadow-md transition-all">
                <div className="h-20 flex items-center justify-center relative" style={{ backgroundColor: j.cover_color }}>
                  <div className="absolute inset-0 opacity-10"
                    style={{ backgroundImage: 'linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
                  <span className="relative text-white font-bold text-sm">{j.short_name}</span>
                </div>
                <div className="p-4">
                  <h3 className="text-sm font-semibold text-[#111827] mb-1 group-hover:text-[#025134] transition-colors leading-snug">{j.name}</h3>
                  <p className="text-[11px] text-[#9ca3af]">
                    {j.issn ? `ISSN ${j.issn}` : ''}
                    {j.issn && j.impact_factor ? ' · ' : ''}
                    {j.impact_factor ? `IF ${j.impact_factor}` : ''}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#025134] py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 tracking-tight">Ready to publish with us?</h2>
          <p className="text-sm text-emerald-100/80 mb-7 max-w-md mx-auto">
            Join over 1,200 authors who trust REGSM for fast, rigorous, open-access publishing.
          </p>
          <div className="flex items-center justify-center gap-3 flex-wrap">
            <Link href="/author-guidelines"
              className="px-5 py-2.5 border border-white/30 text-white text-sm font-medium rounded-md hover:bg-white/10 transition-colors">
              Author guidelines
            </Link>
            <Link href="/auth/register"
              className="px-5 py-2.5 bg-white text-[#025134] text-sm font-semibold rounded-md hover:bg-emerald-50 transition-colors">
              Create an account
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
