import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Space_Grotesk } from 'next/font/google'
import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

const siteTitle = 'Jarkó Richárd — Történelem, tárlatvezetés és webfejlesztés'
const siteDescription =
  'Jarkó Richárd győri történelemkedvelő, a Rómer Flóris Múzeum egykori tárlatvezetője és webfejlesztő. Tapasztalatok: Laravel, PHP, MySQL, Redis és Next.js.'

export const metadata: Metadata = {
  title: siteTitle,
  description: siteDescription,
  keywords: [
    'Jarkó Richárd',
    'történelem',
    'tárlatvezető',
    'Rómer Flóris Múzeum',
    'Győr',
    'webfejlesztés',
    'Laravel',
    'PHP',
    'MySQL',
    'Redis',
    'Next.js',
  ],
  authors: [{ name: 'Jarkó Richárd' }],
  openGraph: {
    type: 'website',
    locale: 'hu_HU',
    title: siteTitle,
    description: siteDescription,
  },
  twitter: {
    card: 'summary',
    title: siteTitle,
    description: siteDescription,
  },
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f1e7d6',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="hu" className={`${cormorant.variable} ${spaceGrotesk.variable} bg-background`}>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
