import { useState } from 'react'
import { Mail } from 'lucide-react'
import { founders, site, type Founder } from '../data/site'
import { Reveal, SectionHeading, SectionGlow } from './primitives'

export function Team() {
  return (
    <section
      id="team"
      className="relative scroll-mt-24 overflow-hidden border-y border-line bg-ink-900/30 py-20 sm:py-28"
    >
      <SectionGlow className="left-1/2 top-16 -translate-x-1/2" />

      <div className="relative mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="The founders"
          title={
            <>
              Led by people who&apos;ve <span className="text-flow">run the chain</span>
            </>
          }
          intro="OptiChain was founded by seasoned supply chain professionals who built their careers inside the world's leading energy operators."
        />

        <div className="mx-auto mt-12 grid max-w-4xl gap-5 sm:mt-16 sm:grid-cols-2">
          {founders.map((f, i) => (
            <Reveal key={f.name} delay={i * 0.1} className="h-full">
              <FounderCard founder={f} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function FounderCard({ founder }: { founder: Founder }) {
  const [imgOk, setImgOk] = useState(true)
  const initials = founder.name
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')

  return (
    <div className="ring-gradient lift-flow group flex h-full flex-col rounded-2xl glass p-6 transition-all duration-500 hover:-translate-y-1.5 sm:p-7">
      <div className="flex items-center gap-5">
        <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl ring-1 ring-line sm:h-24 sm:w-24">
          {imgOk ? (
            <img
              src={founder.photo}
              alt={`Portrait of ${founder.name}`}
              onError={() => setImgOk(false)}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-flow-500/30 to-cyan/15 font-display text-2xl font-bold text-mist-50">
              {initials}
            </div>
          )}
        </div>

        <div className="min-w-0">
          <h3 className="font-display text-lg font-semibold text-mist-50 sm:text-xl">
            {founder.name}
          </h3>
          <p className="mt-1 text-sm text-flow-300">{founder.role}</p>
          <a
            href={`mailto:${site.email}`}
            aria-label={`Email ${founder.name}`}
            className="mt-3 inline-flex h-9 items-center gap-2 rounded-lg border border-line bg-fill px-3 text-xs text-mist-300 transition-colors hover:border-flow-500/40 hover:text-flow-300"
          >
            <Mail className="h-3.5 w-3.5" />
            Contact
          </a>
        </div>
      </div>

      <p className="mt-6 text-sm leading-relaxed text-mist-300">{founder.bio}</p>

      <div className="mt-7 flex flex-wrap gap-2 border-t border-line pt-6">
        {founder.companies.map((c) => (
          <span
            key={c}
            className="rounded-full border border-line bg-fill px-3 py-1 font-mono text-[0.68rem] text-mist-400"
          >
            {c}
          </span>
        ))}
      </div>
    </div>
  )
}
