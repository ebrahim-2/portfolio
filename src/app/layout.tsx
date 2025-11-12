import { type Metadata } from 'next'

import { Providers } from '@/app/providers'
import { Layout } from '@/components/Layout'
import { Analytics } from '@vercel/analytics/next'

import '@/styles/tailwind.css'

export const metadata: Metadata = {
  title: {
    template: '%s - Ebrahim Alkhamesi',
    default:
      'Ebrahim Alkhamesi - Self-taught developer, founding startup engineer',
  },
  description:
    "I'm Ebrahim, a self-taught software developer from Sana'a, Yemen. As a founding developer in a startup, I have worked on diverse projects across mobile, backend, and frontend, taking on leadership roles and collaborating to deliver impactful solutions.",
  alternates: {
    types: {
      'application/rss+xml': `${process.env.NEXT_PUBLIC_SITE_URL}/feed.xml`,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <body className="flex h-full bg-zinc-50 dark:bg-black">
        <Providers>
          <div className="flex w-full">
            <Layout>{children}</Layout>
          </div>
        </Providers>
      </body>
    </html>
  )
}
