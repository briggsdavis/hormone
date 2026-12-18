import { useEffect, useState } from "react"
import logo from "../assets/logo.webp"
import { scrollToSection } from "../lib/scroll.ts"

const links = [
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "process", label: "Process" },
  { id: "pricing", label: "Pricing" },
  { id: "contact", label: "Contact" },
]

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const go = (id: string) => {
    setOpen(false)
    scrollToSection(id)
  }

  return (
    <header
      className={`sticky top-0 z-50 transition-colors ${
        scrolled || open
          ? "border-b border-sage-100 bg-cream/90 backdrop-blur"
          : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-18 max-w-6xl items-center justify-between px-5 sm:px-8">
        <button type="button" className="flex items-center gap-3" onClick={() => go("top")}>
          <img src={logo} alt="" className="size-11" />
          <span className="font-display text-lg leading-tight text-sage-900">Hormone Vitality</span>
        </button>

        <ul className="hidden items-center gap-8 text-sm text-sage-900/80 md:flex">
          {links.map((l) => (
            <li key={l.id}>
              <button
                type="button"
                onClick={() => go(l.id)}
                className="transition-colors hover:text-sage-600"
              >
                {l.label}
              </button>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => go("contact")}
          className="hidden rounded-md bg-sage-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-sage-700 md:inline-block"
        >
          Book a free call
        </button>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="-mr-2 flex size-10 items-center justify-center rounded-full text-sage-900 md:hidden"
        >
          <svg
            viewBox="0 0 24 24"
            className="size-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          >
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </nav>

      {open && (
        <div className="border-t border-sage-100 px-5 pb-6 md:hidden">
          <ul className="flex flex-col py-2">
            {links.map((l) => (
              <li key={l.id}>
                <button
                  type="button"
                  onClick={() => go(l.id)}
                  className="block w-full py-3 text-left text-base text-sage-900"
                >
                  {l.label}
                </button>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => go("contact")}
            className="block w-full rounded-md bg-sage-600 px-5 py-3 text-center text-sm font-medium text-white"
          >
            Book a free call
          </button>
        </div>
      )}
    </header>
  )
}
