import { useEffect, useRef, useState } from 'react'
import { animate, motion, useInView } from 'framer-motion'
import { stats, techMarquee } from '../data/portfolio'
import { ease } from './Reveal'

function Count({ to, suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!inView) return
    const c = animate(0, to, { duration: 2.2, ease, onUpdate: (n) => setV(Math.round(n)) })
    return () => c.stop()
  }, [inView, to])
  return (
    <span ref={ref} className="tabular-nums">
      {v}
      {suffix}
    </span>
  )
}

const sub = { Projects: 'Projects delivered', 'Years Experience': 'Years experience', 'Happy Clients': 'Happy clients' }

export default function Stats() {
  return (
    <section aria-label="Highlights" className="mx-auto max-w-[1240px] px-5 pt-10 md:px-8 md:pt-4">
      <div className="grid gap-3 sm:grid-cols-3">
        {stats.map((s, i) => {
          const dark = i === 1
          return (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: i * 0.1, ease }}
              whileHover={{ y: -4 }}
              className={`group relative overflow-hidden rounded-2xl p-6 md:p-7 ${dark ? 'bg-moss text-stone' : 'bg-sand'}`}
            >
              {/* faint concentric rings that grow on hover */}
              <svg className={`absolute -right-10 -top-10 h-44 w-44 transition-transform duration-700 ease-out group-hover:scale-125 ${dark ? 'text-stone/10' : 'text-ink/[0.06]'}`} viewBox="0 0 100 100" aria-hidden>
                {[48, 38, 28, 18].map((r) => (
                  <circle key={r} cx="50" cy="50" r={r} fill="none" stroke="currentColor" strokeWidth="0.8" />
                ))}
              </svg>
              <div className="relative font-display text-[2.75rem] font-semibold leading-none tracking-[-0.04em]">
                <Count to={s.count} suffix={s.suffix} />
              </div>
              <div className={`relative mt-3 text-sm ${dark ? 'text-mint' : 'text-mute'}`}>{sub[s.label] || s.label}</div>
            </motion.div>
          )
        })}
      </div>

      {/* tech ticker */}
      <div className="relative mt-14 overflow-hidden border-y border-line py-5 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="ticker">
          {[...techMarquee, ...techMarquee].map((t, i) => (
            <span key={i} className="flex items-center gap-8 whitespace-nowrap pr-8 text-[15px] font-medium text-mute">
              {t}
              <span className="h-1 w-1 rounded-full bg-moss/50" />
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
