import { motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight, MapPin, PlayCircle, TrendingUp, PackageCheck } from 'lucide-react'
import { AnimatedBackground } from './AnimatedBackground'
import { MagneticButton } from './primitives'
import { site } from '../data/site'

const headlineWords = ['Empowering', 'Supply', 'Chains.']
const line2 = ['Enabling', 'Growth.']

export function Hero({ theme }: { theme: 'dark' | 'light' }) {
  const reduce = useReducedMotion()

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08, delayChildren: 0.15 } },
  }
  const word = {
    hidden: reduce ? {} : { opacity: 0, y: '0.5em', filter: 'blur(8px)' },
    show: {
      opacity: 1,
      y: '0em',
      filter: 'blur(0px)',
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
    },
  }

  return (
    <section id="top" className="relative isolate overflow-hidden pt-32 sm:pt-40">
      <AnimatedBackground theme={theme} />

      <div className="relative mx-auto flex max-w-6xl flex-col items-center px-5 pb-20 text-center sm:pb-28">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mb-7 inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-xs font-medium text-mist-200"
        >
          <MapPin className="h-3.5 w-3.5 text-flow-400" />
          {site.location}
          <span className="mx-1 h-3 w-px bg-line-strong" />
          <span className="text-mist-400">Supply Chain &amp; Procurement Advisory</span>
        </motion.div>

        <motion.h1
          variants={container}
          initial="hidden"
          animate="show"
          className="max-w-4xl font-display text-5xl font-extrabold leading-[0.98] tracking-tight sm:text-7xl lg:text-[5.4rem]"
        >
          <span className="block">
            {headlineWords.map((w) => (
              <motion.span key={w} variants={word} className="mr-[0.28em] inline-block text-mist-50">
                {w}
              </motion.span>
            ))}
          </span>
          <span className="mt-2 block">
            {line2.map((w) => (
              <motion.span
                key={w}
                variants={word}
                className="mr-[0.28em] inline-block text-gradient animate-shimmer"
              >
                {w}
              </motion.span>
            ))}
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
          className="mt-7 max-w-xl text-pretty text-base leading-relaxed text-mist-300 sm:text-lg"
        >
          We deliver world-class supply chain advisory and procurement consulting —
          helping organizations in Ghana and beyond build efficient, compliant, and
          sustainable supply chains.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="mt-9 flex w-full max-w-xs flex-col items-stretch gap-3 sm:max-w-none sm:flex-row sm:items-center sm:justify-center"
        >
          <MagneticButton href="#services" className="w-full sm:w-auto">
            Explore our services
            <ArrowUpRight className="h-4 w-4" />
          </MagneticButton>
          <MagneticButton href="#contact" variant="ghost" className="w-full sm:w-auto">
            <PlayCircle className="h-4 w-4 text-flow-400" />
            Book a consultation
          </MagneticButton>
        </motion.div>

        {/* Floating stat chips */}
        <div className="pointer-events-none mt-16 hidden w-full max-w-4xl justify-between lg:flex">
          <FloatingChip
            icon={<TrendingUp className="h-4 w-4 text-flow-400" />}
            title="20+ years"
            sub="combined expertise"
            delay={0.9}
            drift={-8}
          />
          <FloatingChip
            icon={<PackageCheck className="h-4 w-4 text-cyan" />}
            title="End-to-end"
            sub="procurement & sourcing"
            delay={1.05}
            drift={10}
          />
          <FloatingChip
            icon={<span className="text-sm">🇬🇭</span>}
            title="Local-content"
            sub="compliance built in"
            delay={1.2}
            drift={-6}
            gold
          />
        </div>
      </div>

      {/* Scroll cue */}
      <div className="relative flex justify-center pb-10">
        <div className="flex h-10 w-6 items-start justify-center rounded-full border border-line-strong p-1.5">
          <span className="h-2 w-1 rounded-full bg-flow-400 animate-bob" />
        </div>
      </div>
    </section>
  )
}

function FloatingChip({
  icon,
  title,
  sub,
  delay,
  drift,
  gold = false,
}: {
  icon: React.ReactNode
  title: string
  sub: string
  delay: number
  drift: number
  gold?: boolean
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      style={{ marginTop: drift }}
      className="animate-float"
    >
      <div
        className={`flex items-center gap-3 rounded-2xl glass px-4 py-3 text-left ring-gradient ${
          gold ? 'shadow-[0_10px_40px_-16px_rgba(245,184,65,0.5)]' : ''
        }`}
      >
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-fill">
          {icon}
        </div>
        <div>
          <div className="font-display text-sm font-semibold text-mist-50">{title}</div>
          <div className="text-xs text-mist-400">{sub}</div>
        </div>
      </div>
    </motion.div>
  )
}
