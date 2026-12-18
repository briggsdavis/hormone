import kim2 from "../assets/kim-2.webp"
import CycleDial from "./cycle-dial.tsx"

const areas = [
  {
    name: "Nutrition",
    summary: "Eating for steadier hormones",
    points: [
      "Anti-inflammatory meal plans",
      "Blood sugar balance",
      "Hormone-supporting nutrients",
      "A way of eating that fits your symptoms",
    ],
  },
  {
    name: "Stress and anxiety",
    summary: "Tools you can use on a hard day",
    points: [
      "Mindfulness",
      "Breathing techniques",
      "Calming the stress response",
      "Handling difficult emotions",
    ],
  },
  {
    name: "Women's hormone health",
    summary: "PCOS, PMS, perimenopause and menopause",
    points: ["Cycle tracking", "PCOS symptom management", "PMS relief", "Menopause support"],
  },
  {
    name: "Exercise",
    summary: "Strength training and hormone-friendly movement",
    points: [
      "Strength and resistance training",
      "Workouts timed to your cycle",
      "Training that doesn't spike cortisol",
      "A routine you can keep",
    ],
  },
  {
    name: "Lifestyle",
    summary: "Sleep, daily rhythm and balance",
    points: [
      "Better sleep habits",
      "Support for your body clock",
      "Work-life balance",
      "Daily routines",
    ],
  },
  {
    name: "Supplements",
    summary: "Evidence-based, and only where needed",
    points: [
      "Targeted supplement plans",
      "Natural hormone support",
      "Fixing nutrient deficiencies",
      "Choosing good-quality products",
    ],
  },
]

export default function Services() {
  return (
    <section id="services">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
        <div className="grid gap-12 md:grid-cols-[1fr_1.6fr] md:gap-16">
          <div className="md:sticky md:top-28 md:self-start">
            <h2 className="font-display text-4xl tracking-tight text-sage-950 sm:text-5xl">
              What we work on
            </h2>
            <p className="mt-5 max-w-sm text-lg leading-relaxed text-ink/75">
              There are six areas. Your plan draws on whichever ones your symptoms point to.
            </p>
            <img
              src={kim2}
              alt="Kim doing strength training on a cable machine"
              loading="lazy"
              className="mt-10 hidden aspect-[4/5] w-full max-w-xs rounded-sm object-cover md:block"
            />
          </div>

          <ol className="divide-y divide-sage-200 border-y border-sage-200">
            {areas.map((a, i) => (
              <li
                key={a.name}
                className="grid grid-cols-[2rem_1fr] gap-2 py-7 sm:grid-cols-[2.5rem_1fr]"
              >
                <span className="font-display text-lg text-sage-500 tabular-nums">{i + 1}</span>
                <div>
                  <h3 className="font-display text-2xl text-sage-950">{a.name}</h3>
                  <p className="mt-1 text-ink/60">{a.summary}</p>
                  <ul className="mt-4 grid gap-x-8 gap-y-1.5 text-[0.95rem] text-ink/80 sm:grid-cols-2">
                    {a.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>

          <img
            src={kim2}
            alt="Kim doing strength training on a cable machine"
            loading="lazy"
            className="aspect-[4/5] w-full rounded-sm object-cover md:hidden"
          />
        </div>

        <div className="mt-24 border-t border-sage-200 pt-20 md:mt-32 md:pt-24">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl tracking-tight text-sage-950 sm:text-4xl">
              Your cycle, phase by phase
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-ink/75">
              Your energy, hunger and strength shift with your hormones across the month. Drag
              around the dial to see what each phase tends to bring, and how we adjust food and
              training for it.
            </p>
          </div>
          <div className="mt-14">
            <CycleDial />
          </div>
          <p className="mt-12 max-w-2xl text-sm leading-relaxed text-ink/55">
            Based on a typical 28-day cycle. Many cycles are shorter, longer or irregular,
            especially with PCOS or during perimenopause. Tracking yours is part of the coaching.
          </p>
        </div>
      </div>
    </section>
  )
}
