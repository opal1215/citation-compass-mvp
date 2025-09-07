'use client'
type Props = { title: string; tldr: string }
export default function AnswerCard({ title, tldr }: Props) {
  const copy = async () => { try { await navigator.clipboard.writeText(tldr) } catch {} }
  return (
    <div className="card">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold mb-2">{title}</h2>
          <p className="faq-answer">{tldr}</p>
        </div>
        <button className="btn btn--accent" onClick={copy}>Copy</button>
      </div>
    </div>
  )
}
