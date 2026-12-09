import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion'
import { profile } from '../data/content'

export async function downloadResume() {
  try {
    const blob = await (await fetch(profile.resume)).blob(), url = URL.createObjectURL(blob), a = document.createElement('a')
    a.href = url; a.download = 'Davidson_Resume_2026.pdf'; document.body.appendChild(a); a.click(); a.remove()
    setTimeout(() => URL.revokeObjectURL(url), 2000)
  } catch { window.open(profile.resume, '_blank') }
}


export const Reveal = ({ children, delay = 0, className = '' }) => (
  <motion.div className={className} initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.6, delay }}>{children}</motion.div>
)

export const Section = ({ id, title, children }) => (
  <section id={id} className="mx-auto max-w-6xl px-5 py-20 md:py-28">
    <Reveal className="mb-12"><h2 className="font-display text-3xl md:text-5xl font-bold text-white">{title}</h2><motion.span initial={{ width: 0 }} whileInView={{ width: 96 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.2 }} className="mt-4 block h-1 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400" /></Reveal>
    {children}
  </section>
)

export function Magnetic({ children, primary, className = '', ...props }) {
  const x = useSpring(useMotionValue(0)), y = useSpring(useMotionValue(0)), reduce = useReducedMotion()
  const Tag = props.href ? motion.a : motion.button
  return (
    <Tag {...props} style={{ x, y }}
      onPointerMove={e => { if (reduce || e.pointerType !== 'mouse') return; const r = e.currentTarget.getBoundingClientRect(); x.set((e.clientX - r.left - r.width / 2) * 0.2); y.set((e.clientY - r.top - r.height / 2) * 0.3) }}
      onPointerLeave={() => { x.set(0); y.set(0) }}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-semibold ${primary ? 'bg-linear-to-r from-indigo-500 via-violet-500 to-cyan-500 text-white shadow-[0_8px_30px_#6366f155]' : 'border border-zinc-700 text-white hover:border-cyan-400'} ${className}`}>
      {children}
    </Tag>
  )
}

// A link that stays visibly disabled until a real URL is filled in.
export const Link = ({ href, icon: Icon, label, missing }) => href
  ? <a href={href} target={href.startsWith('mailto') ? undefined : '_blank'} rel="noreferrer" className="inline-flex items-center gap-2 hover:text-white"><Icon size={18} />{label}</a>
  : <span className="inline-flex items-center gap-2 text-zinc-500"><Icon size={18} />{missing}</span>
