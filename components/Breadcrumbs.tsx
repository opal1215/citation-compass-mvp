'use client'
import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Breadcrumbs() {
  const pathname = usePathname()
  const segments = pathname.split('/').filter(Boolean)
  const crumbs = [{ name: 'Home', href: '/' }, ...segments.map((seg, i) => ({
    name: seg.replace(/-/g, ' '),
    href: '/' + segments.slice(0, i + 1).join('/')
  }))]
  return (
    <nav className="text-sm mb-4">
      {crumbs.map((c, i) => (
        <span key={c.href}>
          <Link className="link" href={c.href}>{c.name}</Link>
          {i < crumbs.length - 1 ? ' / ' : ''}
        </span>
      ))}
    </nav>
  )
}
