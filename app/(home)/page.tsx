import AnswerCard from '@/components/AnswerCard'
import FAQSection from '@/components/FAQSection'
import JsonLd from '@/components/JsonLd'
import { organizationLd, websiteLd, softwareAppLd } from '@/lib/jsonld'

export default function HomePage() {
  const appLd = softwareAppLd({
    name: 'Citation Compass',
    description: 'Ad-free citation tools and guides to format APA citations for YouTube and more.',
    url: 'https://www.citationcompass.com/apa/youtube'
  })
  return (
    <div className="space-y-6">
      <section className="card">
        <div className="badge">Ad-free citation tools & guides</div>
        <h1 className="text-3xl font-bold mt-2">Format citations faster. Fewer clicks. Always correct.</h1>
        <p className="mt-2 text-neutral-700">Clean, copyable answers and guides that search engines and LLMs love to quote.</p>
        <div className="mt-4 flex gap-3">
          <a className="btn" href="/apa/youtube">Try APA for YouTube</a>
          <a className="btn" href="/about">Learn more</a>
        </div>
      </section>

      <AnswerCard
        title="TL;DR"
        tldr="Citation Compass gives you a 2–3 sentence answer card you can copy, with structured data (JSON-LD) for richer results and LLM citations."
      />

      <section className="grid md:grid-cols-3 gap-4">
        <div className="card">
          <div className="text-lg font-semibold">Fast</div>
          <p className="text-neutral-700">Static-first pages load quickly and are easy to index.</p>
        </div>
        <div className="card">
          <div className="text-lg font-semibold">Structured</div>
          <p className="text-neutral-700">Built-in JSON-LD (HowTo, FAQPage, SoftwareApplication, Organization, WebSite).</p>
        </div>
        <div className="card">
          <div className="text-lg font-semibold">Expandable</div>
          <p className="text-neutral-700">Pillar-cluster architecture with breadcrumbs and related links.</p>
        </div>
      </section>

      <FAQSection items={[
        { q: 'Is the site ad-free?', a: 'Yes. We ship with an AdSlot placeholder only. You can enable ads after approval.' },
        { q: 'Is this SEO-friendly?', a: 'Yes. We include structured data, clean URLs, and static-first rendering.' }
      ]} />

      <JsonLd data={organizationLd} />
      <JsonLd data={websiteLd} />
      <JsonLd data={appLd} />
    </div>
  )
}
