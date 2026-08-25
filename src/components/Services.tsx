import { services, type Service } from '../data/site'
import { Reveal, Eyebrow } from './primitives'

export function Services() {
  return (
    <section
      id="services"
      className="relative mx-auto max-w-6xl scroll-mt-24 px-5 py-16 sm:px-8 sm:py-24 lg:py-28"
    >
      <Reveal>
        <Eyebrow>What we do</Eyebrow>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 className="mt-5 font-display text-[2rem] font-bold leading-[1.08] tracking-tight text-mist-50 sm:text-4xl lg:text-[2.9rem]">
          Four practices that move the <span className="text-flow-400">whole chain</span>
        </h2>
      </Reveal>
      <Reveal delay={0.1}>
        <p className="mt-5 max-w-xl leading-relaxed text-mist-400">
          From first tender to full compliance, we partner with your team to streamline
          procurement, sharpen contracting, and build lasting local capability.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-4 sm:mt-14 sm:grid-cols-2 lg:mt-16 lg:gap-5">
        {services.map((s, i) => (
          <Reveal key={s.title} delay={(i % 2) * 0.08} className="h-full">
            <ServiceCard service={s} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function ServiceCard({ service }: { service: Service }) {
  const Icon = service.icon
  return (
    <div className="lift-flow group flex h-full flex-col rounded-2xl glass p-7 transition-all duration-500 hover:-translate-y-1.5 sm:p-8">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-flow-500/25 to-cyan/10 ring-1 ring-inset ring-line">
        <Icon className="h-6 w-6 text-flow-300" strokeWidth={1.75} />
      </div>
      <h3 className="mt-6 font-display text-xl font-semibold text-mist-50">{service.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-mist-400">{service.blurb}</p>
    </div>
  )
}
