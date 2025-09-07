'use client'
import React, { useMemo, useState } from 'react'
import AnswerCard from '@/components/AnswerCard'
import FAQSection from '@/components/FAQSection'
import Breadcrumbs from '@/components/Breadcrumbs'
import JsonLd from '@/components/JsonLd'
import { howToLd, softwareAppLd } from '@/lib/jsonld'

function formatDate(dateStr: string) {
  if (!dateStr) return 'n.d.'
  const d = new Date(dateStr)
  if (isNaN(d.getTime())) return 'n.d.'
  const y = d.getUTCFullYear()
  const month = d.toLocaleString('en-US', { month: 'long', timeZone: 'UTC' })
  const day = d.getUTCDate()
  return `${y}, ${month} ${day}`
}

function formatAuthor(author: string, channel?: string) {
  if (author) return author
  if (channel) return channel
  return ''
}

export default function YouTubeAPA() {
  const [url, setUrl] = useState('')
  const [author, setAuthor] = useState('')
  const [date, setDate] = useState('')
  const [title, setTitle] = useState('')
  const [channel, setChannel] = useState('')

  const citation = useMemo(() => {
    const authorPart = formatAuthor(author, channel)
    const datePart = formatDate(date)
    const titlePart = title || '(Video title)'
    const channelPart = channel ? `[${channel}]` : '[YouTube Channel]'
    const safeUrl = url || 'https://youtube.com/...'
    // APA 7th basic pattern for YouTube video
    // Author, A. A. [Channel]. (Year, Month Day). Video title [Video]. YouTube. URL
    const head = authorPart ? `${authorPart}.` : ''
    return `${head} (${datePart}). ${titlePart} [Video]. ${channelPart}. YouTube. ${safeUrl}`.replace(/\s+/g,' ').trim()
  }, [url, author, date, title, channel])

  const tldr = 'Paste the fields and copy the APA 7 citation for a YouTube video in one click.'

  const howto = howToLd({
    name: 'Create an APA 7th citation for a YouTube video',
    steps: [
      'Enter the video title and URL.',
      'Provide the author or channel (if no author, use the channel as author).',
      'Add the publication date (or leave blank for n.d.).',
      'Click Copy to copy the formatted citation.'
    ]
  })
  const appLd = softwareAppLd({
    name: 'APA YouTube Citation Generator',
    description: 'Generate APA 7 citations for YouTube videos with copy-ready output.',
    url: 'https://www.citationcompass.com/apa/youtube'
  })

  return (
    <div>
      <Breadcrumbs />
      <h1 className="text-2xl font-bold mb-4">APA YouTube Citation</h1>

      <AnswerCard title="Quick answer" tldr={tldr} />

      <div className="card mt-4 space-y-3">
        <div className="grid md:grid-cols-2 gap-3">
          <label className="block">
            <span className="text-sm text-neutral-700">Video URL</span>
            <input className="w-full mt-1 border rounded-xl px-3 py-2" value={url} onChange={e => setUrl(e.target.value)} placeholder="https://www.youtube.com/watch?v=..." />
          </label>
          <label className="block">
            <span className="text-sm text-neutral-700">Title</span>
            <input className="w-full mt-1 border rounded-xl px-3 py-2" value={title} onChange={e => setTitle(e.target.value)} placeholder="Video title" />
          </label>
          <label className="block">
            <span className="text-sm text-neutral-700">Author</span>
            <input className="w-full mt-1 border rounded-xl px-3 py-2" value={author} onChange={e => setAuthor(e.target.value)} placeholder="Author (if known)" />
          </label>
          <label className="block">
            <span className="text-sm text-neutral-700">Channel</span>
            <input className="w-full mt-1 border rounded-xl px-3 py-2" value={channel} onChange={e => setChannel(e.target.value)} placeholder="Channel name" />
          </label>
          <label className="block md:col-span-2">
            <span className="text-sm text-neutral-700">Publication date</span>
            <input type="date" className="w-full mt-1 border rounded-xl px-3 py-2" value={date} onChange={e => setDate(e.target.value)} />
          </label>
        </div>
      </div>

      <div className="card mt-4">
        <div className="text-sm text-neutral-700 mb-2">Citation (APA 7th):</div>
        <pre className="whitespace-pre-wrap break-words text-sm bg-neutral-50 p-3 rounded-xl border">{citation}</pre>
        <button className="btn mt-3" onClick={() => navigator.clipboard.writeText(citation)}>Copy citation</button>
      </div>

      <div className="card mt-4">
        <div className="font-medium mb-1">Related</div>
        <div className="flex flex-wrap gap-2">
          <a className="badge" href="/apa/youtube-no-author">No author</a>
          <a className="badge" href="/apa/youtube-no-date">No date</a>
          <a className="badge" href="/apa/youtube-channel">Channel as author</a>
        </div>
      </div>

      <FAQSection items={[
        { q: 'No author?', a: 'Use the channel as the author. The channel name appears in square brackets after the author when applicable.' },
        { q: 'No date (n.d.)?', a: 'If the date is missing, use (n.d.).' },
        { q: 'What about capitalization?', a: 'Sentence case for the video title; proper nouns stay capitalized.' }
      ]} />

      <JsonLd data={howto} />
      <JsonLd data={appLd} />
    </div>
  )
}
