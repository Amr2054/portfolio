import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { DM_Sans, Space_Grotesk } from 'next/font/google'
import { asset } from '@/lib/asset'
import './globals.css'

const bodyFont = DM_Sans({
  subsets: ['latin'],
  variable: '--font-body',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-heading-family',
})

export const metadata: Metadata = {
  title: 'Amr Ahmed — AI Engineer',
  description:
    'AI Engineer building research-grade deep learning models and production-grade RAG pipelines — computer vision, LLM/agentic systems, and medical imaging.',
  icons: {
    icon: { url: asset('/Amr.jpg'), type: 'image/jpeg', sizes: '2000x2000' },
    apple: { url: asset('/Amr.jpg'), sizes: '2000x2000' },
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#070b12',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`bg-background ${bodyFont.variable} ${spaceGrotesk.variable}`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.VERCEL_ENV && <Analytics />}
      </body>
    </html>
  )
}
