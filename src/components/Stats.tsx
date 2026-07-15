import { stats } from '../data/site'
import { Counter, Reveal, SectionGlow } from './primitives'

export function Stats() {
  return (
    <section className="relative mx-auto max-w-6xl overflow-hidden px-5 py-16 sm:py-24">
      <SectionGlow tone="cyan" className="right-0 top-0" />
      <div className="relative grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-fill lg:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal
            key={s.label}
            delay={i * 0.08}
            className="group relative bg-ink-900/60 p-6 text-center backdrop-blur-sm transition-colors duration-300 hover:bg-ink-850/70 sm:p-8"
          >
            <div className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
              <span className="text-gradient">
                <Counter to={s.value} prefix={s.prefix} suffix={s.suffix} />
              </span>
            </div>
            <div className="mx-auto mt-3 h-px w-8 origin-center scale-x-0 bg-gradient-to-r from-flow-400 to-cyan transition-transform duration-500 group-hover:scale-x-100" />
            <div className="mt-3 text-sm text-mist-400">{s.label}</div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
