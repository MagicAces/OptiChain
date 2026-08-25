import { ArrowUpRight, ArrowUp, Mail, MapPin } from 'lucide-react'
import { nav, site } from '../data/site'
import { Logo } from './primitives'

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="relative overflow-hidden border-t border-line bg-ink-950">
      {/* top accent hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-flow-500/50 to-transparent"
      />
      {/* atmosphere — grid + soft flow glow (signature motif) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid-bg opacity-50 [mask-image:radial-gradient(120%_75%_at_50%_0%,#000,transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-44 left-1/2 h-80 w-[44rem] -translate-x-1/2 rounded-full bg-flow-500/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl px-5 pt-16 sm:px-8 sm:pt-20 lg:pt-24">
        <div className="grid gap-10 sm:grid-cols-2 sm:gap-12 lg:grid-cols-[1.7fr_1fr_1fr]">
          {/* Brand + mini CTA */}
          <div className="max-w-sm sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2.5">
              <Logo className="h-9 w-9" />
              <span className="font-display text-xl font-bold text-mist-50">
                Opti<span className="text-flow">Chain</span>
              </span>
            </div>
            <p className="mt-5 text-pretty leading-relaxed text-mist-400">
              Procurement and supply chain advisory for organizations that want greater
              value, efficiency, and accountability.
            </p>
            <a
              href="#contact"
              className="mt-6 inline-flex items-center gap-1.5 rounded-full border border-line-strong px-5 py-2.5 text-sm font-medium text-mist-100 transition-colors duration-300 hover:border-flow-500/40 hover:text-flow-300"
            >
              Book a consultation
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          {/* Navigate */}
          <div>
            <h4 className="font-mono text-[0.7rem] uppercase tracking-[0.22em] text-mist-500">
              Navigate
            </h4>
            <ul className="mt-5 space-y-3">
              {nav.map((n) => (
                <li key={n.href}>
                  <a
                    href={n.href}
                    className="text-sm text-mist-400 transition-colors duration-200 hover:text-flow-300"
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Get in touch */}
          <div>
            <h4 className="font-mono text-[0.7rem] uppercase tracking-[0.22em] text-mist-500">
              Get in touch
            </h4>
            <ul className="mt-5 space-y-4">
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-start gap-3 text-sm text-mist-400 transition-colors duration-200 hover:text-flow-300"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-flow-400" />
                  <span className="break-all">{site.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-mist-400">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                {site.location}
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-line pt-7 sm:mt-16 sm:flex-row">
          <p className="text-xs text-mist-500">
            © {year} {site.full}. All rights reserved.
          </p>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 text-xs text-mist-500 transition-colors duration-200 hover:text-flow-300"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Oversized brand watermark — editorial anchor, scales per viewport */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative mt-6 select-none overflow-hidden sm:mt-10"
      >
        <div className="translate-y-[24%] text-center font-display text-[19vw] font-extrabold leading-none tracking-tighter text-mist-50/[0.045]">
          Opti<span className="text-flow-500/10">Chain</span>
        </div>
      </div>
    </footer>
  )
}
