import { process } from '../data/site'
import { Reveal, SectionHeading, SectionGlow } from './primitives'

export function Process() {
  return (
    <section
      id="process"
      className="relative mx-auto max-w-6xl scroll-mt-24 overflow-hidden px-5 py-20 sm:py-28"
    >
      <SectionGlow className="left-1/2 top-1/3 -translate-x-1/2" />

      <SectionHeading
        eyebrow="How we work"
        title={
          <>
            A clear path from{' '}
            <span className="text-flow">audit to autonomy</span>
          </>
        }
        intro="A proven four-step engagement model that fixes what's broken today and leaves your team stronger tomorrow."
      />

      <ol className="relative mx-auto mt-12 max-w-2xl sm:mt-16">
        {process.map((step, i) => {
          const last = i === process.length - 1
          return (
            <li key={step.no} className="grid grid-cols-[auto_1fr] gap-5 sm:gap-7">
              {/* Rail column — node + connector, always aligned */}
              <div className="flex flex-col items-center">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-flow-500/50 bg-flow-500/10 font-mono text-sm font-semibold text-flow-300 shadow-[0_0_24px_-6px_rgba(52,229,176,0.5)]">
                  {step.no}
                </div>
                {!last && <div className="my-2 w-px flex-1 bg-gradient-to-b from-flow-500/50 to-line" />}
              </div>

              {/* Content */}
              <Reveal y={20} delay={i * 0.05} className={last ? 'pb-0' : 'pb-10 sm:pb-12'}>
                <h3 className="font-display text-xl font-semibold text-mist-50 sm:text-2xl">
                  {step.title}
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-mist-400">
                  {step.body}
                </p>
              </Reveal>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
