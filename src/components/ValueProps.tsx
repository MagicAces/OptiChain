import { strengths } from '../data/site'
import { Reveal, SectionHeading, SectionGlow } from './primitives'

export function ValueProps() {
  return (
    <section
      id="value"
      className="relative mx-auto max-w-6xl scroll-mt-24 overflow-hidden px-5 py-20 sm:py-28"
    >
      <SectionGlow tone="cyan" className="left-1/2 top-16 -translate-x-1/2" />

      <SectionHeading
        eyebrow="What we deliver"
        title={
          <>
            Our <span className="text-flow">value proposition</span>
          </>
        }
        intro="Five outcomes we hold ourselves accountable for on every engagement."
      />

      <div className="mt-12 grid gap-4 sm:mt-16 md:grid-cols-2">
        {strengths.map((s, i) => {
          const Icon = s.icon
          const wide = i === 0
          return (
            <Reveal
              key={s.title}
              delay={(i % 2) * 0.08}
              className={`h-full ${wide ? 'md:col-span-2' : ''}`}
            >
              <div className="ring-gradient lift-flow group flex h-full items-start gap-4 rounded-2xl glass p-5 transition-all duration-500 hover:-translate-y-1 sm:p-6">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-flow-500/25 to-cyan/10 ring-1 ring-inset ring-line">
                  <Icon className="h-5 w-5 text-flow-300" strokeWidth={1.75} />
                </div>
                <div>
                  <h3 className="font-display text-base font-semibold text-mist-50 sm:text-lg">
                    {s.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-mist-400">{s.body}</p>
                </div>
              </div>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
