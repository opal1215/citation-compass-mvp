import AnswerCard from '@/components/AnswerCard'
import FAQSection from '@/components/FAQSection'
import Breadcrumbs from '@/components/Breadcrumbs'
import JsonLd from '@/components/JsonLd'
import { howToLd } from '@/lib/jsonld'

export const metadata = {
  title: "APA YouTube (channel as author)"
}

export default function Page() {
  const howto = howToLd({
    name: "APA YouTube (channel as author)",
    steps: [
      "Start from the main APA YouTube pattern.",
      "Apply the specific variation described on this page.",
      "Copy the final citation."
    ]
  })
  return (
    <div>
      <Breadcrumbs />
      <h1 className="text-2xl font-bold mb-4">APA YouTube (channel as author)</h1>
      <AnswerCard title="Quick answer" tldr="If the channel is the author, list the channel as author and optionally repeat it in brackets before [Video]." />
      <div className="card mt-4">
        <div className="font-medium">Back to generator</div>
        <a className="link" href="/apa/youtube">APA YouTube Citation</a>
      </div>
      <FAQSection items=[{"q": "Do I repeat the channel in brackets?", "a": "If the author and channel are the same, brackets are optional depending on style preference."}] />
      <JsonLd data={howto} />
    </div>
  )
}
