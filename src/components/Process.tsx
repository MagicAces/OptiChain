import { process } from '../data/site'
import { Reveal, Eyebrow } from './primitives'

export function Process() {
  return (
    <section
      id="process"
      className="relative scroll-mt-24 border-y border-line bg-ink-900/40 py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="text-left lg:text-center">
          <Reveal>
            <div className="lg:flex lg:justify-center">
              <Eyebrow>How we work</Eyebrow>
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-5 font-display text-[2rem] font-bold leading-[1.08] tracking-tight text-mist-50 sm:text-4xl lg:text-[2.9rem]">
              From audit to <span className="text-flow-400">autonomy</span>
            </h2>
          </Reveal>
        </div>

        <div className="relative mt-14 sm:mt-16">
          {/* desktop horizontal connector */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-[11px] hidden h-px bg-gradient-to-r from-flow-500/60 via-cyan/50 to-gold-400/60 lg:block"
          />
          {/* mobile vertical connector */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-16 left-[11px] top-2 w-px bg-gradient-to-b from-flow-400 via-cyan to-gold-400 sm:hidden"
          />

          <ol className="grid gap-8 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 lg:gap-8">
            {process.map((step, i) => {
              const last = i === process.length - 1
              return (
                <Reveal key={step.no} delay={i * 0.08} y={24} className="h-full">
                  <li className="relative h-full pl-11 sm:rounded-2xl sm:border sm:border-line sm:bg-ink-900/50 sm:p-7 sm:pl-7 lg:border-0 lg:bg-transparent lg:p-0 lg:text-center">
                    <div className="flex items-center gap-3 sm:mb-4 lg:mb-3 lg:flex-col lg:gap-2">
                      <span
                        aria-hidden="true"
                        className={`absolute left-0 top-1 h-6 w-6 shrink-0 rounded-full shadow-[0_0_0_5px_var(--color-ink-900),0_0_16px_-2px_rgba(52,229,176,0.55)] sm:static lg:mx-auto ${
                          last
                            ? 'bg-gradient-to-br from-cyan to-gold-400'
                            : 'bg-gradient-to-br from-flow-400 to-cyan'
                        }`}
                      />
                      <span
                        className={`font-mono text-sm ${last ? 'text-cyan' : 'text-flow-400'}`}
                      >
                        {step.no}
                      </span>
                    </div>
                    <h3 className="mt-1.5 font-display text-xl font-semibold text-mist-50 sm:mt-0">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-mist-400 lg:mx-auto lg:max-w-[220px]">
                      {step.body}
                    </p>
                  </li>
                </Reveal>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
