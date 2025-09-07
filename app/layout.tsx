import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.citationcompass.com'),
  title: { default: 'Citation Compass', template: '%s | Citation Compass' },
  description: 'Ad-free citation tools and guides. Faster, cleaner, correct.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Citation Compass',
    description: 'Ad-free citation tools and guides. Faster, cleaner, correct.',
    url: 'https://www.citationcompass.com',
    siteName: 'Citation Compass',
    locale: 'en_US',
    type: 'website'
  },
  robots: { index: true, follow: true }
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="border-b">
          <div className="container flex items-center justify-between py-4">
            <a className="font-semibold" href="/">Citation Compass</a>
            <nav className="flex gap-4 text-sm">
              <a className="link" href="/apa/youtube">APA YouTube</a>
              <a className="link" href="/about">About</a>
              <a className="link" href="/contact">Contact</a>
              <a className="link" href="/privacy">Privacy</a>
              <a className="link" href="/terms">Terms</a>
            </nav>
          </div>
        </header>
        <main className="container py-8">
          {children}
        </main>
        <footer className="border-t">
          <div className="container py-8 text-sm flex flex-col gap-2">
            <div className="flex gap-4">
              <a href="/about">About</a>
              <a href="/privacy">Privacy</a>
              <a href="/terms">Terms</a>
              <a href="/contact">Contact</a>
              <a href="/sitemap.xml">Sitemap</a>
              <a href="/ads.txt">ads.txt</a>
            </div>
            <div className="text-neutral-500">© {new Date().getFullYear()} Citation Compass</div>
          </div>
        </footer>
      </body>
    </html>
  )
}
