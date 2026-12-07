import { type Metadata, type Viewport } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'

import { Providers } from '@/app/providers'
import { Layout } from '@/components/layout/Layout'
import { Analytics } from "@/components/analytics/analytics";
import { name, headline, introduction } from '@/config/infoConfig'
import '@/styles/tailwind.css'

const fontSans = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

const fontDisplay = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://jihenportfolio.netlify.app'),
  title: {
    template: `%s - ${name}`,
    default:
      `${name} - ${headline}`,
  },
  description:
    `${introduction}`,
  manifest: '/site.webmanifest',
  icons: {
    icon: [
      { url: '/favicon-32x32.jpg', sizes: '32x32', type: 'image/jpeg' },
      { url: '/favicon-16x16.jpg', sizes: '16x16', type: 'image/jpeg' },
    ],
    apple: '/apple-touch-icon.jpg',
  },
  openGraph: {
    title: `${name} - ${headline}`,
    description: introduction,
    type: 'website',
  },
  alternates: {
    types: {
      'application/rss+xml': `${process.env.NEXT_PUBLIC_SITE_URL}/feed`,
    },
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f7f8fb' },
    { media: '(prefers-color-scheme: dark)', color: '#0b0e16' },
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`h-full antialiased ${fontSans.variable} ${fontDisplay.variable}`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full font-sans">
        <Providers>
          <div className="flex w-full">
            <Layout>{children}</Layout>
          </div>
          <Analytics />
        </Providers>
      </body>
    </html>
  )
}
