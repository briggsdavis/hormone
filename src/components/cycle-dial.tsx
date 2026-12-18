import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react"

type Phase = {
  name: string
  start: number
  end: number
  color: string
  energy: string
  food: string
  movement: string
}

const phases: Phase[] = [
  {
    name: "Menstrual",
    start: 1,
    end: 5,
    color: "#a8705f",
    energy: "Energy is usually at its lowest. Rest counts as progress here.",
    food: "Warm meals and iron-rich foods like lentils, leafy greens and red meat if you eat it, to replace what you lose.",
    movement:
      "Walking, stretching and gentle yoga. Skip the hard sessions if your body asks you to.",
  },
  {
    name: "Follicular",
    start: 6,
    end: 13,
    color: "#b2bc99",
    energy: "Estrogen rises and energy comes back. A good time to start new habits.",
    food: "Fresh vegetables, fermented foods and lean protein to support the build-up.",
    movement: "Build strength. Your body handles new and harder training well in this phase.",
  },
  {
    name: "Ovulation",
    start: 14,
    end: 16,
    color: "#78845a",
    energy: "Energy and confidence often peak for a few days.",
    food: "Plenty of fibre and water to help clear excess estrogen.",
    movement: "Your strongest days. Heavier lifts and intervals fit well here.",
  },
  {
    name: "Luteal",
    start: 17,
    end: 28,
    color: "#525c41",
    energy:
      "Progesterone rises, then both hormones drop. Cravings and PMS show up late in this phase.",
    food: "Regular meals with slow carbs to keep blood sugar steady, and magnesium from seeds, nuts and dark chocolate.",
    movement: "Moderate strength work and pilates. Easing off keeps cortisol from adding to PMS.",
  },
]

const days = 28
const step = 360 / days
const size = 360
const c = size / 2
const ring = 128
const width = 34

function polar(deg: number, r: number) {
  const a = ((deg - 90) * Math.PI) / 180
  return [c + r * Math.cos(a), c + r * Math.sin(a)]
}

function arc(from: number, to: number, r: number) {
  const [x0, y0] = polar(from, r)
  const [x1, y1] = polar(to, r)
  const large = to - from > 180 ? 1 : 0
  return `M ${x0} ${y0} A ${r} ${r} 0 ${large} 1 ${x1} ${y1}`
}

function phaseOf(day: number) {
  return phases.find((p) => day >= p.start && day <= p.end)!
}

export default function CycleDial() {
  const [day, setDay] = useState(9)
  const svg = useRef<SVGSVGElement>(null)
  const dragging = useRef(false)
  const phase = phaseOf(day)

  const fromPointer = (e: PointerEvent) => {
    const box = svg.current!.getBoundingClientRect()
    const x = ((e.clientX - box.left) / box.width) * size - c
    const y = ((e.clientY - box.top) / box.height) * size - c
    const deg = (Math.atan2(y, x) * 180) / Math.PI + 90
    setDay(Math.floor(((deg + 360) % 360) / step) + 1)
  }

  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight" || e.key === "ArrowUp") setDay((d) => (d % days) + 1)
    else if (e.key === "ArrowLeft" || e.key === "ArrowDown")
      setDay((d) => ((d + days - 2) % days) + 1)
    else return
    e.preventDefault()
  }

  const [hx, hy] = polar((day - 0.5) * step, ring)

  return (
    <div className="grid items-center gap-12 md:grid-cols-[1fr_1fr] md:gap-16">
      <div className="mx-auto w-full max-w-sm">
        <svg
          ref={svg}
          viewBox={`0 0 ${size} ${size}`}
          className="w-full touch-none select-none outline-none focus-visible:rounded-full focus-visible:ring-2 focus-visible:ring-sage-400"
          role="slider"
          tabIndex={0}
          aria-label="Day of your cycle"
          aria-valuemin={1}
          aria-valuemax={days}
          aria-valuenow={day}
          aria-valuetext={`Day ${day}, ${phase.name} phase`}
          onKeyDown={onKey}
          onPointerDown={(e) => {
            dragging.current = true
            e.currentTarget.setPointerCapture(e.pointerId)
            fromPointer(e)
          }}
          onPointerMove={(e) => dragging.current && fromPointer(e)}
          onPointerUp={() => (dragging.current = false)}
          onPointerCancel={() => (dragging.current = false)}
        >
          {phases.map((p) => (
            <path
              key={p.name}
              d={arc((p.start - 1) * step + 0.8, p.end * step - 0.8, ring)}
              fill="none"
              stroke={p.color}
              strokeWidth={width}
              opacity={p === phase ? 1 : 0.55}
              className="cursor-pointer transition-opacity duration-300"
            />
          ))}

          {Array.from({ length: days }, (_, i) => {
            const d = i + 1
            const [x, y] = polar((d - 0.5) * step, ring + width / 2 + 13)
            return (
              <text
                key={d}
                x={x}
                y={y}
                textAnchor="middle"
                dominantBaseline="central"
                className={`text-[10px] tabular-nums ${d === day ? "fill-sage-950 font-semibold" : "fill-ink/40"}`}
              >
                {d}
              </text>
            )
          })}

          <circle
            cx={hx}
            cy={hy}
            r={13}
            className="cursor-grab fill-white stroke-sage-950"
            strokeWidth={1.5}
          />

          <text
            x={c}
            y={c - 8}
            textAnchor="middle"
            className="fill-sage-950 font-display text-[42px]"
          >
            Day {day}
          </text>
          <text x={c} y={c + 24} textAnchor="middle" className="fill-ink/60 text-[14px]">
            {phase.name} phase
          </text>
        </svg>

        <div className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm">
          {phases.map((p) => (
            <button
              key={p.name}
              type="button"
              onClick={() => setDay(p.start)}
              className={`flex items-center gap-2 transition-colors ${p === phase ? "text-sage-950" : "text-ink/55 hover:text-ink"}`}
            >
              <span className="size-2.5 rounded-sm" style={{ background: p.color }} />
              {p.name}
            </button>
          ))}
        </div>
      </div>

      <div aria-live="polite">
        <p className="text-sm text-ink/55">
          Days {phase.start} to {phase.end}
        </p>
        <h3 className="mt-1 font-display text-3xl text-sage-950">{phase.name}</h3>
        <p className="mt-4 text-lg leading-relaxed text-ink/80">{phase.energy}</p>
        <dl className="mt-8 divide-y divide-sage-200 border-y border-sage-200">
          <div className="grid gap-1 py-4 sm:grid-cols-[7rem_1fr]">
            <dt className="font-medium text-sage-800">Food</dt>
            <dd className="text-ink/75">{phase.food}</dd>
          </div>
          <div className="grid gap-1 py-4 sm:grid-cols-[7rem_1fr]">
            <dt className="font-medium text-sage-800">Movement</dt>
            <dd className="text-ink/75">{phase.movement}</dd>
          </div>
        </dl>
      </div>
    </div>
  )
}
