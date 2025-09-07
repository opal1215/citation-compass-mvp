'use client'
import React from 'react'

export default function JsonLd({ data }: { data: any }) {
  const json = JSON.stringify(data, null, 2)
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
}
