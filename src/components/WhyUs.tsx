import { Sparkles } from 'lucide-react'
import { strengths } from '../data/site'
import { Eyebrow, Reveal, SectionGlow } from './primitives'

export function WhyUs() {
  return (
    <section
      id="why"
      className="relative scroll-mt-24 overflow-hidden border-y border-line bg-ink-900/40 py-20 sm:py-28"
    >
      <SectionGlow className="-left-20 top-10" />
      <SectionGlow tone="gold" className="-right-16 bottom-0" />

      <div className="relative mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-14">
        {/* Left — about us */}
        <div className="lg:sticky lg:top-28">
          <Reveal>
            <Eyebrow>Why work with us</Eyebrow>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="mt-5 text-balance text-4xl font-bold sm:text-5xl">
              Greater value,
              <br />
              <span className="text-gold">stronger governance.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-6 max-w-md text-pretty leading-relaxed text-mist-300">
              We&apos;re a procurement and supply chain advisory firm dedicated to helping
              organizations achieve greater value, efficiency, and accountability. By
              combining strategic expertise with practical solutions, we optimize
              procurement processes, strengthen governance, and deliver measurable results.
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <div className="ring-gradient mt-9 flex items-center gap-4 rounded-2xl glass p-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-flow-500/25 to-cyan/10 ring-1 ring-inset ring-line">
                <Sparkles className="h-6 w-6 text-flow-300" strokeWidth={1.75} />
              </div>
              <p className="text-sm text-mist-300">
                <span className="font-semibold text-mist-50">Transparent &amp; ethical</span>{' '}
                procurement that inspires stakeholder confidence and supports long-term growth.
              </p>
            </div>
          </Reveal>
        </div>

        {/* Right — value proposition */}
        <div className="flex flex-col gap-3">
          {strengths.map((s, i) => {
            const Icon = s.icon
            return (
              <Reveal key={s.title} delay={i * 0.07}>
                <div className="ring-gradient group flex items-start gap-4 rounded-2xl glass p-4 transition-all duration-300 hover:-translate-y-0.5 sm:p-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-flow-500/25 to-cyan/10 ring-1 ring-inset ring-line">
                    <Icon className="h-5 w-5 text-flow-300" strokeWidth={1.75} />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-semibold text-mist-50">
                      {s.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-mist-400">{s.body}</p>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
