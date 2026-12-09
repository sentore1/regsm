import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Admin — REGSM Publishing',
}

// Admin area gets its own layout — no public SiteNav/SiteFooter
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
