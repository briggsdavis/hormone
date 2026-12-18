const guides = [
  {
    title: "PCOS",
    file: "pcos",
    text: "How PCOS affects your hormones and what you can change day to day.",
  },
  {
    title: "PMS",
    file: "pms",
    text: "Practical ways to ease premenstrual symptoms.",
  },
  {
    title: "Endometriosis",
    file: "endometriosis",
    text: "What it is, common symptoms, and ways to manage it.",
  },
  {
    title: "Perimenopause",
    file: "perimenopause",
    text: "What changes in the years before menopause and how to support your body.",
  },
  {
    title: "Menopause",
    file: "menopause",
    text: "Food and lifestyle changes that help with menopause symptoms.",
  },
]

export default function Guides() {
  return (
    <section id="guides" className="bg-sage-800 text-sage-50">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-8 md:grid-cols-[1fr_1.6fr] md:gap-16 md:py-28">
        <div>
          <h2 className="font-display text-4xl tracking-tight sm:text-5xl">Free guides</h2>
          <p className="mt-5 max-w-sm text-lg leading-relaxed text-sage-100/80">
            Short PDFs on the conditions I work with most. Read one before our call if you'd like a
            head start.
          </p>
        </div>

        <ul className="divide-y divide-sage-50/15 border-y border-sage-50/15">
          {guides.map((g) => (
            <li key={g.file}>
              <a
                href={`/guides/${g.file}.pdf`}
                download
                className="group grid grid-cols-[1fr_auto] items-center gap-6 py-6"
              >
                <span>
                  <span className="block font-display text-2xl">{g.title} guide</span>
                  <span className="mt-1 block text-sage-100/70">{g.text}</span>
                </span>
                <span className="flex items-center gap-2 text-sm text-sage-100/80 transition-colors group-hover:text-white">
                  <span className="hidden sm:inline">PDF</span>
                  <svg
                    viewBox="0 0 24 24"
                    className="size-5 transition-transform group-hover:translate-y-0.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 4v12m0 0l-5-5m5 5l5-5M5 20h14" />
                  </svg>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
