import logo from "../assets/logo.webp"
import { email, emailLink, whatsappDisplay, whatsappLink } from "../lib/contact.ts"

export default function Footer() {
  return (
    <footer className="bg-sage-950 text-sage-100">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr]">
          <div className="flex items-start gap-4">
            <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-white">
              <img src={logo} alt="" className="size-12" />
            </span>
            <div>
              <p className="font-display text-xl text-white">Hormone Vitality Coaching</p>
              <p className="mt-2 max-w-sm text-sage-100/70">
                Health and hormonal coaching for women, online, in English and Dutch.
              </p>
            </div>
          </div>

          <ul className="space-y-2 md:justify-self-end md:text-right">
            <li>
              <a href={emailLink()} className="transition-colors hover:text-white">
                {email}
              </a>
            </li>
            <li>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-white"
              >
                WhatsApp {whatsappDisplay}
              </a>
            </li>
          </ul>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-white/10 pt-6 text-sm text-sage-100/55 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} Hormone Vitality Coaching</p>
          <p>
            Made by{" "}
            <a
              href="https://briggsdavis.com"
              target="_blank"
              rel="noreferrer"
              className="underline decoration-white/25 underline-offset-4 transition-colors hover:text-white hover:decoration-white/60"
            >
              Briggs Davis
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
