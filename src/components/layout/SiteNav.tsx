'use client'
import Link from 'next/link'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'

export default function SiteNav() {
  const [open, setOpen] = useState(false)

  return (
    <nav
      className="text-white sticky top-0 z-50"
      style={{
        backgroundColor: '#025134',
        backgroundImage: 'linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)',
        backgroundSize: '64px 64px',
      }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-14">

        {/* Brand */}
        <Link href="/" className="flex items-center gap-2 group focus:outline-none">
          <span className="text-4xl text-white tracking-tight font-[family-name:var(--font-alice)]">REGSM</span>
          <span className="hidden sm:inline text-white/50 font-normal text-sm">Publishing</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-7 text-[13px] font-medium text-white/85">
          <div className="relative group">
            <button className="flex items-center gap-1 hover:text-white transition-colors py-2">
              <span>Journals</span>
              <svg className="w-3.5 h-3.5 opacity-75 group-hover:rotate-180 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>
          <div className="relative group">
            <button className="flex items-center gap-1 hover:text-white transition-colors py-2">
              <span>For Authors</span>
              <svg className="w-3.5 h-3.5 opacity-75 group-hover:rotate-180 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>
          <Link href="/#journals" className="text-white font-semibold border-b border-emerald-400/70 pb-0.5">
            Browse
          </Link>
          <Link href="/dashboard" className="hover:text-white transition-colors">
            Dashboard
          </Link>
        </div>

        {/* Desktop actions */}
        <div className="hidden sm:flex items-center gap-4">
          <Link
            href="/auth/login"
            className="text-[13px] font-medium text-white/90 hover:text-white transition-colors px-2 py-1.5"
          >
            Sign in
          </Link>
          <Link
            href="/auth/register"
            className="bg-white text-[#025134] hover:bg-emerald-50 text-[13px] font-semibold px-4 py-2 rounded-md shadow-sm transition-all"
          >
            Get started
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden p-2 rounded-md text-white/90 hover:text-white hover:bg-white/10"
          onClick={() => setOpen(!open)}
          aria-label="Toggle Menu"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden max-w-6xl mx-auto px-4 pt-3 pb-4 border-t border-white/10 space-y-2 text-sm">
          <Link href="/#journals" className="block py-1.5 text-white/90 hover:text-white" onClick={() => setOpen(false)}>Journals</Link>
          <Link href="/dashboard" className="block py-1.5 text-white/90 hover:text-white" onClick={() => setOpen(false)}>Dashboard</Link>
          <Link href="/#journals" className="block py-1.5 text-emerald-300 font-medium" onClick={() => setOpen(false)}>Browse</Link>
          <div className="pt-2 flex items-center gap-3">
            <Link href="/auth/login" className="text-white/90 text-xs font-medium px-3 py-2 border border-white/20 rounded-md" onClick={() => setOpen(false)}>Sign in</Link>
            <Link href="/auth/register" className="bg-white text-[#025134] text-xs font-semibold px-4 py-2 rounded-md" onClick={() => setOpen(false)}>Get started</Link>
          </div>
        </div>
      )}
    </nav>
  )
}
