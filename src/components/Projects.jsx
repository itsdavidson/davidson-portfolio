import { useState } from 'react'
import { Github } from './brands'
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion'
import { ExternalLink, ChevronDown } from 'lucide-react'
import { projects } from '../data/content'
import { Reveal, Link } from './ui'
import Cover from './Covers'

function Card({ p, i }) {
  const rx = useSpring(useMotionValue(0)), ry = useSpring(useMotionValue(0)), reduce = useReducedMotion()
  const [open, setOpen] = useState(false)
  return (
    <motion.article style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000 }} className="glass group flex h-full flex-col overflow-hidden"
      onPointerMove={e => { if (reduce || e.pointerType !== 'mouse') return; const r = e.currentTarget.getBoundingClientRect(); ry.set(((e.clientX - r.left) / r.width - 0.5) * 6); rx.set(-((e.clientY - r.top) / r.height - 0.5) * 6) }}
      onPointerLeave={() => { rx.set(0); ry.set(0) }}>
      <div className="relative aspect-square overflow-hidden">
        <div className="h-full w-full transition-transform duration-700 group-hover:scale-105">
          {p.image ? <img src={p.image} alt={`${p.title} screenshot`} loading="lazy" className="h-full w-full object-cover" /> : <Cover kind={p.icon} />}
        </div>
        <span className="absolute left-4 top-4 rounded-full bg-black/60 px-3 py-1 font-display text-xs text-amber-200 backdrop-blur">0{i + 1}</span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        {p.period && <p className="text-xs uppercase tracking-widest text-zinc-500">{p.period}</p>}
        <h3 className="mt-1 font-display text-2xl font-bold text-white">{p.title}</h3>
        <p className="mt-3 text-[15px] leading-relaxed">{p.text}</p>
        <ul className="mt-4 flex flex-wrap gap-2">{p.tech.map(t => <li key={t} className="rounded-full border border-orange-400/30 bg-orange-400/10 px-3 py-1 text-xs text-orange-100">{t}</li>)}</ul>
        {open && <div className="mt-4 text-sm">{p.features.length > 0 ? <ul className="grid gap-1 sm:grid-cols-2">{p.features.map(f => <li key={f} className="flex gap-2"><span className="text-amber-300">▹</span>{f}</li>)}</ul> : <p>More details coming soon.</p>}{p.demo && <a className="mt-3 inline-flex gap-2 underline" href={p.demo} target="_blank" rel="noreferrer">Live demo</a>}</div>}
        <div className="mt-auto flex flex-wrap items-center gap-5 pt-6">
          <button onClick={() => setOpen(!open)} aria-expanded={open} className="inline-flex items-center gap-2 font-semibold text-white"><ChevronDown size={18} className={`transition-transform ${open ? 'rotate-180' : ''}`} />{open ? 'Hide Details' : 'View Project'}</button>
          <Link href={p.github} icon={Github} label="GitHub" missing="GitHub link not added" />
        </div>
      </div>
    </motion.article>
  )
}

export default () => <div className="grid gap-8 md:grid-cols-2">{projects.map((p, i) => <Reveal key={p.title} delay={(i % 2) * 0.1} className="h-full"><Card p={p} i={i} /></Reveal>)}</div>
