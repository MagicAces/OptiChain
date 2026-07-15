import { useState, type FormEvent } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Mail, MapPin, ArrowRight, CheckCircle2, Loader2, AlertCircle } from 'lucide-react'
import { site } from '../data/site'
import { Eyebrow, Reveal } from './primitives'

type Status = 'idle' | 'sending' | 'success' | 'error'

export function Contact() {
  const [status, setStatus] = useState<Status>('idle')
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setStatus('sending')

    // Preferred path: deliver a real email via Web3Forms (no backend needed).
    if (site.web3formsKey) {
      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: site.web3formsKey,
            subject: `New enquiry from ${form.name} — OptiChain website`,
            from_name: form.name,
            name: form.name,
            email: form.email,
            message: form.message,
          }),
        })
        const data = await res.json()
        setStatus(data.success ? 'success' : 'error')
      } catch {
        setStatus('error')
      }
      return
    }

    // Fallback: open the visitor's mail client with a prefilled message.
    const subject = encodeURIComponent(`New enquiry from ${form.name || 'the website'}`)
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name}\n${form.email}`)
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`
    // Give the mail app a beat to open, then confirm.
    setTimeout(() => setStatus('success'), 600)
  }

  function reset() {
    setForm({ name: '', email: '', message: '' })
    setStatus('idle')
  }

  const field =
    'w-full rounded-xl border border-line bg-ink-950/60 px-4 py-3 text-sm text-mist-100 placeholder:text-mist-500 transition-colors duration-200 focus:border-flow-500/50 focus:bg-ink-950 focus:outline-none'

  return (
    <section id="contact" className="relative mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:py-28">
      <div className="ring-gradient relative overflow-hidden rounded-3xl glass-strong p-6 sm:rounded-[2rem] sm:p-12 lg:p-16">
        {/* soft glows for depth — cohesive with the hero */}
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-flow-500/15 blur-[110px]" />
        <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-cyan/12 blur-[110px]" />
        <div className="pointer-events-none absolute inset-0 grid-bg mask-fade-b opacity-40" />

        <div className="relative grid gap-10 lg:grid-cols-2 lg:gap-12">
          {/* Left — pitch + contact details */}
          <div>
            <Reveal>
              <Eyebrow>Let&apos;s talk</Eyebrow>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className="mt-5 text-balance text-3xl font-bold sm:text-5xl">
                Ready to optimize
                <br />
                your <span className="text-flow">supply chain?</span>
              </h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-5 max-w-md text-pretty leading-relaxed text-mist-400">
                Tell us where you want to go. We&apos;ll show you the most efficient,
                compliant path to get there.
              </p>
            </Reveal>

            <div className="mt-8 space-y-3">
              <Reveal delay={0.18}>
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-center gap-4 rounded-2xl glass p-4 transition-colors duration-300 hover:border-flow-500/30"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-flow-500/25 to-cyan/10 ring-1 ring-inset ring-line">
                    <Mail className="h-5 w-5 text-flow-300" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs text-mist-500">Email us</div>
                    <div className="truncate text-sm text-mist-100">{site.email}</div>
                  </div>
                </a>
              </Reveal>
              <Reveal delay={0.24}>
                <div className="flex items-center gap-4 rounded-2xl glass p-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-gold-500/25 to-gold-600/5 ring-1 ring-inset ring-line">
                    <MapPin className="h-5 w-5 text-gold-400" />
                  </div>
                  <div>
                    <div className="text-xs text-mist-500">Find us</div>
                    <div className="text-sm text-mist-100">{site.location}</div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Right — form / success */}
          <Reveal delay={0.1}>
            <AnimatePresence mode="wait">
              {status === 'success' ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex h-full min-h-[22rem] flex-col items-center justify-center rounded-2xl border border-flow-500/25 bg-flow-500/[0.06] p-8 text-center"
                >
                  <CheckCircle2 className="h-12 w-12 text-flow-400" strokeWidth={1.5} />
                  <h3 className="mt-4 font-display text-xl font-semibold text-mist-50">
                    {site.web3formsKey ? 'Message sent' : 'Almost there'}
                  </h3>
                  <p className="mt-2 max-w-xs text-sm text-mist-400">
                    {site.web3formsKey
                      ? "Thanks for reaching out — we'll be in touch shortly."
                      : 'Your email app should have opened with the message ready to send.'}
                  </p>
                  <button
                    onClick={reset}
                    className="mt-6 rounded-full border border-line-strong px-5 py-2.5 text-sm font-medium text-mist-100 transition-colors hover:border-line-strong"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={onSubmit}
                  className="flex flex-col gap-4"
                >
                  <div>
                    <label htmlFor="name" className="mb-1.5 block text-sm text-mist-300">
                      Name
                    </label>
                    <input
                      id="name"
                      required
                      autoComplete="name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Ama Mensah"
                      className={field}
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="mb-1.5 block text-sm text-mist-300">
                      Work email
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      autoComplete="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@company.com"
                      className={field}
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="mb-1.5 block text-sm text-mist-300">
                      How can we help?
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="We're setting up operations in Accra and need procurement support…"
                      className={`${field} resize-none`}
                    />
                  </div>

                  {status === 'error' && (
                    <p className="flex items-center gap-2 text-sm text-red-400">
                      <AlertCircle className="h-4 w-4" />
                      Something went wrong. Please email us directly at {site.email}.
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="group mt-1 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-flow-400 to-cyan px-6 py-3.5 text-sm font-semibold text-onaccent shadow-[0_10px_34px_-12px_rgba(34,211,238,0.6)] transition-all duration-300 hover:-translate-y-0.5 disabled:opacity-70"
                  >
                    {status === 'sending' ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" /> Sending…
                      </>
                    ) : (
                      <>
                        Send message
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </>
                    )}
                  </button>
                  <p className="text-center text-xs text-mist-500">
                    Prefer email? Reach us at{' '}
                    <a href={`mailto:${site.email}`} className="text-flow-400 hover:underline">
                      {site.email}
                    </a>
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
