import { whatsappLink } from "../lib/contact.ts"

const plans = [
  {
    name: "Free call",
    price: "Free",
    unit: "30 minutes",
    lead: "Get to know each other before you decide anything.",
    items: [
      "Ask about the programs",
      "Share your health challenges and goals",
      "Hear how I work and what to expect",
      "No commitment",
    ],
    cta: "Book your free call",
    message: "Hi Kim, I'd like to book a free 30-minute call.",
  },
  {
    name: "Single session",
    price: "€120",
    unit: "one session",
    lead: "For self-motivated people who want a plan to follow on their own.",
    items: [
      "60-minute intake session",
      "Hormone questionnaires and analysis",
      "Review of your one-week food and health diary",
      "Advice on food, sleep and exercise",
      "Stress management guidance",
      "A health plan to follow on your own",
    ],
    cta: "Book a session",
    message: "Hi Kim, I'm interested in a single coaching session.",
  },
  {
    name: "3-month program",
    price: "€270",
    unit: "3 months",
    note: "Most popular",
    lead: "Everything in the single session, plus:",
    items: [
      "A follow-up meeting with an action plan",
      "3 months of support by email and WhatsApp",
      "Recipes and e-books",
      "Hormone health resources",
      "Regular check-ins and plan changes",
    ],
    cta: "Start the 3-month program",
    message: "Hi Kim, I'm interested in the 3-month coaching program.",
  },
  {
    name: "6-month program",
    price: "€490",
    unit: "6 months",
    lead: "Everything in the 3-month program, plus:",
    items: [
      "4 live coaching sessions of 60 minutes",
      "6 months of support by email and WhatsApp",
      "All of my e-books",
      "The full resource library",
      "Help building habits that last",
      "Accountability for the full six months",
    ],
    cta: "Start the 6-month program",
    message: "Hi Kim, I'm interested in the 6-month coaching program.",
  },
]

export default function Pricing() {
  return (
    <section id="pricing">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
        <div className="grid gap-8 md:grid-cols-[1fr_1.6fr] md:gap-16">
          <h2 className="font-display text-4xl tracking-tight text-sage-950 sm:text-5xl">
            Programs and prices
          </h2>
          <p className="max-w-2xl text-lg leading-relaxed text-ink/75">
            Your mind, your food, your lifestyle and your hormones all affect each other. So the
            goal is overall balance, giving your body what it needs to heal, rather than weight loss
            or less stress on their own. I bring the plan, the accountability and the support. We do
            the work together.
          </p>
        </div>

        <ul className="mt-16 border-t border-sage-300">
          {plans.map((p) => (
            <li
              key={p.name}
              className="grid gap-6 border-b border-sage-300 py-10 md:grid-cols-[1fr_1.6fr] md:gap-16"
            >
              <div className="flex flex-col">
                <div className="flex items-baseline gap-3">
                  <h3 className="font-display text-2xl text-sage-950">{p.name}</h3>
                  {p.note && <span className="text-sm text-sage-600">{p.note}</span>}
                </div>
                <p className="mt-3 font-display text-5xl tracking-tight text-sage-950">
                  {p.price}
                  <span className="ml-2 font-sans text-base tracking-normal text-ink/55">
                    {p.unit}
                  </span>
                </p>
              </div>

              <div className="grid gap-7">
                <div>
                  <p className="text-ink/75">{p.lead}</p>
                  <ul className="mt-4 grid gap-x-10 gap-y-2 text-[0.95rem] text-ink/85 sm:grid-cols-2">
                    {p.items.map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <svg
                          viewBox="0 0 16 16"
                          className="mt-1 size-3.5 shrink-0 text-sage-600"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.75"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M3 8.5l3 3 7-7" />
                        </svg>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <a
                  href={whatsappLink(p.message)}
                  target="_blank"
                  rel="noreferrer"
                  className={`justify-self-start rounded-md px-5 py-3 text-[0.95rem] font-medium whitespace-nowrap transition-colors ${
                    p.note
                      ? "bg-sage-600 text-white hover:bg-sage-700"
                      : "text-sage-800 ring-1 ring-sage-300 hover:bg-sage-100"
                  }`}
                >
                  {p.cta}
                </a>
              </div>
            </li>
          ))}
        </ul>

        <p className="mt-10 max-w-2xl text-ink/70">
          <span className="font-medium text-sage-950">30-day guarantee.</span> If you're not happy
          with your progress in the first 30 days, we'll work it out together or you get a full
          refund.
        </p>
      </div>
    </section>
  )
}
