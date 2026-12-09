import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion'
import { ArrowRight, Download, Mail } from 'lucide-react'
import { profile } from '../data/content'
import { Magnetic, downloadResume } from './ui'

const rise = { hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0 } }

export default function Hero() {
  const mx = useSpring(useMotionValue(0)), my = useSpring(useMotionValue(0)), reduce = useReducedMotion()
  const x = useTransform(mx, v => v * 24), y = useTransform(my, v => v * 24)
  return (
    <div className="overflow-x-clip"><section id="home" className="mx-auto grid max-w-6xl items-center gap-14 px-5 pt-28 pb-16 lg:min-h-svh lg:grid-cols-[1.15fr_.85fr]"
      onPointerMove={e => { if (reduce || e.pointerType !== 'mouse') return; mx.set(e.clientX / innerWidth - 0.5); my.set(e.clientY / innerHeight - 0.5) }}>
      <motion.div initial="hidden" animate="show" transition={{ staggerChildren: 0.12, delayChildren: 1.1 }}>
        <motion.p variants={rise} className="mb-3 tracking-[0.3em] text-sm text-violet-300">HELLO, I'M</motion.p>
        <h1 aria-label="Davidson M" className="font-display font-bold text-white leading-[0.95] text-[clamp(3rem,15vw,7.5rem)] lg:text-[clamp(4rem,8vw,7rem)]">
          {['DAVIDSON', 'M'].map((w, i) => (
            <span key={w} aria-hidden className="block">
              {[...w].map((c, j) => <motion.span key={j} className={`inline-block ${i ? 'text-violet-400' : ''}`} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2 + (i * 8 + j) * 0.06 }}>{c}</motion.span>)}
            </span>
          ))}
        </h1>
        <motion.p variants={rise} className="mt-5 font-display text-2xl grad">Full Stack Developer</motion.p>
        <motion.p variants={rise} className="mt-4 max-w-md text-lg">I build modern web applications, intelligent systems and creative digital experiences.</motion.p>
        <motion.div variants={rise} className="mt-8 flex flex-wrap gap-3">
          <Magnetic primary href="#projects">Explore My Work <ArrowRight size={18} /></Magnetic>
          <Magnetic href={profile.resume} download="Davidson_Resume_2026.pdf">Download Resume <Download size={18} /></Magnetic>
          <Magnetic href="#contact">Contact Me <Mail size={18} /></Magnetic>
        </motion.div>
      </motion.div>
      <div className="relative mx-auto w-full max-w-sm">
        <div className="absolute -inset-8 rounded-full bg-linear-to-tr from-violet-700/50 to-sky-500/30 blur-3xl" />
        <motion.div style={{ x, y }}>
          <motion.div animate={{ y: [0, -12, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}>
            <div className="ring">
              <div><img src={profile.photo} alt="Davidson M smiling, in a white shirt" width="1100" height="1100" className="aspect-[4/5] w-full object-cover object-top transition-transform duration-700 hover:scale-105" /></div>
            </div>
          </motion.div>
        </motion.div>
        <ul className="relative mt-6 flex flex-wrap justify-center gap-2">
          {['MERN Stack Developer', 'Creative Problem Solver', 'AI Enthusiast'].map((t, i) => (
            <motion.li key={t} animate={{ y: [0, -6, 0] }} transition={{ duration: 4, delay: i * 0.7, repeat: Infinity }} className="glass px-4 py-2 text-sm text-white">{t}</motion.li>
          ))}
        </ul>
      </div>
    </section></div>
  )
}
