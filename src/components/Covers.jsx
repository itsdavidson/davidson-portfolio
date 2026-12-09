// Illustrated UI previews used until real screenshots are added (set `image` in content.js to replace them).
const Bar = ({ w, c = 'bg-white/15' }) => <div className={`h-2 rounded-full ${c}`} style={{ width: w }} />
const Frame = ({ title, from, children }) => (
  <div aria-hidden className={`relative h-full w-full overflow-hidden bg-gradient-to-br ${from} p-5`}>
    <div className="absolute -right-10 -top-10 h-44 w-44 rounded-full bg-white/10 blur-3xl" />
    <div className="relative mx-auto flex h-full max-w-[19rem] flex-col overflow-hidden rounded-xl border border-white/15 bg-[#0a0b14]/85 shadow-2xl backdrop-blur">
      <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2"><i className="h-2 w-2 rounded-full bg-rose-400" /><i className="h-2 w-2 rounded-full bg-amber-300" /><i className="h-2 w-2 rounded-full bg-emerald-400" /><span className="ml-2 text-[10px] tracking-wide text-zinc-400">{title}</span></div>
      <div className="flex-1 p-3">{children}</div>
    </div>
    <span className="absolute bottom-2 right-3 text-[10px] uppercase tracking-widest text-white/40">UI concept</span>
  </div>
)
const Chat = () => <Frame title="college-assistant" from="from-indigo-900 to-cyan-900"><div className="space-y-2.5">
  <div className="w-3/4 rounded-xl rounded-tl-sm bg-white/10 p-2.5"><Bar w="90%" /><div className="mt-1.5"><Bar w="60%" /></div></div>
  <div className="ml-auto w-2/3 rounded-xl rounded-tr-sm bg-indigo-500/70 p-2.5"><Bar w="80%" c="bg-white/50" /></div>
  <div className="w-4/5 rounded-xl rounded-tl-sm bg-white/10 p-2.5"><Bar w="95%" /><div className="mt-1.5"><Bar w="70%" /></div></div>
  <div className="flex gap-2 pt-1"><span className="rounded-full border border-cyan-300/50 px-3 py-1 text-[10px] text-cyan-200">Yes</span><span className="rounded-full border border-white/20 px-3 py-1 text-[10px] text-zinc-300">No</span></div></div></Frame>
const Table = () => <Frame title="asset-dashboard" from="from-violet-900 to-indigo-900"><div className="space-y-2">
  <div className="grid grid-cols-3 gap-2">{['bg-violet-400/40', 'bg-cyan-400/40', 'bg-emerald-400/40'].map(c => <div key={c} className={`h-9 rounded-lg ${c}`} />)}</div>
  {[0, 1, 2, 3].map(r => <div key={r} className="flex items-center gap-2 rounded-lg bg-white/5 p-2"><div className="h-4 w-4 rounded bg-white/15" /><Bar w={`${55 - r * 6}%`} /><span className={`ml-auto h-2 w-8 rounded-full ${r % 2 ? 'bg-amber-300/60' : 'bg-emerald-400/60'}`} /></div>)}</div></Frame>
const Chart = () => <Frame title="prediction-model" from="from-fuchsia-900 to-indigo-900"><div className="flex h-full flex-col justify-between">
  <div className="flex h-24 items-end gap-2">{[40, 62, 48, 78, 66, 90, 74].map((h, i) => <div key={i} className="flex-1 rounded-t bg-gradient-to-t from-indigo-500 to-cyan-300" style={{ height: `${h}%` }} />)}</div>
  <div className="space-y-1.5"><Bar w="80%" /><Bar w="55%" /></div></div></Frame>
const Farm = () => <Frame title="farm-dashboard" from="from-emerald-900 to-cyan-900"><div className="space-y-2">
  <div className="grid grid-cols-2 gap-2"><div className="h-12 rounded-lg bg-emerald-400/30" /><div className="h-12 rounded-lg bg-amber-300/30" /></div>
  <svg viewBox="0 0 120 40" className="h-14 w-full"><polyline points="0,32 20,24 40,28 60,14 80,18 100,6 120,10" fill="none" stroke="#6ee7b7" strokeWidth="2.5" /></svg>
  <Bar w="70%" /><Bar w="45%" /></div></Frame>
const Stack = () => <Frame title="mern-stack" from="from-slate-900 to-violet-900"><div className="grid h-full grid-cols-2 gap-2">{['Mongo', 'Express', 'React', 'Node'].map((t, i) => <div key={t} className="grid place-items-center rounded-lg border border-white/10 bg-white/5 font-display text-sm text-white" style={{ boxShadow: `inset 0 0 24px hsl(${240 + i * 30} 80% 60% / .25)` }}>{t}</div>)}</div></Frame>
const map = { Bot: Chat, Package: Table, BrainCircuit: Chart, Sprout: Farm, Layers: Stack }
export default function Cover({ kind }) { const C = map[kind] || Stack; return <C /> }
