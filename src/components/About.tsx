import { Sparkles } from 'lucide-react'
import { Reveal, SectionHeading, SectionGlow } from './primitives'

/** Full About Us narrative (client-provided, used verbatim). */
const pillars = [
  {
    title: 'Cost reduction & controls',
    body: 'Our approach focuses on identifying opportunities to reduce procurement costs without compromising quality or service. We help clients ensure compliance with regulatory and organizational requirements, minimizing audit findings and strengthening internal controls.',
  },
  {
    title: 'Supplier relationships',
    body: 'We believe that strong supplier relationships are key to sustainable success. Through effective supplier performance management and accountability frameworks, we help organizations build reliable, high-performing supplier networks that deliver consistent value.',
  },
  {
    title: 'Contract management',
    body: 'Our expertise also extends to contract governance, where we assist clients in establishing robust contract management practices that reduce disputes, improve compliance, and maximize contractual outcomes.',
  },
]

export function About() {
  return (
    <section
      id="about"
      className="relative scroll-mt-24 overflow-hidden border-y border-line bg-ink-900/40 py-20 sm:py-28"
    >
      <SectionGlow className="left-1/2 top-8 -translate-x-1/2" />

      <div className="relative mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="About us"
          title={
            <>
              Greater value,{' '}
              <span className="text-gold">stronger governance.</span>
            </>
          }
          intro="We are a procurement and supply chain advisory firm dedicated to helping organizations achieve greater value, efficiency, and accountability in their procurement operations. By combining strategic expertise with practical solutions, we support businesses and institutions in optimizing procurement processes, strengthening governance, and delivering measurable results."
        />

        {/* The three pillars of the approach (paragraphs 2–4) */}
        <div className="mt-14 grid gap-8 sm:mt-16 md:grid-cols-3 md:gap-10">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08}>
              <div className="border-t-2 border-flow-500/40 pt-5">
                <h3 className="font-display text-lg font-semibold text-mist-50">
                  {p.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-mist-400">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Closing commitment (paragraph 5) */}
        <Reveal delay={0.15}>
          <div className="ring-gradient mx-auto mt-12 flex max-w-3xl items-start gap-4 rounded-2xl glass p-6 sm:mt-14">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-gold-500/25 to-gold-600/5 ring-1 ring-inset ring-line">
              <Sparkles className="h-5 w-5 text-gold-400" strokeWidth={1.75} />
            </div>
            <p className="text-sm leading-relaxed text-mist-200">
              Above all, we are committed to promoting transparent, ethical, and efficient
              procurement processes that inspire confidence among stakeholders, enhance
              organizational performance, and support long-term growth.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
