import { Reveal, Eyebrow } from './primitives'

const outcomes = [
  {
    n: '01',
    title: 'Reduce procurement costs',
    body: 'Identifying and delivering sustainable savings, without compromising quality or service.',
  },
  {
    n: '02',
    title: 'Ensure compliance',
    body: 'Regulatory compliance while minimizing audit findings and procurement risks.',
  },
  {
    n: '03',
    title: 'Improve supplier performance',
    body: 'Effective monitoring, evaluation, and accountability that lifts delivery.',
  },
  {
    n: '04',
    title: 'Strengthen contract governance',
    body: 'Reduce disputes and enhance contractual outcomes across the board.',
  },
  {
    n: '05',
    title: 'Deliver transparency',
    body: 'Transparent processes that build stakeholder trust and confidence.',
  },
]

export function ValueProps() {
  return (
    <section
      id="value"
      className="relative mx-auto max-w-6xl scroll-mt-24 px-5 py-16 sm:px-8 sm:py-24 lg:py-28"
    >
      <Reveal>
        <Eyebrow>What we deliver</Eyebrow>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 className="mt-5 max-w-3xl font-display text-[1.85rem] font-bold leading-[1.12] tracking-tight text-mist-50 sm:text-4xl lg:text-[2.9rem] lg:leading-[1.06]">
          Five outcomes we&apos;re <span className="text-flow">accountable</span> for
        </h2>
      </Reveal>

      <div className="mt-10 border-t border-line sm:mt-12 lg:mt-16 lg:grid lg:grid-cols-5 lg:gap-7 lg:border-t-0">
        {outcomes.map((o, i) => (
          <Reveal
            key={o.n}
            delay={i * 0.06}
            className="border-b border-line py-5 sm:py-6 lg:border-b-0 lg:py-0"
          >
            <div className="md:grid md:grid-cols-[70px_minmax(0,1fr)] md:items-start md:gap-x-6 lg:block">
              <div className="text-flow font-display text-[42px] font-extrabold leading-none md:row-span-2 md:text-[46px] lg:row-span-1 lg:text-[56px]">
                {o.n}
              </div>
              <h3 className="mt-3 font-display text-lg font-semibold leading-tight text-mist-50 md:mt-0 lg:mt-4 lg:min-h-[2.6rem] lg:text-[1.05rem]">
                {o.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-mist-400 lg:mt-2.5 lg:text-[0.85rem]">
                {o.body}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
