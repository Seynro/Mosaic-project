import type { Metadata } from 'next'
import { Playfair_Display, DM_Sans, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
  style: ['normal', 'italic'],
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
  weight: ['400', '500'],
})

export const metadata: Metadata = {
  title: 'Mosaic — Tokenized Real Estate for the Caucasus & Türkiye',
  description:
    'Own a piece of Baku, Tbilisi, and Istanbul — fractional title held in regulated SPVs, settled on-chain, distributed monthly in USDC. Starting at $50.',
  keywords: ['tokenized real estate', 'Baku', 'Tbilisi', 'Istanbul', 'VARA', 'USDC yield', 'blockchain'],
  openGraph: {
    title: 'Mosaic — Tokenized Real Estate',
    description: 'Own a piece of Baku, Tbilisi, and Istanbul — starting at $50.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <body>{children}</body>
    </html>
  )
}
