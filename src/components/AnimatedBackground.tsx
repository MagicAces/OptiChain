import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'motion/react'

/**
 * Signature hero backdrop: drifting aurora blobs + a live canvas network of
 * nodes and flowing packets — a nod to a moving, connected supply chain.
 * Fully self-contained, pauses when offscreen, and respects reduced-motion.
 */
export function AnimatedBackground({ theme = 'dark' }: { theme?: 'dark' | 'light' }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (reduce) return
    // Theme-aware palette for the network canvas.
    const palette =
      theme === 'light'
        ? { link: '11, 143, 105', node: 'rgba(20, 33, 58, 0.32)', packet: '8, 145, 178' }
        : { link: '52, 229, 176', node: 'rgba(199, 213, 230, 0.55)', packet: '34, 211, 238' }
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let raf = 0
    let w = 0
    let h = 0
    let dpr = Math.min(window.devicePixelRatio || 1, 2)

    type Node = { x: number; y: number; vx: number; vy: number; r: number }
    let nodes: Node[] = []
    type Packet = { a: number; b: number; t: number; speed: number }
    let packets: Packet[] = []

    function build() {
      const count = Math.min(52, Math.floor((w * h) / 26000))
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.16,
        vy: (Math.random() - 0.5) * 0.16,
        r: Math.random() * 1.6 + 0.7,
      }))
      packets = Array.from({ length: Math.floor(count / 3) }, () => spawn())
    }

    function spawn(): Packet {
      const a = Math.floor(Math.random() * nodes.length)
      let b = Math.floor(Math.random() * nodes.length)
      if (b === a) b = (b + 1) % nodes.length
      return { a, b, t: Math.random(), speed: Math.random() * 0.006 + 0.0025 }
    }

    function resize() {
      const parent = canvas!.parentElement
      if (!parent) return
      w = parent.clientWidth
      h = parent.clientHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas!.width = w * dpr
      canvas!.height = h * dpr
      canvas!.style.width = w + 'px'
      canvas!.style.height = h + 'px'
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0)
      build()
    }

    const LINK = 148

    function frame() {
      ctx!.clearRect(0, 0, w, h)

      for (const n of nodes) {
        n.x += n.vx
        n.y += n.vy
        if (n.x < 0 || n.x > w) n.vx *= -1
        if (n.y < 0 || n.y > h) n.vy *= -1
      }

      // links
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i]
          const b = nodes[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const dist = Math.hypot(dx, dy)
          if (dist < LINK) {
            const o = (1 - dist / LINK) * 0.5
            ctx!.strokeStyle = `rgba(${palette.link}, ${o * 0.5})`
            ctx!.lineWidth = 1
            ctx!.beginPath()
            ctx!.moveTo(a.x, a.y)
            ctx!.lineTo(b.x, b.y)
            ctx!.stroke()
          }
        }
      }

      // nodes
      for (const n of nodes) {
        ctx!.beginPath()
        ctx!.arc(n.x, n.y, n.r, 0, Math.PI * 2)
        ctx!.fillStyle = palette.node
        ctx!.fill()
      }

      // flowing packets
      for (const p of packets) {
        p.t += p.speed
        if (p.t >= 1) {
          Object.assign(p, spawn())
          continue
        }
        const a = nodes[p.a]
        const b = nodes[p.b]
        if (!a || !b) {
          Object.assign(p, spawn())
          continue
        }
        const x = a.x + (b.x - a.x) * p.t
        const y = a.y + (b.y - a.y) * p.t
        const grd = ctx!.createRadialGradient(x, y, 0, x, y, 6)
        grd.addColorStop(0, `rgba(${palette.packet}, 0.95)`)
        grd.addColorStop(1, `rgba(${palette.packet}, 0)`)
        ctx!.fillStyle = grd
        ctx!.beginPath()
        ctx!.arc(x, y, 6, 0, Math.PI * 2)
        ctx!.fill()
      }

      raf = requestAnimationFrame(frame)
    }

    resize()
    frame()
    window.addEventListener('resize', resize)

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!raf) frame()
        } else {
          cancelAnimationFrame(raf)
          raf = 0
        }
      },
      { threshold: 0 },
    )
    io.observe(canvas)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      io.disconnect()
    }
  }, [reduce, theme])

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Aurora blobs (dimmed in light theme via --aurora-opacity) */}
      <div className="absolute inset-0" style={{ opacity: 'var(--aurora-opacity)' }}>
        <div className="absolute -left-[10%] -top-[20%] h-[45rem] w-[45rem] rounded-full bg-flow-500/25 blur-[120px] animate-aurora" />
        <div
          className="absolute -right-[8%] top-[6%] h-[38rem] w-[38rem] rounded-full bg-cyan/20 blur-[120px] animate-aurora"
          style={{ animationDelay: '-7s' }}
        />
        <div
          className="absolute bottom-[-18%] left-[24%] h-[34rem] w-[34rem] rounded-full bg-gold-500/12 blur-[130px] animate-aurora"
          style={{ animationDelay: '-13s' }}
        />
      </div>
      {/* Grid + network */}
      <div className="absolute inset-0 grid-bg mask-fade-b" />
      <canvas ref={canvasRef} className="absolute inset-0 opacity-70" />
      {/* Vignette to seat content */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,var(--color-ink-950)_92%)]" />
    </div>
  )
}
