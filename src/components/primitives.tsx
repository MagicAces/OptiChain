import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useReducedMotion,
  animate,
} from 'motion/react'
import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type MouseEvent,
} from 'react'

/* --------------------------------- Logo --------------------------------- */
export function Logo({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="logo-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#34e5b0" />
          <stop offset="0.55" stopColor="#10b981" />
          <stop offset="1" stopColor="#22d3ee" />
        </linearGradient>
      </defs>
      <g
        fill="none"
        stroke="url(#logo-g)"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="20" cy="20" r="7" />
        <circle cx="44" cy="44" r="7" />
        <path d="M25 25 L39 39" />
        <path d="M44 20 h-9 a6 6 0 0 0 -6 6 v0" />
      </g>
      <circle cx="44" cy="20" r="4.5" fill="#f5b841" />
    </svg>
  )
}

export function Wordmark({ onClick }: { onClick?: () => void }) {
  return (
    <a
      href="#top"
      onClick={onClick}
      className="group flex items-center gap-2.5"
      aria-label="OptiChain Consulting — home"
    >
      <Logo className="h-9 w-9 transition-transform duration-500 group-hover:rotate-[8deg]" />
      <span className="font-display text-[1.35rem] font-bold leading-none tracking-tight text-mist-50">
        Opti<span className="text-flow">Chain</span>
      </span>
    </a>
  )
}

/* ------------------------------- Reveal --------------------------------- */
type RevealProps = {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
  once?: boolean
}
export function Reveal({
  children,
  className = '',
  delay = 0,
  y = 26,
  once = true,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once, margin: '-12% 0px -12% 0px' })
  const reduce = useReducedMotion()
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}

/* ------------------------------ Counter --------------------------------- */
export function Counter({
  to,
  prefix = '',
  suffix = '',
  duration = 1.8,
}: {
  to: number
  prefix?: string
  suffix?: string
  duration?: number
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-20%' })
  const reduce = useReducedMotion()
  const [val, setVal] = useState(0)

  useEffect(() => {
    if (!inView) return
    if (reduce) {
      setVal(to)
      return
    }
    const controls = animate(0, to, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setVal(v),
    })
    return () => controls.stop()
  }, [inView, to, duration, reduce])

  return (
    <span ref={ref}>
      {prefix}
      {Math.round(val)}
      {suffix}
    </span>
  )
}

/* --------------------------- Magnetic Button ---------------------------- */
type MagneticProps = {
  children: ReactNode
  href?: string
  onClick?: () => void
  variant?: 'primary' | 'ghost'
  className?: string
}
export function MagneticButton({
  children,
  href = '#',
  onClick,
  variant = 'primary',
  className = '',
}: MagneticProps) {
  const ref = useRef<HTMLAnchorElement>(null)
  const reduce = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 220, damping: 18 })
  const sy = useSpring(y, { stiffness: 220, damping: 18 })

  function onMove(e: MouseEvent) {
    if (reduce || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    x.set((e.clientX - (r.left + r.width / 2)) * 0.28)
    y.set((e.clientY - (r.top + r.height / 2)) * 0.28)
  }
  function reset() {
    x.set(0)
    y.set(0)
  }

  const base =
    'relative inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 cursor-pointer will-change-transform'
  const styles =
    variant === 'primary'
      ? 'text-onaccent bg-gradient-to-r from-flow-400 to-cyan shadow-[0_10px_34px_-12px_rgba(34,211,238,0.6)] hover:shadow-[0_14px_40px_-10px_rgba(34,211,238,0.7)]'
      : 'text-mist-100 glass hover:border-line-strong'

  return (
    <motion.a
      ref={ref}
      href={href}
      onClick={onClick}
      onMouseMove={onMove}
      onMouseLeave={reset}
      style={{ x: sx, y: sy }}
      className={`${base} ${styles} ${className}`}
    >
      {children}
    </motion.a>
  )
}

/* ----------------------------- Section Glow ----------------------------- */
/** Soft, low-opacity aurora anchored inside a section — carries the hero's
 *  vibrancy through the page so sections feel like one system. */
export function SectionGlow({
  className = '',
  tone = 'flow',
}: {
  className?: string
  tone?: 'flow' | 'cyan' | 'gold'
}) {
  const color =
    tone === 'gold'
      ? 'bg-gold-500/10'
      : tone === 'cyan'
        ? 'bg-cyan/10'
        : 'bg-flow-500/12'
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute -z-10 h-[30rem] w-[30rem] rounded-full blur-[120px] ${color} ${className}`}
    />
  )
}

/* --------------------------- Section Heading ---------------------------- */
export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2.5 font-mono text-[0.7rem] font-medium uppercase tracking-[0.28em] text-flow-400">
      <span className="h-px w-6 bg-flow-500/60" />
      {children}
    </span>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = 'center',
}: {
  eyebrow: string
  title: ReactNode
  intro?: ReactNode
  align?: 'center' | 'left'
}) {
  const alignment =
    align === 'center' ? 'items-center text-center mx-auto' : 'items-start text-left'
  return (
    <div className={`flex max-w-2xl flex-col gap-5 ${alignment}`}>
      <Reveal>
        <Eyebrow>{eyebrow}</Eyebrow>
      </Reveal>
      <Reveal delay={0.06}>
        <h2 className="text-balance text-4xl font-bold sm:text-5xl">{title}</h2>
      </Reveal>
      {intro && (
        <Reveal delay={0.12}>
          <p className="text-pretty text-base leading-relaxed text-mist-400 sm:text-lg">
            {intro}
          </p>
        </Reveal>
      )}
    </div>
  )
}
