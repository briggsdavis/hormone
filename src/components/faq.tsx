import { faq } from "../content/faq.ts"

export default function Faq() {
  return (
    <section id="faq" className="bg-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:px-8 md:grid-cols-[1fr_1.6fr] md:gap-16 md:py-28">
        <h2 className="font-display text-4xl tracking-tight text-sage-950 sm:text-5xl">
          Questions
        </h2>

        <div className="divide-y divide-sage-200 border-y border-sage-200">
          {faq.map((f) => (
            <details key={f.question} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 [&::-webkit-details-marker]:hidden">
                <span className="font-display text-xl text-sage-950 sm:text-[1.375rem]">
                  {f.question}
                </span>
                <svg
                  viewBox="0 0 24 24"
                  className="size-5 shrink-0 text-sage-600 transition-transform duration-300 group-open:rotate-45"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                >
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </summary>
              {f.answer && (
                <p className="max-w-2xl pb-7 text-lg leading-relaxed whitespace-pre-line text-ink/75">
                  {f.answer}
                </p>
              )}
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
