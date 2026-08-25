import { stats } from '../data/site'
import { Counter, Reveal } from './primitives'

export function Stats() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
      <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4 lg:gap-y-0">
        {stats.map((s, i) => {
          const last = i === stats.length - 1
          return (
            <Reveal
              key={s.label}
              delay={i * 0.08}
              className={[
                'lg:px-8',
                i === 0 ? 'lg:pl-0' : '',
                last ? 'lg:pr-0' : 'lg:border-r lg:border-line',
              ].join(' ')}
            >
              <div className="font-display text-[2.75rem] font-extrabold leading-none tracking-tight sm:text-6xl">
                <span className="text-gradient">
                  <Counter to={s.value} prefix={s.prefix} suffix={s.suffix} />
                </span>
              </div>
              <div className="mt-3 text-sm text-mist-400">{s.label}</div>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
