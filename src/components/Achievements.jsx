import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Trophy, Award, X, ExternalLink } from 'lucide-react'
import { achievements } from '../data/content'

const tabs = [['all', 'All'], ['cert', 'Certifications'], ['award', 'Awards']]

function Card({ a, onOpen }) {
  const Icon = a.type === 'award' ? Trophy : Award
  return (
    <motion.article layout initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.92 }} transition={{ duration: 0.35 }}
      className="glass group flex flex-col overflow-hidden transition-shadow hover:shadow-[0_0_50px_#6366f144]">
      <button disabled={!a.image} onClick={() => onOpen(a)} aria-label={`View ${a.title}`} className="relative aspect-[4/3] overflow-hidden bg-[#0b0c18] text-left">
        {a.image ? <>
          <img src={a.image} alt="" aria-hidden className="absolute inset-0 h-full w-full scale-125 object-cover opacity-40 blur-2xl" />
          <img src={a.image} alt={`${a.title} certificate`} loading="lazy" className="relative h-full w-full object-contain p-2 transition-transform duration-700 group-hover:scale-105" />
        </> : <div className="grid h-full place-items-center bg-gradient-to-br from-amber-500/20 via-indigo-500/10 to-cyan-500/20"><Icon size={64} className="text-amber-300 drop-shadow-[0_0_20px_#fbbf24aa]" /></div>}
        <span className={`absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold backdrop-blur ${a.type === 'award' ? 'bg-amber-400/20 text-amber-200' : 'bg-cyan-400/20 text-cyan-200'}`}><Icon size={13} />{a.type === 'award' ? 'Award' : 'Certification'}</span>
      </button>
      <div className="flex flex-1 flex-col p-5">
        {a.date && <p className="text-xs text-cyan-300">{a.date}</p>}
        <h3 className="mt-1 font-display text-lg leading-snug text-white">{a.title}</h3>
        <p className="mt-1 text-sm">{a.issuer}</p>
        {a.link && <a href={a.link} target="_blank" rel="noreferrer" className="mt-auto inline-flex items-center gap-2 pt-4 text-sm font-semibold text-white hover:text-cyan-300"><ExternalLink size={15} />Open original</a>}
      </div>
    </motion.article>
  )
}

export default function Achievements() {
  const [tab, setTab] = useState('all'), [open, setOpen] = useState(null)
  const list = achievements.filter(a => tab === 'all' || a.type === tab)
  useEffect(() => { const k = e => e.key === 'Escape' && setOpen(null); addEventListener('keydown', k); return () => removeEventListener('keydown', k) }, [])
  return (
    <>
      <div role="tablist" className="mb-10 flex flex-wrap gap-2">
        {tabs.map(([k, l]) => <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)} className="relative rounded-full px-5 py-2 text-sm font-semibold text-white">
          {tab === k && <motion.span layoutId="tab" className="absolute inset-0 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500" />}
          <span className="relative">{l}</span></button>)}
      </div>
      <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"><AnimatePresence mode="popLayout">{list.map(a => <Card key={a.title} a={a} onOpen={setOpen} />)}</AnimatePresence></motion.div>
      <AnimatePresence>{open && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)} role="dialog" aria-modal aria-label={open.title} className="fixed inset-0 z-50 grid place-items-center bg-black/85 p-4 backdrop-blur">
          <button aria-label="Close" className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white"><X /></button>
          <motion.img initial={{ scale: 0.9 }} animate={{ scale: 1 }} src={open.image} alt={open.title} className="max-h-[85vh] max-w-full rounded-xl object-contain" onClick={e => e.stopPropagation()} />
        </motion.div>)}</AnimatePresence>
    </>
  )
}
