'use client'
import React from 'react'

type Props = {
  title: string
  tldr: string
  sources?: { name: string, url: string }[]
}

export default function AnswerCard({ title, tldr, sources }: Props) {
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(tldr + (typeof window !== 'undefined' ? '\n' + window.location.href : ''))
      alert('Copied!')
    } catch (e) {
      console.error(e)
    }
  }
  return (
    <div className="card">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold mb-2">{title}</h2>
          <p className="text-neutral-700">{tldr}</p>
        </div>
        <button className="btn" onClick={copy}>Copy</button>
      </div>
      {sources && sources.length > 0 && (
        <div className="mt-3 text-sm">
          <div className="font-medium mb-1">Sources</div>
          <ul className="list-disc ml-5 space-y-1">
            {sources.map((s) => (
              <li key={s.url}><a className="link" href={s.url}>{s.name}</a></li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
