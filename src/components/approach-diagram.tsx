import { useEffect, useRef, useState } from "react"

type Mode = "apart" | "together"

const circles = [
  { label: "Mind", detail: "stress, mood", angle: -90 },
  { label: "Food", detail: "meals, cravings", angle: 150 },
  { label: "Lifestyle", detail: "sleep, training", angle: 30 },
]

const lists: Record<Mode, string[]> = {
  apart: [
    "A diet, or a workout plan, rarely both",
    "Aimed at the symptom you notice most",
    "The same plan for everyone",
    "Doesn't ask why it's happening",
  ],
  together: [
    "Mind, food and lifestyle in one plan",
    "Built around women's hormones and your cycle",
    "Adjusted every week based on how you feel",
    "Looks for the cause behind the symptom",
  ],
}

const cx = 250
const cy = 270
const r = 118

export default function ApproachDiagram() {
  const [mode, setMode] = useState<Mode>("apart")
  const touched = useRef(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !touched.current) {
          setTimeout(() => !touched.current && setMode("together"), 700)
          io.disconnect()
        }
      },
      { threshold: 0.6 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const pick = (m: Mode) => {
    touched.current = true
    setMode(m)
  }

  const d = mode === "together" ? 64 : 150
  const together = mode === "together"

  return (
    <div ref={ref} className="grid items-center gap-10 md:grid-cols-[1fr_1fr] md:gap-16">
      <svg
        viewBox="0 0 500 480"
        className="w-full max-w-lg justify-self-center"
        role="img"
        aria-label={
          together
            ? "Mind, food and lifestyle overlapping, with hormones in the middle"
            : "Mind, food and lifestyle as three separate circles"
        }
      >
        {circles.map((c) => {
          const a = (c.angle * Math.PI) / 180
          const x = cx + d * Math.cos(a)
          const y = cy + d * Math.sin(a)
          const lx = together ? Math.cos(a) * 64 : 0
          const ly = together ? Math.sin(a) * 58 : 0
          return (
            <g
              key={c.label}
              style={{
                transform: `translate(${x}px, ${y}px)`,
                transition: "transform 900ms cubic-bezier(.6,0,.2,1)",
              }}
            >
              <circle
                r={r}
                className="fill-sage-300/45 stroke-sage-600 mix-blend-multiply"
                strokeWidth="1.25"
              />
              <text
                textAnchor="middle"
                className="fill-sage-950 font-display text-[21px]"
                style={{
                  transform: `translate(${lx}px, ${ly - 3}px)`,
                  transition: "transform 900ms cubic-bezier(.6,0,.2,1)",
                }}
              >
                {c.label}
              </text>
              <text
                textAnchor="middle"
                className="fill-ink/60 text-[13px]"
                style={{
                  transform: `translate(${lx}px, ${ly + 16}px)`,
                  transition: "transform 900ms cubic-bezier(.6,0,.2,1)",
                }}
              >
                {c.detail}
              </text>
            </g>
          )
        })}
        <text
          x={cx}
          y={cy + 6}
          textAnchor="middle"
          className="fill-sage-950 font-display text-[16px] transition-opacity duration-500"
          style={{ opacity: together ? 1 : 0, transitionDelay: together ? "600ms" : "0ms" }}
        >
          Hormones
        </text>
      </svg>

      <div>
        <div className="inline-flex rounded-md bg-sage-100 p-1 text-sm" role="tablist">
          {(
            [
              ["apart", "One thing at a time"],
              ["together", "All three together"],
            ] as const
          ).map(([m, label]) => (
            <button
              key={m}
              type="button"
              role="tab"
              aria-selected={mode === m}
              onClick={() => pick(m)}
              className={`rounded px-4 py-2 transition-colors ${
                mode === m ? "bg-white text-sage-950 shadow-sm" : "text-ink/60 hover:text-ink"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <p className="mt-7 font-display text-2xl text-sage-950">
          {together ? "How I work" : "How it's usually done"}
        </p>
        <ul className="mt-4 divide-y divide-sage-100 border-y border-sage-100">
          {lists[mode].map((item) => (
            <li key={item} className="py-3.5 text-ink/75">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
