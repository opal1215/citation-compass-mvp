import AnswerCard from '@/components/AnswerCard'
import FAQSection from '@/components/FAQSection'
import Breadcrumbs from '@/components/Breadcrumbs'
import JsonLd from '@/components/JsonLd'
import { howToLd } from '@/lib/jsonld'

export const metadata = {
  title: "APA YouTube (no date)"
}

export default function Page() {
  const howto = howToLd({
    name: "APA YouTube (no date)",
    steps: [
      "Start from the main APA YouTube pattern.",
      "Apply the specific variation described on this page.",
      "Copy the final citation."
    ]
  })
  return (
    <div>
      <Breadcrumbs />
      <h1 className="text-2xl font-bold mb-4">APA YouTube (no date)</h1>
      <AnswerCard title="Quick answer" tldr="When the publication date is not available, use (n.d.) instead of the year/date." />
      <div className="card mt-4">
        <div className="font-medium">Back to generator</div>
        <a className="link" href="/apa/youtube">APA YouTube Citation</a>
      </div>
      <FAQSection items=[{"q": "What does n.d. mean?", "a": "No date. Use (n.d.) where the date would normally appear."}] />
      <JsonLd data={howto} />
    </div>
  )
}
