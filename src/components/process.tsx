import kim3 from "../assets/kim-3.webp"

const steps = [
  {
    title: "A free 30-minute call",
    text: "We talk about your health, your goals and what's been going on. There's no commitment.",
  },
  {
    title: "Your problem list and food diary",
    text: "You write down what's bothering you and keep a food and health diary for one week. It shows me your patterns before we change anything.",
  },
  {
    title: "Pick a program",
    text: "Choose the 3-month or 6-month program. Both are built around your needs.",
  },
  {
    title: "Weekly check-in, weekly plan",
    text: "Each week you fill in a short questionnaire. I go through your answers and send you a plan for the week ahead.",
  },
  {
    title: "Support in between",
    text: "Message me by email or WhatsApp whenever you have a question, something changes, or you want to share a win.",
  },
]

export default function Process() {
  return (
    <section id="process" className="bg-white">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
        <div className="grid gap-12 md:grid-cols-[1fr_1.15fr] md:gap-20">
          <div className="md:sticky md:top-28 md:self-start">
            <h2 className="font-display text-4xl tracking-tight text-sage-950 sm:text-5xl">
              How it works
            </h2>
            <p className="mt-5 max-w-sm text-lg leading-relaxed text-ink/75">
              Everything happens online, so you can join from home, wherever you live.
            </p>
            <img
              src={kim3}
              alt="Kim on her sofa, working on a laptop"
              loading="lazy"
              className="mt-10 aspect-[4/5] w-full max-w-sm rounded-sm object-cover"
            />
          </div>

          <ol className="relative">
            {steps.map((s, i) => (
              <li key={s.title} className="relative grid grid-cols-[3rem_1fr] pb-14 last:pb-0">
                {i < steps.length - 1 && (
                  <span className="absolute top-11 bottom-2 left-[1.0625rem] w-px bg-sage-200" />
                )}
                <span className="flex size-9 items-center justify-center rounded-full border border-sage-300 font-display text-sage-700 tabular-nums">
                  {i + 1}
                </span>
                <div className="pt-1">
                  <h3 className="font-display text-2xl text-sage-950">{s.title}</h3>
                  <p className="mt-2 max-w-md text-lg leading-relaxed text-ink/75">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <figure className="mx-auto mt-24 max-w-3xl border-t border-sage-200 pt-16 md:mt-32">
          <blockquote className="font-display text-2xl leading-snug text-sage-950 sm:text-[2rem]">
            "Working with Kim has transformed my life. After years of struggling with PCOS symptoms,
            I finally feel like myself again. Her personalized approach and genuine care made all
            the difference."
          </blockquote>
          <figcaption className="mt-6 text-ink/60">Sarah M.</figcaption>
        </figure>
      </div>
    </section>
  )
}
