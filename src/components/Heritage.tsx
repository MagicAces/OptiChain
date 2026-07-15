import { heritage } from '../data/site'
import { Reveal } from './primitives'

export function Heritage() {
  const row = [...heritage, ...heritage]
  return (
    <section className="relative border-y border-line bg-ink-900/40 py-10">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <p className="text-center font-mono text-[0.7rem] uppercase tracking-[0.28em] text-mist-500">
            Experience forged at the world&apos;s energy majors
          </p>
        </Reveal>
        <div className="relative mt-7 overflow-hidden mask-fade-x">
          <div className="flex w-max animate-marquee items-center gap-14 pr-14">
            {row.map((company, i) => (
              <span
                key={`${company}-${i}`}
                className="whitespace-nowrap font-display text-xl font-semibold text-mist-400 transition-colors duration-300 hover:text-mist-100 sm:text-2xl"
              >
                {company}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
