import AnswerCard from '@/components/AnswerCard'
import FAQSection from '@/components/FAQSection'
import Breadcrumbs from '@/components/Breadcrumbs'

export const metadata = {
  title: 'APA YouTube (no date)',
  description: 'Cite a YouTube video when the publication date is unknown.'
}

export default function Page() {
  const faqs = [
    { q: 'How to cite with unknown date?', a: 'Use (n.d.) in place of the date. List author or channel, title [Video], YouTube and the URL.' },
    { q: 'Only know the year?', a: 'Provide as much of the date as you know. If nothing is known, use (n.d.).' }
  ]
  return (
    <div>
      <Breadcrumbs />
      <h1 className="text-2xl font-bold mb-4">APA YouTube (no date)</h1>
      <AnswerCard
        title="Quick answer"
        tldr="If the date is missing, use (n.d.). Then include the author or channel, the title followed by [Video], YouTube, and the URL."
      />
      <div className="card mt-4">
        <div className="font-medium">Back to generator</div>
        <a className="link" href="/apa/youtube">APA YouTube Citation</a>
      </div>
      <FAQSection items={faqs} />
    </div>
  )
}
