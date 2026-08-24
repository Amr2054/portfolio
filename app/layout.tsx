import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import './globals.css'

const inter = Inter({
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
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0d0d0f',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`bg-background ${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.VERCEL_ENV && <Analytics />}
      </body>
    </html>
  )
}
