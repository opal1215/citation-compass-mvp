import { NextRequest, NextResponse } from 'next/server'

function extractId(raw?: string | null) {
  if (!raw) return null
  try {
    const u = new URL(raw)
    if (u.hostname === 'youtu.be') return u.pathname.slice(1)
    const v = u.searchParams.get('v')
    if (v) return v
    const m = u.pathname.match(/\/shorts\/([\w-]{5,})/)
    if (m) return m[1]
  } catch {}
  return null
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const url = searchParams.get('url')
  if (!url) return NextResponse.json({ error: 'missing url' }, { status: 400 })
  const id = extractId(url)
  if (!id) return NextResponse.json({ error: 'invalid youtube url' }, { status: 400 })

  const key = process.env.YT_API_KEY
  if (key) {
    const api = `https://www.googleapis.com/youtube/v3/videos?part=snippet&id=${id}&key=${key}`
    const r = await fetch(api, { cache: 'no-store' })
    const j = await r.json()
    const item = j?.items?.[0]?.snippet
    if (item) {
      return NextResponse.json({
        title: item.title,
        channel: item.channelTitle,
        publishedAt: item.publishedAt
      })
    }
  }
  try {
    const r = await fetch(`https://www.youtube.com/oembed?url=${encodeURIComponent(url)}&format=json`,
      { headers: { 'user-agent': 'Mozilla/5.0' }, cache: 'no-store' })
    if (r.ok) {
      const j = await r.json()
      return NextResponse.json({ title: j.title, channel: j.author_name, publishedAt: null })
    }
  } catch {}
  return NextResponse.json({ error: 'lookup failed' }, { status: 502 })
}
