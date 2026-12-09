const Badge = t => ({ size = 18 }) => <span aria-hidden className="inline-grid place-items-center rounded border border-current font-bold" style={{ width: size, height: size, fontSize: size * 0.55 }}>{t}</span>
export const Linkedin = Badge('in')
export const Github = Badge('gh')
