'use client'
import { useEffect, useState } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import {
  LayoutDashboard, BookOpen, FileText, Users, LogOut,
  ChevronRight, Menu, X, Settings, Inbox,
} from 'lucide-react'

const NAV = [
  { label: 'Overview',     href: '/admin',                icon: LayoutDashboard },
  { label: 'Journals',     href: '/admin/journals',       icon: BookOpen },
  { label: 'Articles',     href: '/admin/articles',       icon: FileText },
  { label: 'Submissions',  href: '/admin/submissions',    icon: Inbox },
  { label: 'Users',        href: '/admin/users',          icon: Users },
]

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const router   = useRouter()
  const pathname = usePathname()
  const [user, setUser]       = useState<any>(null)
  const [profile, setProfile] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [sideOpen, setSideOpen] = useState(false)

  useEffect(() => {
    async function check() {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) { router.replace('/auth/login'); return }

      const { data: prof } = await supabase
        .from('profiles').select('*').eq('id', user.id).single()

      if (!prof || !['admin', 'editor'].includes(prof.role)) {
        router.replace('/dashboard')
        return
      }
      setUser(user)
      setProfile(prof)
      setLoading(false)
    }
    check()
  }, [router])

  async function signOut() {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push('/')
  }

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="w-8 h-8 border-2 border-[#0083FF] border-t-transparent rounded-full animate-spin" />
    </div>
  )

  const initials = profile?.full_name
    ? profile.full_name.split(' ').slice(0, 2).map((n: string) => n[0]).join('')
    : user?.email?.[0]?.toUpperCase() ?? 'A'

  return (
    <div className="min-h-screen flex bg-gray-100">
      {/* ── Sidebar ── */}
      {/* Mobile overlay */}
      {sideOpen && (
        <div className="fixed inset-0 bg-black/40 z-20 lg:hidden" onClick={() => setSideOpen(false)} />
      )}

      <aside className={`
        fixed inset-y-0 left-0 z-30 w-60 bg-[#0f2744] flex flex-col
        transform transition-transform duration-200
        ${sideOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0 lg:static lg:z-auto
      `}>
        {/* Brand */}
        <div className="h-14 flex items-center justify-between px-5 border-b border-white/10 shrink-0">
          <Link href="/" className="font-[family-name:var(--font-alice)] text-2xl text-white tracking-tight">
            REGSM
          </Link>
          <span className="text-[10px] font-semibold uppercase tracking-widest text-white/40">Admin</span>
        </div>

        {/* Nav */}
        <nav className="flex-1 py-4 overflow-y-auto">
          {NAV.map(({ label, href, icon: Icon }) => {
            const active = pathname === href || (href !== '/admin' && pathname.startsWith(href))
            return (
              <Link key={href} href={href}
                onClick={() => setSideOpen(false)}
                className={`flex items-center gap-3 px-5 py-2.5 text-sm font-medium transition-colors
                  ${active
                    ? 'bg-white/10 text-white'
                    : 'text-white/60 hover:text-white hover:bg-white/5'
                  }`}>
                <Icon className="w-4 h-4 shrink-0" />
                {label}
                {active && <ChevronRight className="w-3.5 h-3.5 ml-auto opacity-60" />}
              </Link>
            )
          })}
        </nav>

        {/* User card */}
        <div className="border-t border-white/10 p-4 shrink-0">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center text-white text-xs font-bold shrink-0">
              {initials}
            </div>
            <div className="min-w-0">
              <div className="text-xs font-semibold text-white truncate">{profile?.full_name ?? user?.email}</div>
              <div className="text-[10px] text-white/40 capitalize">{profile?.role}</div>
            </div>
          </div>
          <button onClick={signOut}
            className="flex items-center gap-2 text-xs text-white/50 hover:text-white transition-colors w-full">
            <LogOut className="w-3.5 h-3.5" /> Sign out
          </button>
        </div>
      </aside>

      {/* ── Main area ── */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="h-14 bg-white border-b border-gray-200 flex items-center px-4 sm:px-6 gap-3 shrink-0 sticky top-0 z-10">
          <button className="lg:hidden p-1.5 rounded-md text-gray-500 hover:bg-gray-100"
            onClick={() => setSideOpen(true)}>
            <Menu className="w-5 h-5" />
          </button>
          {/* Breadcrumb */}
          <div className="flex items-center gap-1.5 text-sm text-gray-500 min-w-0">
            <span className="text-gray-400 text-xs font-medium uppercase tracking-wider">Admin</span>
            {pathname !== '/admin' && (
              <>
                <ChevronRight className="w-3.5 h-3.5 text-gray-300 shrink-0" />
                <span className="text-gray-900 font-medium capitalize truncate">
                  {pathname.split('/').filter(Boolean).slice(1).join(' / ')}
                </span>
              </>
            )}
          </div>
          <div className="ml-auto flex items-center gap-2">
            <Link href="/" className="text-xs text-gray-400 hover:text-gray-700 transition-colors">
              ← Public site
            </Link>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  )
}
