import { nav, site } from '../data/site'
import { Logo } from './primitives'

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="relative border-t border-line bg-ink-950">
      <div className="mx-auto max-w-6xl px-5 py-14">
        <div className="flex flex-col justify-between gap-10 md:flex-row">
          <div className="max-w-xs">
            <div className="flex items-center gap-2.5">
              <Logo className="h-9 w-9" />
              <span className="font-display text-xl font-bold text-mist-50">
                Opti<span className="text-flow">Chain</span>
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-mist-400">
              {site.tagline}
            </p>
            <p className="mt-4 text-sm text-mist-500">{site.location}</p>
          </div>

          <div className="flex gap-16">
            <div>
              <h4 className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-mist-500">
                Navigate
              </h4>
              <ul className="mt-4 space-y-2.5">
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
            <div>
              <h4 className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-mist-500">
                Contact
              </h4>
              <ul className="mt-4 space-y-2.5">
                <li>
                  <a
                    href={`mailto:${site.email}`}
                    className="text-sm text-mist-400 transition-colors duration-200 hover:text-flow-300"
                  >
                    {site.email}
                  </a>
                </li>
                <li className="text-sm text-mist-400">{site.location}</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-line pt-8 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-mist-500">
            © {year} {site.full}. All rights reserved.
          </p>
          <p className="text-xs text-mist-500">
            Empowering Supply Chains. Enabling Growth.
          </p>
        </div>
      </div>
    </footer>
  )
}
