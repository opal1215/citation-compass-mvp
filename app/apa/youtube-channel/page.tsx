import AnswerCard from '@/components/AnswerCard'
import FAQSection from '@/components/FAQSection'
import Breadcrumbs from '@/components/Breadcrumbs'

export const metadata = {
  title: 'APA YouTube (channel as author)',
  description: 'Cite a YouTube channel as a whole in APA style.'
}

export default function Page() {
  const faqs = [
    { q: 'When to cite a channel?', a: 'When discussing the channel as a whole rather than a specific video.' },
    { q: 'Channel equals real name?', a: 'Use the name exactly as it appears on YouTube. For organizations, use the full organization name.' }
  ]
  return (
    <div>
      <Breadcrumbs />
      <h1 className="text-2xl font-bold mb-4">APA YouTube (channel as author)</h1>
      <AnswerCard
        title="Quick answer"
        tldr="List the channel as author and use (n.d.) because channels are continuously updated. Add “In YouTube channel,” YouTube, and the channel URL."
      />
      <div className="card mt-4">
        <div className="font-medium">Back to generator</div>
        <a className="link" href="/apa/youtube">APA YouTube Citation</a>
      </div>
      <FAQSection items={faqs} />
    </div>
  )
}
