import AnswerCard from '@/components/AnswerCard'
import FAQSection from '@/components/FAQSection'
import Breadcrumbs from '@/components/Breadcrumbs'
import JsonLd from '@/components/JsonLd'
import { howToLd } from '@/lib/jsonld'

export const metadata = {
  title: "APA YouTube (no author)"
}

export default function Page() {
  const howto = howToLd({
    name: "APA YouTube (no author)",
    steps: [
      "Start from the main APA YouTube pattern.",
      "Apply the specific variation described on this page.",
      "Copy the final citation."
    ]
  })
  return (
    <div>
      <Breadcrumbs />
      <h1 className="text-2xl font-bold mb-4">APA YouTube (no author)</h1>
      <AnswerCard title="Quick answer" tldr="If the author is unknown, use the channel name as the author and include it in square brackets if different from the author name." />
      <div className="card mt-4">
        <div className="font-medium">Back to generator</div>
        <a className="link" href="/apa/youtube">APA YouTube Citation</a>
      </div>
      <FAQSection items=[{"q": "How to handle unknown author?", "a": "Use the channel as author. Format: Channel Name. (Year, Month Day). Title [Video]. YouTube. URL"}] />
      <JsonLd data={howto} />
    </div>
  )
}
