import ApproachDiagram from "./approach-diagram.tsx"

export default function About() {
  return (
    <section id="about" className="border-t border-sage-200/70 bg-white">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
        <div className="grid gap-8 md:grid-cols-[1fr_2fr] md:gap-16">
          <h2 className="font-display text-4xl tracking-tight text-sage-950 sm:text-5xl">
            Meet Kim
          </h2>
          <div className="max-w-2xl">
            <p className="font-display text-2xl leading-snug text-sage-950 sm:text-[1.75rem]">
              I coach women through PCOS, PMS, perimenopause and menopause, and I look at more than
              what's on your plate.
            </p>
            <p className="mt-6 text-lg leading-relaxed text-ink/75">
              Stress raises cortisol, which affects blood sugar. Poor sleep changes how hungry you
              are. Hard training on top of both can make symptoms worse. Fixing one of these while
              ignoring the others rarely lasts.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-ink/75">
              So we work on your mind, your food and your lifestyle at the same time. I call it the
              3D approach.
            </p>
          </div>
        </div>

        <div className="mt-20 md:mt-24">
          <ApproachDiagram />
        </div>
      </div>
    </section>
  )
}
