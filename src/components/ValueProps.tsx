import { Reveal, Eyebrow } from './primitives'

const outcomes = [
  {
    n: '01',
    title: 'Reduce procurement costs',
    body: 'Reduce procurement costs by identifying and delivering sustainable savings opportunities.',
  },
  {
    n: '02',
    title: 'Ensure compliance',
    body: 'Ensure regulatory compliance while minimizing audit findings and procurement risks.',
  },
  {
    n: '03',
    title: 'Improve supplier performance',
    body: 'Improve supplier performance through effective monitoring, evaluation, and accountability.',
  },
  {
    n: '04',
    title: 'Strengthen contract governance',
    body: 'Strengthen contract governance to reduce disputes and enhance contract outcomes.',
  },
  {
    n: '05',
    title: 'Deliver transparency',
    body: 'Deliver transparent procurement processes that build stakeholder trust and confidence.',
  },
]

export function ValueProps() {
  return (
    <section id="value" className="relative scroll-mt-24 py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Header — heading + intro; side by side on desktop */}
        <Reveal>
          <Eyebrow>What we deliver</Eyebrow>
        </Reveal>
        <div className="mt-6 lg:flex lg:items-end lg:justify-between lg:gap-12">
          <Reveal delay={0.05}>
            <h2 className="font-display text-[1.9rem] font-bold leading-[1.1] tracking-tight text-mist-50 sm:text-4xl lg:text-[2.9rem] lg:leading-[1.05]">
              Our <span className="text-flow">value proposition</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-mist-400 lg:mb-1.5 lg:mt-0 lg:max-w-[21rem] lg:text-right">
              Five outcomes we hold ourselves accountable for on every engagement.
            </p>
          </Reveal>
        </div>

        {/* Numbered index — mobile: number above · tablet: gutter · desktop: number/title/desc */}
        <div className="mt-10 border-t border-line sm:mt-12 lg:mt-14">
          {outcomes.map((o, i) => (
            <Reveal key={o.n} delay={i * 0.05}>
              <div className="border-b border-line py-5 sm:py-6 md:grid md:grid-cols-[52px_minmax(0,1fr)] md:items-start md:gap-x-6 lg:grid-cols-[72px_minmax(0,4fr)_minmax(0,6fr)] lg:gap-x-8 lg:py-7">
                <div className="text-flow font-display text-[24px] font-bold leading-none md:row-span-2 md:text-[30px] lg:row-span-1 lg:text-[34px]">
                  {o.n}
                </div>
                <h3 className="mt-2.5 font-display text-lg font-semibold leading-tight text-mist-50 md:mt-0 lg:text-[1.3rem]">
                  {o.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-mist-400 lg:mt-0 lg:text-[0.97rem]">
                  {o.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
