import { Sparkles } from 'lucide-react'
import { Reveal, SectionHeading, SectionGlow } from './primitives'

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
          intro="We're a procurement and supply chain advisory firm dedicated to helping organizations achieve greater value, efficiency, and accountability in their procurement operations. By combining strategic expertise with practical solutions, we optimize procurement processes, strengthen governance, and deliver measurable results."
        />

        <Reveal delay={0.15}>
          <div className="ring-gradient mx-auto mt-10 flex max-w-2xl items-center gap-4 rounded-2xl glass p-5 sm:mt-12">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-flow-500/25 to-cyan/10 ring-1 ring-inset ring-line">
              <Sparkles className="h-6 w-6 text-flow-300" strokeWidth={1.75} />
            </div>
            <p className="text-sm leading-relaxed text-mist-300">
              <span className="font-semibold text-mist-50">Transparent &amp; ethical</span>{' '}
              procurement that inspires stakeholder confidence and supports long-term growth.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
