import { email, emailLink, whatsappDisplay, whatsappLink } from "../lib/contact.ts"

const channels = [
  {
    label: "WhatsApp",
    value: whatsappDisplay,
    href: whatsappLink("Hi Kim, I'd like to book a free 30-minute call."),
  },
  {
    label: "Email",
    value: email,
    href: emailLink("Free 30-minute call"),
  },
]

export default function Contact() {
  return (
    <section id="contact" className="bg-sage-600 text-white">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-8 md:grid-cols-[1fr_1.15fr] md:gap-16 md:py-28">
        <div>
          <h2 className="font-display text-4xl tracking-tight sm:text-5xl">
            Start with a free call
          </h2>
          <p className="mt-5 max-w-sm text-lg leading-relaxed text-white/80">
            Send me a message and we'll find a time that works. I reply in English or Dutch.
          </p>
        </div>

        <ul className="divide-y divide-white/20 self-end border-y border-white/20">
          {channels.map((c) => (
            <li key={c.label}>
              <a
                href={c.href}
                target={c.label === "WhatsApp" ? "_blank" : undefined}
                rel="noreferrer"
                className="group flex items-center justify-between gap-6 py-6"
              >
                <span>
                  <span className="block text-sm text-white/65">{c.label}</span>
                  <span className="mt-1 block font-display text-xl sm:text-3xl">{c.value}</span>
                </span>
                <svg
                  viewBox="0 0 24 24"
                  className="size-6 shrink-0 transition-transform group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14m0 0l-6-6m6 6l-6 6" />
                </svg>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
