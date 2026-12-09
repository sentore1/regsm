import type { Metadata } from 'next'
import { Inter, Alice } from 'next/font/google'
import './globals.css'
import SiteNav from '@/components/layout/SiteNav'
import SiteFooter from '@/components/layout/SiteFooter'

const inter = Inter({ subsets: ['latin'] })
const alice = Alice({ subsets: ['latin'], weight: '400', variable: '--font-alice' })

export const metadata: Metadata = {
  title: 'REGSM Publishing — Multi-Journal Academic Platform',
  description: 'Regional Science & Management Publishing — peer-reviewed journals across disciplines.',
  icons: {
    icon: '/favicon.png',
    shortcut: '/favicon.png',
    apple: '/favicon.png',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} ${alice.variable} antialiased bg-white text-gray-900 flex flex-col min-h-screen`}>
        <SiteNav />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  )
}
