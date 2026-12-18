import kim1 from "../assets/kim-1.webp"
import { scrollToSection } from "../lib/scroll.ts"

export default function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl gap-10 px-5 pt-8 pb-20 sm:px-8 md:grid-cols-[1.25fr_1fr] md:gap-14 md:pt-14 md:pb-28">
      <div className="flex flex-col justify-end md:pb-10">
        <h1 className="font-display text-[2.75rem] leading-[1.02] tracking-tight text-sage-950 sm:text-6xl lg:text-7xl">
          Hormone coaching for PCOS, PMS and menopause
        </h1>
        <p className="mt-7 max-w-md text-lg leading-relaxed text-ink/75">
          I'm Kim Van Nieuwenhove, a certified health and hormonal coach. We work online, in English
          or Dutch, on food, stress, sleep and training, and adjust your plan every week.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
          <button
            type="button"
            onClick={() => scrollToSection("contact")}
            className="rounded-md bg-sage-600 px-6 py-3.5 text-[0.95rem] font-medium text-white transition-colors hover:bg-sage-700"
          >
            Book a free 30-minute call
          </button>
          <button
            type="button"
            onClick={() => scrollToSection("pricing")}
            className="text-[0.95rem] text-sage-800 underline decoration-sage-300 underline-offset-4 transition-colors hover:decoration-sage-600"
          >
            Coaching from €120
          </button>
        </div>
      </div>

      <figure>
        <img
          src={kim1}
          alt="Portrait of Kim Van Nieuwenhove"
          className="aspect-[4/5] w-full rounded-sm object-cover"
        />
      </figure>
    </section>
  )
}
