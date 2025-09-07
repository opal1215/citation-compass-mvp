import AnswerCard from '@/components/AnswerCard'
import FAQSection from '@/components/FAQSection'
import Breadcrumbs from '@/components/Breadcrumbs'

export const metadata = {
  title: 'APA YouTube (no author)',
  description: 'Cite a YouTube video when no author name is available.'
}

export default function Page() {
  const faqs = [
    { q: 'How to handle unknown author?', a: 'Start with the video title. If the channel is known, include it in square brackets after the title. Add date (or n.d.) and the URL.' },
    { q: 'Should I include the channel?', a: 'Yes, if it helps identify the source, include the channel in square brackets after the title.' }
  ]
  return (
    <div>
      <Breadcrumbs />
      <h1 className="text-2xl font-bold mb-4">APA YouTube (no author)</h1>
      <AnswerCard
        title="Quick answer"
        tldr="When no author is credited, begin with the video title. If helpful, add the channel in square brackets, then the date (or n.d.), [Video], YouTube and the URL."
      />
      <div className="card mt-4">
        <div className="font-medium">Back to generator</div>
        <a className="link" href="/apa/youtube">APA YouTube Citation</a>
      </div>
      <FAQSection items={faqs} />
    </div>
  )
}
