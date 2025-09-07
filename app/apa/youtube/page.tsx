'use client'
import React, { useMemo, useState } from 'react'
import AnswerCard from '@/components/AnswerCard'
import FAQSection from '@/components/FAQSection'
import Breadcrumbs from '@/components/Breadcrumbs'
import JsonLd from '@/components/JsonLd'
import { howToLd, softwareAppLd } from '@/lib/jsonld'

function fmtDate(dateStr: string) {
  if (!dateStr) return 'n.d.'
  const d = new Date(dateStr); if (isNaN(d.getTime())) return 'n.d.'
  const y = d.getUTCFullYear()
  const m = d.toLocaleString('en-US', { month: 'long', timeZone: 'UTC' })
  const day = d.getUTCDate()
  return `${y}, ${m} ${day}`
}

export default function YouTubeAPA() {
  const [url, setUrl] = useState('')
  const [author, setAuthor] = useState('')
  const [date, setDate] = useState('')
  const [title, setTitle] = useState('')
  const [channel, setChannel] = useState('')

  const citation = useMemo(() => {
    const a = author || channel || ''
    const d = fmtDate(date)
    const t = title || '(Video title)'
    const ch = channel ? `[${channel}] ` : ''
    const safeUrl = url || 'https://youtube.com/...'
    const head = a ? `${a}. ` : ''
    return `${head}(${d}). ${t} [Video]. ${ch}YouTube. ${safeUrl}`.replace(/\s+/g, ' ').trim()
  }, [url, author, date, title, channel])

  async function autofill() {
    if (!url) return
    try {
      const r = await fetch(`/api/youtube?url=${encodeURIComponent(url)}`)
      const j = await r.json()
      if (j.title) setTitle(j.title)
      if (j.channel) setChannel(j.channel)
      if (j.publishedAt) setDate(j.publishedAt.slice(0, 10))
    } catch {}
  }

  const howto = howToLd('Create an APA 7th citation for a YouTube video', [
    'Enter the video title and URL.',
    'Provide the author or channel (if no author, use the channel).',
    'Add the publication date (or leave blank for n.d.).',
    'Copy the formatted citation.'
  ])
  const app = softwareAppLd('APA YouTube Citation Generator', 'Generate APA 7 citations for YouTube videos.', 'https://www.citationcompass.com/apa/youtube')

  return (
    <div>
      <Breadcrumbs />
      <h1 className="text-2xl font-bold mb-4">APA YouTube Citation</h1>
      <AnswerCard title="Quick answer" tldr="Paste details and copy a correct APA 7 citation for a YouTube video." />
      <div className="card mt-4 space-y-3">
        <div className="grid md:grid-cols-2 gap-3">
          <label className="block">
            <span className="text-sm">Video URL</span>
            <input className="w-full mt-1 border rounded-xl px-3 py-2" value={url} onChange={e => setUrl(e.target.value)} placeholder="https://www.youtube.com/watch?v=..." />
          </label>
          <div className="flex items-end">
            <button type="button" onClick={autofill} className="btn btn--secondary w-full">Auto-fill from URL</button>
          </div>
          <label className="block">
            <span className="text-sm">Title</span>
            <input className="w-full mt-1 border rounded-xl px-3 py-2" value={title} onChange={e => setTitle(e.target.value)} placeholder="Video title" />
          </label>
          <label className="block">
            <span className="text-sm">Author</span>
            <input className="w-full mt-1 border rounded-xl px-3 py-2" value={author} onChange={e => setAuthor(e.target.value)} placeholder="Surname, A." />
          </label>
          <label className="block">
            <span className="text-sm">Channel</span>
            <input className="w-full mt-1 border rounded-xl px-3 py-2" value={channel} onChange={e => setChannel(e.target.value)} placeholder="Channel Name" />
          </label>
          <label className="block md:col-span-2">
            <span className="text-sm">Publication date</span>
            <input type="date" className="w-full mt-1 border rounded-xl px-3 py-2" value={date} onChange={e => setDate(e.target.value)} />
          </label>
        </div>
      </div>
      <div className="card mt-4">
        <div className="text-sm mb-2">Citation (APA 7th):</div>
        <pre className="whitespace-pre-wrap break-words text-sm bg-neutral-50 p-3 rounded-xl border">{citation}</pre>
        <button className="btn btn--accent mt-3" onClick={() => navigator.clipboard.writeText(citation)}>Copy citation</button>
      </div>
      <div className="card mt-4">
        <div className="font-medium mb-1">Related</div>
        <div className="flex flex-wrap gap-2">
          <a className="link" href="/apa/youtube-no-author">No author</a>
          <a className="link" href="/apa/youtube-no-date">No date</a>
          <a className="link" href="/apa/youtube-channel">Channel as author</a>
        </div>
      </div>
      <FAQSection items={[
        { q: 'No author?', a: 'Use the channel as the author; include it in brackets if different.' },
        { q: 'No date (n.d.)?', a: 'If the date is missing, use (n.d.).' }
      ]} />
      <JsonLd data={howto} />
      <JsonLd data={app} />
    </div>
  )
}
