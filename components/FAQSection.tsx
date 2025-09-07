'use client'
import React from 'react'
import JsonLd from './JsonLd'

export default function FAQSection({ items }: { items: { q: string, a: string }[] }) {
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'mainEntity': items.map(it => ({
      '@type': 'Question',
      'name': it.q,
      'acceptedAnswer': { '@type': 'Answer', 'text': it.a }
    }))
  }
  return (
    <section className="card mt-8">
      <h3 className="text-lg font-semibold mb-4">FAQ</h3>
      <div className="space-y-4">
        {items.map((it, idx) => (
          <div key={idx}>
            <div className="font-medium">{it.q}</div>
            <p className="text-neutral-700">{it.a}</p>
          </div>
        ))}
      </div>
      <JsonLd data={faqLd} />
    </section>
  )
}
