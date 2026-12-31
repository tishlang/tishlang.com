import type { Metadata, Viewport } from 'next'
import { JetBrains_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import './theme-override.css'

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
})

export const metadata: Metadata = {
  metadataBase: new URL('https://tishlang.com'),
  openGraph: {
    type: 'website',
    siteName: 'Tish',
    images: [{ url: '/og.jpg', width: 1200, height: 630, alt: 'Tish, the native language for awesomeness' }],
  },
  twitter: { card: 'summary_large_image', images: ['/og.jpg'] },
  title: 'Tish - Native Performance, Familiar Syntax',
  description:
    'A JavaScript/TypeScript-like language: interpreter, native (Rust or Cranelift), WebAssembly, or JS. Feature-gated HTTP, filesystem, and process APIs; optional Polars via tish:polars when embedded.',
}

export const viewport: Viewport = {
  themeColor: '#0f1117',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`dark ${jetbrainsMono.variable}`}>
      <body className="font-mono antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
