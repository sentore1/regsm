'use client'
import Link from 'next/link'
import { useState, useEffect, useRef } from 'react'
import { Menu, X, LogOut, LayoutDashboard, ChevronDown, ArrowRight } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'

type Journal = {
  id: string
  slug: string
  name: string
  short_name: string
  cover_color: string
}

const FOR_AUTHORS_LINKS = [
  { label: 'Submit Manuscript',   href: '/#journals' },
  { label: 'Author Guidelines',   href: '/author-guidelines' },
  { label: 'Track Submission',    href: '/track' },
  { label: 'Open Access Policy',  href: '/open-access' },
  { label: 'Editorial Policies',  href: '/editorial-policies' },
  { label: 'FAQ',                 href: '/faq' },
]

export default function SiteNav() {
  const [mobileOpen,     setMobileOpen]     = useState(false)
  const [journalsOpen,   setJournalsOpen]   = useState(false)
  const [authorsOpen,    setAuthorsOpen]    = useState(false)
  const [user,           setUser]           = useState<any>(null)
  const [profile,        setProfile]        = useState<any>(null)
  const [journals,       setJournals]       = useState<Journal[]>([])

  const journalsRef = useRef<HTMLDivElement>(null)
  const authorsRef  = useRef<HTMLDivElement>(null)
  const router      = useRouter()

  // Load user + journals
  useEffect(() => {
    const sb = createClient()

    sb.auth.getUser().then(({ data: { user } }) => {
      setUser(user ?? null)
      if (user) {
        sb.from('profiles').select('full_name, role').eq('id', user.id).single()
          .then(({ data }) => setProfile(data))
      }
    })

    sb.from('journals').select('id, slug, name, short_name, cover_color').eq('active', true).order('name')
      .then(({ data }) => setJournals(data ?? []))

    const { data: { subscription } } = sb.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
      if (!session?.user) setProfile(null)
    })
    return () => subscription.unsubscribe()
  }, [])

  // Close dropdowns on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (journalsRef.current && !journalsRef.current.contains(e.target as Node)) setJournalsOpen(false)
      if (authorsRef.current  && !authorsRef.current.contains(e.target as Node))  setAuthorsOpen(false)
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  async function signOut() {
    const sb = createClient()
    await sb.auth.signOut()
    setUser(null)
    setProfile(null)
    router.push('/')
    router.refresh()
  }

  const initials = profile?.full_name
    ? profile.full_name.split(' ').slice(0, 2).map((n: string) => n[0]).join('')
    : user?.email?.[0]?.toUpperCase() ?? '?'

  return (
    <nav
      className="text-white z-50"
      style={{
        backgroundColor: '#0083FF',
      }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-14">

        {/* Brand */}
        <Link href="/" className="flex items-center gap-2 focus:outline-none">
          <span className="text-lg text-white tracking-tight font-semibold">Regional Science Media</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-6 text-[13px] font-medium text-white/85">

          <Link href="/about-us" className="hover:text-white transition-colors">
            About Us
          </Link>

          {/* Journals dropdown */}
          <div ref={journalsRef} className="relative">
            <button
              onClick={() => { setJournalsOpen(o => !o); setAuthorsOpen(false) }}
              className="flex items-center gap-1 hover:text-white transition-colors py-2"
            >
              Journals
              <ChevronDown className={`w-3.5 h-3.5 opacity-75 transition-transform ${journalsOpen ? 'rotate-180' : ''}`} />
            </button>
            {journalsOpen && (
              <div className="absolute top-full left-0 mt-1 w-72 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50">
                {journals.length === 0 ? (
                  <p className="px-4 py-3 text-xs text-gray-400">No journals found.</p>
                ) : journals.map(j => (
                  <Link key={j.id} href={`/journals/${j.slug}`}
                    onClick={() => setJournalsOpen(false)}
                    className="flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 transition-colors">
                    <div className="w-7 h-7 rounded-md flex items-center justify-center text-white text-[10px] font-bold shrink-0"
                      style={{ backgroundColor: j.cover_color }}>
                      {j.short_name.slice(0, 2)}
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-gray-900 leading-tight">{j.name}</div>
                      <div className="text-[11px] text-gray-400">{j.short_name}</div>
                    </div>
                  </Link>
                ))}
                <div className="border-t border-gray-100 mt-1 pt-1">
                  <Link href="/#journals" onClick={() => setJournalsOpen(false)}
                    className="block px-4 py-2 text-xs font-semibold text-[#0083FF] hover:bg-gray-50 transition-colors">
                    Browse all journals →
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* For Authors dropdown */}
          <div ref={authorsRef} className="relative">
            <button
              onClick={() => { setAuthorsOpen(o => !o); setJournalsOpen(false) }}
              className="flex items-center gap-1 hover:text-white transition-colors py-2"
            >
              For Authors
              <ChevronDown className={`w-3.5 h-3.5 opacity-75 transition-transform ${authorsOpen ? 'rotate-180' : ''}`} />
            </button>
            {authorsOpen && (
              <div className="absolute top-full left-0 mt-1 w-56 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50">
                {FOR_AUTHORS_LINKS.map(link => (
                  <Link key={link.href} href={link.href}
                    onClick={() => setAuthorsOpen(false)}
                    className="block px-4 py-2.5 text-xs text-gray-700 hover:bg-gray-50 hover:text-[#0083FF] font-medium transition-colors">
                    {link.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link href="/#journals" className="text-white font-semibold border-b border-emerald-400/70 pb-0.5">
            Browse
          </Link>
        </div>

        {/* Desktop actions */}
        <div className="hidden sm:flex items-center gap-3">
          {user ? (
            <>
              <Link href="/dashboard"
                className="flex items-center gap-1.5 text-[13px] font-medium text-white/90 hover:text-white transition-colors px-2 py-1.5">
                <LayoutDashboard className="w-4 h-4" /> Dashboard
              </Link>
              <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center text-white text-xs font-bold">
                {initials}
              </div>
              <button onClick={signOut}
                className="flex items-center gap-1.5 text-[13px] font-medium text-white/70 hover:text-white transition-colors px-2 py-1.5">
                <LogOut className="w-4 h-4" /> Sign out
              </button>
            </>
          ) : (
            <>
              <Link href="/auth/login"
                className="text-[13px] font-medium text-white/90 hover:text-white transition-colors px-2 py-1.5">
                Login
              </Link>
              <Link href="/auth/register"
                className="flex items-center gap-1.5 text-[13px] font-semibold text-white hover:text-white/80 transition-colors px-2 py-1.5">
                Get started <ArrowRight className="w-4 h-4" />
              </Link>
            </>
          )}
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden p-2 rounded-md text-white/90 hover:text-white hover:bg-white/10"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden max-w-6xl mx-auto px-4 pt-3 pb-4 border-t border-white/10 space-y-1 text-sm">
          <p className="text-[10px] font-semibold uppercase tracking-widest text-white/40 px-1 pb-1">Journals</p>
          {journals.map(j => (
            <Link key={j.id} href={`/journals/${j.slug}`}
              className="flex items-center gap-2 py-1.5 text-white/90 hover:text-white"
              onClick={() => setMobileOpen(false)}>
              <div className="w-5 h-5 rounded flex items-center justify-center text-white text-[9px] font-bold"
                style={{ backgroundColor: j.cover_color }}>
                {j.short_name.slice(0, 1)}
              </div>
              {j.name}
            </Link>
          ))}
          <div className="pt-2 border-t border-white/10">
            <p className="text-[10px] font-semibold uppercase tracking-widest text-white/40 px-1 pb-1">For Authors</p>
            {FOR_AUTHORS_LINKS.map(link => (
              <Link key={link.href} href={link.href}
                className="block py-1.5 text-white/90 hover:text-white"
                onClick={() => setMobileOpen(false)}>
                {link.label}
              </Link>
            ))}
          </div>
          <div className="pt-2 border-t border-white/10">
            <Link href="/about-us"
              className="block py-1.5 text-white/90 hover:text-white"
              onClick={() => setMobileOpen(false)}>
              About Us
            </Link>
          </div>
          <div className="pt-2 border-t border-white/10 flex items-center gap-3">
            {user ? (
              <>
                <Link href="/dashboard" className="text-white/90 text-xs font-medium px-3 py-2 border border-white/20 rounded-md" onClick={() => setMobileOpen(false)}>
                  Dashboard
                </Link>
                <button onClick={() => { signOut(); setMobileOpen(false) }}
                  className="text-white/90 text-xs font-medium px-3 py-2 border border-white/20 rounded-md">
                  Sign out
                </button>
              </>
            ) : (
              <>
                <Link href="/auth/login" className="text-white/90 text-xs font-medium px-3 py-2 border border-white/20 rounded-md" onClick={() => setMobileOpen(false)}>Login</Link>
                <Link href="/auth/register" className="bg-white text-[#0083FF] text-xs font-semibold px-4 py-2 rounded-md" onClick={() => setMobileOpen(false)}>Get started</Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}
