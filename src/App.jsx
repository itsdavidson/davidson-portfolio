import { Linkedin, Github } from './components/brands'
import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { Menu, X, ArrowUp, Trophy, Award, GraduationCap, Monitor, Server, Layers, Database, PenTool, BrainCircuit, Code2, Wrench, Sparkles, Download, Mail, Phone, MapPin, User, BookOpen, Folder } from 'lucide-react'
import { profile, skills, awards, certificates, projects } from './data/content'
import { Reveal, Section, Magnetic, Link, downloadResume } from './components/ui'
import Achievements from './components/Achievements'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Contact from './components/Contact'

const nav = ['About', 'Services', 'Skills', 'Projects', 'Education', 'Achievements', 'Contact']
const skillIcons = { Frontend: Monitor, Backend: Server, Database, Tools: Wrench, Languages: Code2, Testing: Sparkles }
const services = [
  [Monitor, 'Frontend Development', 'Responsive interfaces with React, JavaScript and Tailwind CSS.'],
  [Server, 'Backend Development', 'Server logic and APIs with Node.js, Express and Flask.'],
  [Layers, 'Full Stack Development', 'Connecting interface, API and database into one application.'],
  [Database, 'Database Management', 'Organising data in MongoDB and MySQL.'],
  [PenTool, 'UI/UX Design', 'Clear, friendly layouts that are easy to use.'],
  [BrainCircuit, 'AI-Powered Applications', 'Exploring chatbots and machine learning predictions.'],
]

function Count({ to }) {
  const [v, setV] = useState(0), ref = useRef(null), reduce = useReducedMotion()
  useEffect(() => {
    if (reduce) return setV(to)
    const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; io.disconnect(); const t0 = performance.now(); const tick = t => { const k = Math.min((t - t0) / 1400, 1); setV(Math.round(to * (1 - (1 - k) ** 3))); k < 1 && requestAnimationFrame(tick) }; requestAnimationFrame(tick) })
    io.observe(ref.current); return () => io.disconnect()
  }, [to])
  return <span ref={ref}>{v}</span>
}

