import { Reveal, Eyebrow } from './primitives'

/** Full About Us narrative (client-provided, used verbatim). */
const approach = [
  {
    n: '01',
    title: 'Cost reduction & controls',
    body: 'Our approach focuses on identifying opportunities to reduce procurement costs without compromising quality or service. We help clients ensure compliance with regulatory and organizational requirements, minimizing audit findings and strengthening internal controls.',
  },
  {
    n: '02',
    title: 'Supplier relationships',
    body: 'We believe that strong supplier relationships are key to sustainable success. Through effective supplier performance management and accountability frameworks, we help organizations build reliable, high-performing supplier networks that deliver consistent value.',
  },
  {
    n: '03',
    title: 'Contract management',
    body: 'Our expertise also extends to contract governance, where we assist clients in establishing robust contract management practices that reduce disputes, improve compliance, and maximize contractual outcomes.',
  },
]

export function About() {
  return (
    <section
      id="about"
      className="relative scroll-mt-24 border-y border-line bg-ink-900/40 py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Header — stacks on mobile/tablet, editorial split on desktop */}
        <Reveal>
          <Eyebrow>About us</Eyebrow>
        </Reveal>
        <div className="mt-6 lg:grid lg:grid-cols-[5fr_6fr] lg:items-start lg:gap-16">
          <Reveal delay={0.05}>
            <h2 className="font-display text-[2rem] font-bold leading-[1.08] tracking-tight text-mist-50 sm:text-[2.5rem] lg:text-[3.25rem] lg:leading-[1.04]">
              Greater value,{' '}
              <span className="text-gold">stronger governance.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 text-pretty leading-relaxed text-mist-200 sm:text-[1.05rem] lg:mt-0 lg:text-[1.1rem] lg:leading-[1.75]">
              We are a procurement and supply chain advisory firm dedicated to helping
              organizations achieve greater value, efficiency, and accountability in their
              procurement operations. By combining strategic expertise with practical
              solutions, we support businesses and institutions in optimizing procurement
              processes, strengthening governance, and delivering measurable results.
            </p>
          </Reveal>
        </div>

        {/* Approach — mobile: number above · tablet: number in gutter · desktop: 3 columns */}
        <div className="mt-12 grid gap-9 sm:mt-14 md:gap-7 lg:mt-20 lg:grid-cols-3 lg:gap-11">
          {approach.map((a, i) => (
            <Reveal key={a.n} delay={i * 0.08}>
              <div className="border-t border-flow-500/30 pt-5 md:flex md:gap-5 lg:block">
                <div className="font-display text-[26px] font-bold leading-none text-transparent [-webkit-text-stroke:1.3px_var(--color-flow-500)] md:shrink-0 md:text-[30px]">
                  {a.n}
                </div>
                <div>
                  <h3 className="mt-3 font-display text-lg font-semibold text-mist-50 md:mt-0 lg:mt-4 lg:text-[1.2rem]">
                    {a.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-mist-400 lg:text-[0.9rem]">
                    {a.body}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Closing commitment — editorial pull-quote */}
        <Reveal delay={0.1}>
          <div className="mt-14 border-t border-line pt-9 sm:mt-16 lg:grid lg:grid-cols-[5fr_6fr] lg:gap-16">
            <div className="font-display text-sm font-semibold text-gold-400">
              Our commitment
            </div>
            <p className="mt-4 font-display text-xl font-medium leading-snug tracking-tight text-mist-50 sm:text-2xl lg:mt-0 lg:text-[1.55rem] lg:leading-[1.45]">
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
