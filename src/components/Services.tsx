import { Check } from 'lucide-react'
import { services, type Service } from '../data/site'
import { Reveal, SectionHeading, SectionGlow } from './primitives'

export function Services() {
  return (
    <section
      id="services"
      className="relative mx-auto max-w-6xl scroll-mt-24 overflow-hidden px-5 py-20 sm:py-28"
    >
      <SectionGlow className="left-1/2 top-24 -translate-x-1/2" />

      <SectionHeading
        eyebrow="What we do"
        title={
          <>
            Four practices that move the <span className="text-flow">whole chain</span>
          </>
        }
        intro="From first tender to full compliance, we partner with your team to streamline procurement, sharpen contracting, and build lasting local capability."
      />

      <div className="relative mt-12 grid gap-4 sm:mt-16 sm:grid-cols-2">
        {services.map((s, i) => (
          <Reveal key={s.title} delay={(i % 2) * 0.08} className="h-full">
            <ServiceCard service={s} index={i} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function ServiceCard({ service, index }: { service: Service; index: number }) {
  const Icon = service.icon
  return (
    <div className="ring-gradient lift-flow group flex h-full flex-col rounded-2xl glass p-6 transition-all duration-500 hover:-translate-y-1.5 sm:p-8">
      <div className="flex items-start justify-between">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-flow-500/25 to-cyan/10 ring-1 ring-inset ring-line">
          <Icon className="h-6 w-6 text-flow-300" strokeWidth={1.75} />
        </div>
        <span className="font-display text-4xl font-bold leading-none text-line transition-colors duration-500 group-hover:text-flow-500/20">
          0{index + 1}
        </span>
      </div>

      <h3 className="mt-6 font-display text-xl font-semibold text-mist-50">
        {service.title}
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-mist-400">{service.blurb}</p>

      <ul className="mt-6 space-y-2.5 border-t border-line pt-5">
        {service.points.map((p) => (
          <li key={p} className="flex items-start gap-2.5 text-sm text-mist-300">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-flow-400" strokeWidth={2.5} />
            {p}
          </li>
        ))}
      </ul>
    </div>
  )
}
