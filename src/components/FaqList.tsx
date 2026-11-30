import type { Faq } from '@/payload-types'
import { JsonLd } from '@/lib/jsonld'

/** SSS listesi. `schema` sadece sorunun asıl sayfasında true olmalı. */
export function FaqList({ faqs, schema = true }: { faqs: (Faq | number | string)[] | null | undefined; schema?: boolean }) {
  const list = (faqs || []).filter((f): f is Faq => typeof f === 'object' && f !== null)
  if (!list.length) return null
  return (
    <>
      <div className="faq">
        {list.map((f) => (
          <details key={f.id}>
            <summary>{f.question}</summary>
            <div className="answer">{f.answer}</div>
          </details>
        ))}
      </div>
      {schema && (
        <JsonLd
          data={{
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: list.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
          }}
        />
      )}
    </>
  )
}
