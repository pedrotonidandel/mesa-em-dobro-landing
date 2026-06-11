import type { Metadata } from 'next'
import { Fraunces, Inter } from 'next/font/google'
import './globals.css'

const fraunces = Fraunces({
  variable: '--font-fraunces',
  subsets: ['latin'],
  display: 'swap',
  axes: ['opsz'],
})

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '600', '700'],
})

export const metadata: Metadata = {
  title: 'Mesa em Dobro — Compre 1, ganhe 1 nos melhores restaurantes',
  description:
    'Clube gastronômico de descoberta. Assine e ganhe o segundo prato por nossa conta em restaurantes selecionados da sua cidade.',
  icons: {
    icon: [
      { url: '/logo.png', type: 'image/png' },
    ],
    apple: '/logo.png',
  },
  openGraph: {
    title: 'Mesa em Dobro — Clube Gastronômico',
    description: 'Compre 1, ganhe 1 nos melhores restaurantes selecionados da sua cidade.',
    type: 'website',
    images: [{ url: '/logo.png', width: 1024, height: 1024, alt: 'Mesa em Dobro' }],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${fraunces.variable} ${inter.variable}`}
    >
      <head>
        <meta name="theme-color" content="#1c0a0c" />
      </head>
      <body>{children}</body>
    </html>
  )
}
