import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.citationcompass.com'),
  title: { default: 'Citation Compass', template: '%s | Citation Compass' },
  description: 'Ad-free citation tools and guides. Faster, cleaner, correct.',
  alternates: { canonical: '/' }
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="border-b bg-[var(--card-bg)]">
          <div className="container py-4 flex items-center justify-between">
            <a className="font-semibold" href="/">Citation Compass</a>
            <nav className="flex gap-4 text-sm">
              <a href="/apa/youtube">APA YouTube</a>
              <a href="/about">About</a>
              <a href="/contact">Contact</a>
              <a href="/privacy">Privacy</a>
              <a href="/terms">Terms</a>
            </nav>
          </div>
        </header>
        <main className="container py-8">{children}</main>
        <footer className="border-t bg-[var(--card-bg)]">
          <div className="container py-8 text-sm flex flex-wrap gap-4">
            <a href="/about">About</a>
            <a href="/privacy">Privacy</a>
            <a href="/terms">Terms</a>
            <a href="/contact">Contact</a>
            <a href="/sitemap.xml">Sitemap</a>
            <a href="/ads.txt">ads.txt</a>
          </div>
        </footer>
      </body>
    </html>
  )
}
