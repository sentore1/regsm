import type { Metadata } from 'next'
import localFont from 'next/font/local'
import './globals.css'

const inter = localFont({
  src: '../../public/fonts/inter-var.woff2',
  display: 'swap',
})

const alice = localFont({
  src: '../../public/fonts/alice-400.woff2',
  display: 'swap',
  variable: '--font-alice',
})

export const metadata: Metadata = {
  title: 'Regional Science Media — Multi-Journal Academic Platform',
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
        {children}
      </body>
    </html>
  )
}
