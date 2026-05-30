import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import AuthProvider from '@/components/AuthProvider'
import { Toaster } from 'sonner'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: 'AvtoServis',
    template: '%s | AvtoServis',
  },

  description:
    'Професійний ремонт та обслуговування автомобілів в Ужгороді.',

  keywords: [
    'автосервіс',
    'ремонт авто',
    'Ужгород',
    'діагностика авто',
    'заміна масла',
  ],

  authors: [{ name: 'AvtoServis' }],

  openGraph: {
    type: 'website',
    locale: 'uk_UA',
    url: '/',
    siteName: 'AvtoServis',
    title: 'AvtoServis',
    description:
      'Професійний ремонт та обслуговування автомобілів в Ужгороді.',
    images: [
      {
        url: '/og-image.svg',
        width: 1200,
        height: 630,
        alt: 'AvtoServis',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: 'AvtoServis',
    description:
      'Професійний ремонт та обслуговування автомобілів в Ужгороді.',
    images: ['/og-image.svg'],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="uk">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <AuthProvider>{children}</AuthProvider>
        <Toaster richColors position="top-right" />
      </body>
    </html>
  )
}