export default function App() {
  const [loading, setLoading] = useState(true)
  const [menu, setMenu] = useState(false)
  const cx = useMotionValue(-600), cy = useMotionValue(-600)
  const { scrollY, scrollYProgress } = useScroll()
  const drift = useTransform(scrollY, [0, 4000], [0, -500])
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1100)
    const move = e => { cx.set(e.clientX - 200); cy.set(e.clientY - 200); const g = e.target.closest?.('.glass'); if (g) { const r = g.getBoundingClientRect(); g.style.setProperty('--mx', `${e.clientX - r.left}px`); g.style.setProperty('--my', `${e.clientY - r.top}px`) } }
    addEventListener('pointermove', move)
    return () => { clearTimeout(t); removeEventListener('pointermove', move) }
  }, [])
  const links = nav.map(n => <a key={n} href={`#${n.toLowerCase()}`} onClick={() => setMenu(false)} className="relative py-2 hover:text-white after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-orange-400 after:transition-all hover:after:w-full">{n}</a>)

  return (
    <>
      <AnimatePresence>{loading && <motion.div exit={{ opacity: 0 }} className="fixed inset-0 z-50 grid place-items-center bg-[#0a0a0a]"><motion.span initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="font-display text-7xl font-bold text-orange-500">DM</motion.span></motion.div>}</AnimatePresence>

      <motion.div aria-hidden style={{ scaleX: scrollYProgress }} className="fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-orange-500" />
      <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-[#0a0a0a]/80 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <a href="#home" className="font-display text-xl font-bold text-white">DAVIDSON <span className="text-orange-500">M</span></a>
          <div className="hidden gap-7 text-sm md:flex">{links}</div>
          <a href="#contact" className="hidden rounded-md border border-orange-500 px-5 py-2 text-xs font-semibold tracking-wider text-white transition hover:bg-orange-500 md:inline-block">LET'S TALK ➤</a>
          <button className="p-2 text-white md:hidden" aria-label="Menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? <X /> : <Menu />}</button>
        </nav>
        {menu && <div className="flex flex-col gap-2 px-5 pb-5 md:hidden">{links}</div>}
      </header>

      <main className="relative z-10">
        <Hero />
        <div aria-hidden className="overflow-hidden border-y border-white/10 bg-white/[0.02] py-4"><div className="marquee flex w-max gap-10 whitespace-nowrap font-display text-lg text-zinc-400">{[...Object.values(skills).flat(), ...Object.values(skills).flat()].map((t, i) => <span key={i} className="flex items-center gap-10">{t}<i className="text-amber-400">✦</i></span>)}</div></div>

        <Section id="about" title="A Little About Me">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <Reveal><div className="relative"><div aria-hidden className="absolute -inset-3 rounded-[3rem_1rem_3rem_1rem] border border-orange-500/40" /><div className="relative overflow-hidden rounded-[3rem_1rem_3rem_1rem]"><img src={profile.aboutPhoto} alt="Davidson M leaning on a railing by the water" loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-105" /></div></div></Reveal>
            <Reveal delay={0.1}>
              <p className="text-lg">I'm Davidson M, a BCA graduate currently pursuing MSc Networking Technology & Information Technology at St. John's College. I am passionate about full-stack development, backend technologies, database management, UI/UX design and AI-powered applications.</p>
              <p className="mt-4">I enjoy developing real-world projects that solve practical problems. My goal is to continuously improve my technical knowledge and build innovative digital solutions.</p>
              <dl className="my-8 grid gap-4 sm:grid-cols-2">{[[User, 'Name', 'Davidson M'], [Mail, 'Email', profile.email], [Phone, 'Phone', `+91 ${profile.phone}`], [MapPin, 'Location', 'Tirunelveli, Tamil Nadu'], [BookOpen, 'Education', "BCA 2026 · MSc (ongoing)"], [Folder, 'Projects', `${projects.length} featured`]].map(([I, l, v]) => <motion.div key={l} whileHover={{ x: 6 }} className="flex items-center gap-3"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-orange-500/15 text-orange-400"><I size={18} /></span><div className="min-w-0"><dt className="text-xs text-zinc-500">{l}</dt><dd className="break-words text-sm text-white">{v}</dd></div></motion.div>)}</dl>
              <Magnetic primary href={profile.resume} download="Davidson_Resume_2026.pdf">Download Resume <Download size={18} /></Magnetic>
            </Reveal>
          </div>
        </Section>

        <Section id="services" title="What I Do">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{services.map(([Icon, t, s], i) => <Reveal key={t} delay={(i % 3) * 0.08}><motion.div whileHover={{ y: -8 }} className="glass h-full p-6 "><span className="grid h-12 w-12 place-items-center rounded-xl border border-orange-500/60 text-orange-400"><Icon size={24} /></span><h3 className="mt-4 font-display text-xl text-white">{t}</h3><p className="mt-2">{s}</p></motion.div></Reveal>)}</div>
        </Section>

        <Section id="skills" title="Technical Skills">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{Object.entries(skills).map(([group, list], i) => { const Icon = skillIcons[group]; return (
            <Reveal key={group} delay={i * 0.07}><div className="glass h-full p-6">
              <h3 className="flex items-center gap-3 font-display text-xl text-white"><motion.span animate={{ y: [0, -4, 0] }} transition={{ duration: 3, repeat: Infinity, delay: i * 0.3 }}><Icon className="text-orange-300" /></motion.span>{group}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">{list.map(s => <motion.li key={s} whileHover={{ y: -4 }} className="flex items-center gap-2 rounded-xl border border-zinc-800 bg-black/40 px-3 py-2 text-sm"><Code2 size={14} className="text-amber-400" />{s}</motion.li>)}</ul>
            </div></Reveal>) })}</div>
        </Section>

        <Section id="projects" title="Featured Projects"><Projects /></Section>

        <div className="border-y border-white/10 bg-white/[0.02]"><div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-5 py-12 md:grid-cols-4">{[[Folder, projects.length, 'Featured Projects'], [Trophy, awards.length, 'Awards Won'], [Award, certificates.length, 'Certifications'], [GraduationCap, 2026, 'BCA Completed']].map(([I, n, l]) => <Reveal key={l}><div className="flex items-center gap-4"><span className="grid h-14 w-14 place-items-center rounded-full border-2 border-orange-500/70 text-orange-400"><I size={24} /></span><div><p className="font-display text-4xl font-bold text-white"><Count to={n} /></p><p className="text-sm">{l}</p></div></div></Reveal>)}</div></div>

        <Section id="education" title="Education">
          <div className="relative max-w-3xl pl-10">
            <motion.div aria-hidden initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} transition={{ duration: 1.2 }} className="absolute inset-y-0 left-3 w-0.5 origin-top bg-orange-500" />
            {[['MSc, Networking Technology & Information Technology', 'Currently Pursuing'], ['BCA, Bachelor of Computer Applications', 'Completed 2026']].map(([t, s]) => <Reveal key={t} className="relative mb-6"><span className="absolute -left-10 top-6 grid h-7 w-7 place-items-center rounded-full bg-orange-600"><GraduationCap size={15} className="text-white" /></span><div className="glass p-6"><p className="text-sm text-amber-300">{s}</p><h3 className="mt-1 font-display text-xl text-white">{t}</h3><p>St. John's College, Palayamkottai</p></div></Reveal>)}
          </div>
        </Section>

        <Section id="achievements" title="Certificates & Achievements"><Achievements /></Section>

        <Section id="contact" title="Let's Build Something Amazing Together."><Contact /></Section>
      </main>

      <footer className="relative z-10 border-t border-white/10 bg-[#0f0f0f] px-5 pt-14 pb-8">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div><a href="#home" className="font-display text-2xl font-bold text-white">DAVIDSON <span className="text-orange-500">M</span></a><p className="mt-3 text-sm">Designing. Developing. Innovating.</p><p className="mt-1 text-sm text-zinc-500">Full Stack · MERN · Backend</p></div>
          <div><p className="mb-3 text-sm font-semibold text-white">Quick Links</p><ul className="space-y-2 text-sm">{nav.map(n => <li key={n}><a className="hover:text-orange-400" href={`#${n.toLowerCase()}`}>{n}</a></li>)}</ul></div>
          <div><p className="mb-3 text-sm font-semibold text-white">Follow Me</p><div className="flex flex-col items-start gap-3 text-sm"><Link href={profile.linkedin} icon={Linkedin} label="LinkedIn" /><Link href={profile.github} icon={Github} label="GitHub" missing="GitHub (add)" /><Link href={profile.email && `mailto:${profile.email}`} icon={Mail} label="Email" missing="Email (add)" /></div></div>
          <div><p className="mb-3 text-sm font-semibold text-white">Let's Connect</p><p className="text-sm">Have an idea or an interesting project? Let's create something meaningful.</p><a href="#contact" className="mt-3 inline-block rounded-md bg-orange-500 px-4 py-2 text-sm font-semibold text-white">Contact Me</a></div>
        </div>
        <div className="mx-auto mt-10 flex max-w-6xl flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-6 text-sm text-zinc-500"><p>Copyright © 2026 Davidson M. All rights reserved.</p><a href="#home" className="inline-flex items-center gap-2 hover:text-white"><ArrowUp size={16} />Back to top</a></div>
      </footer>
    </>
  )
}
