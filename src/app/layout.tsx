import { SpeedInsights } from '@vercel/speed-insights/next'
import type { Metadata } from 'next'
import { Analytics } from '@vercel/analytics/next'
import { Providers } from './providers'
import { Layout } from '@/components/Layout'
import '@fontsource-variable/manrope'
import '@/styles/tailwind.css'
import '@/styles/portfolio.css'

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || 'https://ebrahim.pro',
  ),
  manifest: '/site.webmanifest',
  title: {
    template: '%s — Ebrahim Alkhamesi',
    default: 'Ebrahim Alkhamesi — Software engineer and founder',
  },
  description:
    'Software engineer and founder in Sana’a, Yemen. Building Mosaed, an offline-first ledger for people who sell on credit. Explore my work across mobile, web and AI.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Providers>
          <Layout>{children}</Layout>
        </Providers>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
