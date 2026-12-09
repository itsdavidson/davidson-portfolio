import { Linkedin, Github } from './components/brands'
import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useScroll, useTransform } from 'framer-motion'
import { Menu, X, ArrowUp, Trophy, Award, GraduationCap, Monitor, Server, Layers, Database, PenTool, BrainCircuit, Code2, Wrench, Sparkles, Download, Mail } from 'lucide-react'
import { profile, skills, awards, certificates, projects } from './data/content'
import { Reveal, Section, Magnetic, Link, downloadResume } from './components/ui'
import Achievements from './components/Achievements'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Contact from './components/Contact'

const nav = ['About', 'Skills', 'Projects', 'Education', 'Achievements', 'Contact']
const skillIcons = { Frontend: Monitor, Backend: Server, Database, Tools: Wrench, Languages: Code2, Testing: Sparkles }
const services = [
  [Monitor, 'Frontend Development', 'Responsive interfaces with React, JavaScript and Tailwind CSS.'],
  [Server, 'Backend Development', 'Server logic and APIs with Node.js, Express and Flask.'],
  [Layers, 'Full Stack Development', 'Connecting interface, API and database into one application.'],
  [Database, 'Database Management', 'Organising data in MongoDB and MySQL.'],
  [PenTool, 'UI/UX Design', 'Clear, friendly layouts that are easy to use.'],
  [BrainCircuit, 'AI-Powered Applications', 'Exploring chatbots and machine learning predictions.'],
]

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
  const links = nav.map(n => <a key={n} href={`#${n.toLowerCase()}`} onClick={() => setMenu(false)} className="relative py-2 hover:text-white after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-violet-400 after:transition-all hover:after:w-full">{n}</a>)

  return (
    <>
      <AnimatePresence>{loading && <motion.div exit={{ opacity: 0 }} className="fixed inset-0 z-50 grid place-items-center bg-[#07070f]"><motion.span initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="font-display text-7xl font-bold grad">DM</motion.span></motion.div>}</AnimatePresence>
      <motion.div aria-hidden style={{ x: cx, y: cy }} className="pointer-events-none fixed left-0 top-0 z-0 hidden h-[400px] w-[400px] rounded-full bg-[radial-gradient(circle,#6366f128,transparent_65%)] pointer-fine:block" />
      <motion.div aria-hidden style={{ y: drift }} className="pointer-events-none fixed inset-0 -z-10"><div className="absolute right-0 top-[70vh] h-80 w-80 rounded-full bg-indigo-600/25 blur-3xl" /><div className="absolute left-0 top-[130vh] h-80 w-80 rounded-full bg-cyan-600/20 blur-3xl" /></motion.div>

      <motion.div aria-hidden style={{ scaleX: scrollYProgress }} className="fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-gradient-to-r from-indigo-500 to-cyan-400" />
      <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-[#07070f]/80 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <a href="#home" className="font-display text-xl font-bold text-white">DAVIDSON <span className="grad">M</span></a>
          <div className="hidden gap-8 text-sm md:flex">{links}</div>
          <button className="p-2 text-white md:hidden" aria-label="Menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? <X /> : <Menu />}</button>
        </nav>
        {menu && <div className="flex flex-col gap-2 px-5 pb-5 md:hidden">{links}</div>}
      </header>

      <main className="relative z-10">
        <Hero />
        <div aria-hidden className="overflow-hidden border-y border-white/10 bg-white/[0.02] py-4"><div className="marquee flex w-max gap-10 whitespace-nowrap font-display text-lg text-zinc-400">{[...Object.values(skills).flat(), ...Object.values(skills).flat()].map((t, i) => <span key={i} className="flex items-center gap-10">{t}<i className="text-cyan-400">✦</i></span>)}</div></div>

        <Section id="about" title="A Little About Me">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <Reveal><div className="overflow-hidden rounded-[3rem_1rem_3rem_1rem]"><img src={profile.aboutPhoto} alt="Davidson M leaning on a railing by the water" loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-105" /></div></Reveal>
            <Reveal delay={0.1}>
              <p className="text-lg">I'm Davidson M, a BCA graduate currently pursuing MSc Networking Technology & Information Technology at St. John's College. I am passionate about full-stack development, backend technologies, database management, UI/UX design and AI-powered applications.</p>
              <p className="mt-4">I enjoy developing real-world projects that solve practical problems. My goal is to continuously improve my technical knowledge and build innovative digital solutions.</p>
              <dl className="my-8 grid grid-cols-3 gap-3">{[[String(projects.length), 'Projects'], [String(awards.length), 'Awards'], [String(certificates.length), 'Certificates']].map(([n, l]) => <motion.div key={l} initial={{ scale: 0.7, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }} className="glass flex flex-col-reverse p-3 sm:p-4"><dt className="text-xs">{l}</dt><dd className="font-display text-2xl sm:text-3xl font-bold grad">{n}</dd></motion.div>)}</dl>
              <Magnetic primary href={profile.resume} download="Davidson_Resume_2026.pdf">Download Resume <Download size={18} /></Magnetic>
            </Reveal>
          </div>
        </Section>

        <Section id="skills" title="Technical Skills">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{Object.entries(skills).map(([group, list], i) => { const Icon = skillIcons[group]; return (
            <Reveal key={group} delay={i * 0.07}><div className="glass h-full p-6">
              <h3 className="flex items-center gap-3 font-display text-xl text-white"><motion.span animate={{ y: [0, -4, 0] }} transition={{ duration: 3, repeat: Infinity, delay: i * 0.3 }}><Icon className="text-violet-300" /></motion.span>{group}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">{list.map(s => <motion.li key={s} whileHover={{ y: -4 }} className="flex items-center gap-2 rounded-xl border border-zinc-800 bg-black/40 px-3 py-2 text-sm"><Code2 size={14} className="text-sky-400" />{s}</motion.li>)}</ul>
            </div></Reveal>) })}</div>
        </Section>

        <Section id="projects" title="Featured Projects"><Projects /></Section>

        <Section id="education" title="Education">
          <div className="relative max-w-3xl pl-10">
            <motion.div aria-hidden initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} transition={{ duration: 1.2 }} className="absolute inset-y-0 left-3 w-0.5 origin-top bg-linear-to-b from-violet-500 to-sky-500" />
            {[['MSc, Networking Technology & Information Technology', 'Currently Pursuing'], ['BCA, Bachelor of Computer Applications', 'Completed 2026']].map(([t, s]) => <Reveal key={t} className="relative mb-6"><span className="absolute -left-10 top-6 grid h-7 w-7 place-items-center rounded-full bg-violet-600"><GraduationCap size={15} className="text-white" /></span><div className="glass p-6"><p className="text-sm text-sky-300">{s}</p><h3 className="mt-1 font-display text-xl text-white">{t}</h3><p>St. John's College, Palayamkottai</p></div></Reveal>)}
          </div>
        </Section>

        <Section id="achievements" title="Certificates & Achievements"><Achievements /></Section>

        <Section id="interests" title="What I Do">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{services.map(([Icon, t, s], i) => <Reveal key={t} delay={(i % 3) * 0.08}><motion.div whileHover={{ y: -8 }} className="glass h-full p-6 hover:shadow-[0_0_45px_#3b82f655]"><Icon className="text-violet-300" size={32} /><h3 className="mt-4 font-display text-xl text-white">{t}</h3><p className="mt-2">{s}</p></motion.div></Reveal>)}</div>
        </Section>

        <Section id="contact" title="Let's Build Something Amazing Together."><Contact /></Section>
      </main>

      <footer className="relative z-10 border-t border-white/10 bg-[#0b0b16] px-5 py-12 text-center">
        <p className="font-display text-3xl font-bold text-white">DAVIDSON M</p><p className="mt-2 grad">Designing. Developing. Innovating.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-6"><Link href={profile.linkedin} icon={Linkedin} label="LinkedIn" /><Link href={profile.github} icon={Github} label="GitHub" missing="GitHub (add)" /><Link href={profile.email && `mailto:${profile.email}`} icon={Mail} label="Email" missing="Email (add)" /></div>
        <p className="mt-6 text-sm text-zinc-500">Copyright © 2026 Davidson M. All rights reserved.</p>
        <a href="#home" className="mt-5 inline-flex items-center gap-2 text-sm hover:text-white"><ArrowUp size={16} />Back to top</a>
      </footer>
    </>
  )
}
