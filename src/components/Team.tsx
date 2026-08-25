import { useState } from 'react'
import { founders, type Founder } from '../data/site'
import { Reveal, Eyebrow } from './primitives'

export function Team() {
  return (
    <section id="team" className="relative scroll-mt-24 py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="text-left lg:text-center">
          <Reveal>
            <div className="lg:flex lg:justify-center">
              <Eyebrow>The founders</Eyebrow>
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-5 font-display text-[2rem] font-bold leading-[1.08] tracking-tight text-mist-50 sm:text-4xl lg:text-[2.9rem]">
              Led by people who&apos;ve <span className="text-flow-400">run the chain</span>
            </h2>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 sm:mt-14 lg:mt-16 lg:grid-cols-2">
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

  const nameBlock = (
    <div>
      <h3 className="font-display text-lg font-semibold text-mist-50 sm:text-[1.35rem]">
        {founder.name}
      </h3>
      <div className="mt-1 text-sm text-flow-300">{founder.role}</div>
    </div>
  )

  return (
    <div className="lift-flow group flex h-full flex-col rounded-2xl glass p-6 sm:flex-row sm:gap-7 sm:p-8">
      {/* Mobile: portrait + name in a header row · Desktop: portrait beside all content */}
      <div className="flex items-center gap-4 sm:block">
        <div className="relative h-[104px] w-20 shrink-0 overflow-hidden rounded-xl ring-1 ring-line sm:h-[168px] sm:w-[132px] lg:h-[190px] lg:w-[150px]">
          {imgOk ? (
            <img
              src={founder.photo}
              alt={`Portrait of ${founder.name}`}
              onError={() => setImgOk(false)}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-flow-500/30 to-cyan/15 font-display text-2xl font-bold text-mist-50">
              {initials}
            </div>
          )}
        </div>
        <div className="sm:hidden">{nameBlock}</div>
      </div>

      <div className="mt-5 flex min-w-0 flex-1 flex-col sm:mt-0">
        <div className="hidden sm:block">{nameBlock}</div>
        <p className="text-sm leading-relaxed text-mist-300 sm:mt-5 sm:leading-[1.7]">
          {founder.bio}
        </p>
        <div className="mt-5 flex flex-wrap gap-2 sm:mt-auto sm:pt-5">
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
    </div>
  )
}
