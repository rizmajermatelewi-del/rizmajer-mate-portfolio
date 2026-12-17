import { PAGE_FAQ } from '../data/pageFaq.js'

/* The visible FAQ of a Hungarian service page. prerender.mjs writes the same
   PAGE_FAQ entries into that page's FAQPage structured data. */
export default function PageFaq({ path }) {
  return (
    <>
      <h2 className="font-display font-semibold text-xl text-ink mt-10 mb-3">Gyakori kérdések</h2>
      {PAGE_FAQ[path].map(({ q, a }) => (
        <div key={q}>
          <h3 className="font-semibold text-ink">{q}</h3>
          <p>{a}</p>
        </div>
      ))}
    </>
  )
}
