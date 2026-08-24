import { motion, useScroll, useSpring } from 'motion/react'
import { useTheme } from './components/theme'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { Heritage } from './components/Heritage'
import { Stats } from './components/Stats'
import { Services } from './components/Services'
import { About } from './components/About'
import { ValueProps } from './components/ValueProps'
import { Process } from './components/Process'
import { Team } from './components/Team'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'

export default function App() {
  const { theme, toggle } = useTheme()
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  })

  return (
    <div className="relative min-h-dvh">
      {/* Scroll progress */}
      <motion.div
        style={{ scaleX }}
        className="fixed inset-x-0 top-0 z-[70] h-0.5 origin-left bg-gradient-to-r from-flow-400 via-cyan to-gold-400"
      />

      <Navbar theme={theme} onToggleTheme={toggle} />

      <main>
        <Hero theme={theme} />
        <Heritage />
        <Stats />
        <Services />
        <About />
        <ValueProps />
        <Process />
        <Team />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}
