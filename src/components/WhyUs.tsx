import { Globe2 } from 'lucide-react'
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

      <div className="relative mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-14">
        {/* Left — value proposition */}
        <div>
          <Reveal>
            <Eyebrow>Why OptiChain</Eyebrow>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="mt-5 text-balance text-4xl font-bold sm:text-5xl">
              Global experience,
              <br />
              <span className="text-gold">local insight.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-6 max-w-md text-pretty leading-relaxed text-mist-300">
              We combine decades of experience from leading energy multinationals with
              a deep understanding of Ghana&apos;s regulatory landscape. Whether you&apos;re
              transforming procurement or establishing a compliant presence, every
              engagement adds measurable value.
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <div className="ring-gradient mt-9 flex items-center gap-4 rounded-2xl glass p-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-flow-500/25 to-cyan/10 ring-1 ring-inset ring-line">
                <Globe2 className="h-6 w-6 text-flow-300" strokeWidth={1.75} />
              </div>
              <p className="text-sm text-mist-300">
                <span className="font-semibold text-mist-50">Reliable &amp; compliant</span>{' '}
                supply chain solutions built for Ghana&apos;s dynamic business environment.
              </p>
            </div>
          </Reveal>
        </div>

        {/* Right — strengths grid */}
        <div className="grid gap-4 sm:grid-cols-2">
          {strengths.map((s, i) => {
            const Icon = s.icon
            return (
              <Reveal key={s.title} delay={i * 0.09} className="h-full">
                <div className="ring-gradient lift-flow group h-full rounded-2xl glass p-6 transition-all duration-500 hover:-translate-y-1.5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-flow-500/25 to-cyan/10 ring-1 ring-inset ring-line">
                    <Icon className="h-5 w-5 text-flow-300" strokeWidth={1.75} />
                  </div>
                  <h3 className="mt-4 font-display text-base font-semibold text-mist-50">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist-400">{s.body}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
