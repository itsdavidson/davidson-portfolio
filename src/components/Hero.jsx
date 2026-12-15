import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion'
import { ArrowRight, Download, Mail } from 'lucide-react'
import { Linkedin, Github } from './brands'
import { profile } from '../data/content'
import { Magnetic } from './ui'

const rise = { hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0 } }
const roles = ['Full Stack Developer', 'MERN Stack Developer', 'Backend Developer']

function Typed() {
  const [i, setI] = useState(0), [n, setN] = useState(0), [del, setDel] = useState(false), reduce = useReducedMotion()
  useEffect(() => {
    if (reduce) return
    const word = roles[i]
    const t = setTimeout(() => {
      if (!del && n < word.length) setN(n + 1)
      else if (!del) setDel(true)
      else if (n > 0) setN(n - 1)
      else { setDel(false); setI((i + 1) % roles.length) }
    }, !del && n === word.length ? 1600 : del ? 35 : 70)
    return () => clearTimeout(t)
  }, [n, del, i, reduce])
  return <span aria-label={roles[0]}>{reduce ? roles[0] : roles[i].slice(0, n)}<span className="caret">|</span></span>
}

export default function Hero() {
  const mx = useSpring(useMotionValue(0)), my = useSpring(useMotionValue(0)), reduce = useReducedMotion()
  const x = useTransform(mx, v => v * 24), y = useTransform(my, v => v * 24)
  return (
    <div className="relative overflow-x-clip">
      <pre aria-hidden className="pointer-events-none absolute left-5 top-32 hidden text-[11px] leading-5 text-zinc-500/70 2xl:block">{`const developer = {
  name: 'Davidson M',
  role: 'Full Stack Developer',
  passion: 'Building modern
    web experiences',
  skills: ['React', 'Node',
    'MongoDB', 'Flask'],
};`}</pre>
      <section id="home" className="mx-auto grid max-w-6xl items-center gap-14 px-5 pt-28 pb-16 lg:min-h-svh lg:grid-cols-[1.1fr_.9fr]"
        onPointerMove={e => { if (reduce || e.pointerType !== 'mouse') return; mx.set(e.clientX / innerWidth - 0.5); my.set(e.clientY / innerHeight - 0.5) }}>
        <motion.div initial="hidden" animate="show" transition={{ staggerChildren: 0.12, delayChildren: 1.1 }}>
          <motion.p variants={rise} className="mb-3 text-xl text-white"><span className="inline-block origin-[70%_70%] animate-[wave_2.2s_ease-in-out_infinite]">👋</span> Hello, I'm</motion.p>
          <h1 aria-label="Davidson M" className="font-display font-bold leading-[0.95] text-[clamp(2.2rem,12vw,7rem)] lg:text-[clamp(4rem,7.5vw,6.5rem)]">
            <span aria-hidden className="block whitespace-nowrap">
              {[...'DAVIDSON'].map((c, j) => <motion.span key={j} className="inline-block text-white" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2 + j * 0.06 }}>{c}</motion.span>)}
              <motion.span className="ml-3 inline-block text-orange-500" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.75 }}>M</motion.span>
            </span>
          </h1>
          <motion.p variants={rise} className="mt-5 min-h-8 font-display text-xl tracking-[0.25em] text-white sm:text-2xl"><Typed /></motion.p>
          <motion.p variants={rise} className="mt-4 max-w-md text-lg">I build modern web applications, intelligent systems and creative digital experiences.</motion.p>
          <motion.div variants={rise} className="mt-8 flex flex-wrap gap-3">
            <Magnetic primary href="#projects">Explore My Work <ArrowRight size={18} /></Magnetic>
            <Magnetic href={profile.resume} download="Davidson_Resume_2026.pdf">Download Resume <Download size={18} /></Magnetic>
            <Magnetic href="#contact">Contact Me <Mail size={18} /></Magnetic>
          </motion.div>
          <motion.div variants={rise} className="mt-8 flex items-center gap-4 text-xs tracking-widest text-zinc-400">FIND ME ON
            {[[profile.linkedin, Linkedin, 'LinkedIn'], [profile.github, Github, 'GitHub'], [profile.email && `mailto:${profile.email}`, Mail, 'Email']].map(([h, I, l]) => h && <a key={l} href={h} aria-label={l} target={h.startsWith('mailto') ? undefined : '_blank'} rel="noreferrer" className="grid h-9 w-9 place-items-center rounded-full border border-zinc-700 text-white transition hover:-translate-y-1 hover:border-orange-500 hover:text-orange-400"><I size={16} /></a>)}
          </motion.div>
        </motion.div>
        <div className="relative mx-auto w-full max-w-sm lg:max-w-md">
          <div aria-hidden className="absolute -right-6 -top-6 h-[85%] w-[70%] bg-orange-600 [clip-path:polygon(35%_0,100%_0,60%_100%,0_100%)]" />
          <div aria-hidden className="absolute -left-10 top-10 h-[90%] w-[90%] rounded-full border-l-2 border-t-2 border-orange-500/50" />
          <motion.div style={{ x, y }} className="relative">
            <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}>
              <div className="rounded-3xl bg-orange-500 p-[3px] shadow-[0_20px_50px_#000a]"><div className="overflow-hidden rounded-[1.4rem] bg-black"><img src={profile.photo} alt="Davidson M smiling, in a white shirt" width="1100" height="1100" className="aspect-[4/5] w-full object-cover object-top transition-transform duration-700 hover:scale-105" /></div></div>
              <div className="absolute -bottom-5 -right-3 rounded-2xl border border-orange-500/60 bg-black px-5 py-3 sm:-right-6"><p className="font-display text-3xl font-bold text-white">BCA <span className="text-orange-500">'26</span></p><p className="text-[11px] tracking-widest text-zinc-400">GRADUATE · MSc ONGOING</p></div>
            </motion.div>
          </motion.div>
          <ul className="relative mt-10 flex flex-wrap justify-center gap-2">
            {['MERN Stack Developer', 'Creative Problem Solver', 'AI Enthusiast'].map((t, i) => (
              <motion.li key={t} animate={{ y: [0, -6, 0] }} transition={{ duration: 4, delay: i * 0.7, repeat: Infinity }} className="glass px-4 py-2 text-sm text-white">{t}</motion.li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  )
}
