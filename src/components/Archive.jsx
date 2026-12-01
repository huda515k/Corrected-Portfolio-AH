import { useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion'
import { allProjects, categories, categoryLabel, projects } from '../data/portfolio'
import SmartImage from './SmartImage'
import { ease } from './Reveal'
import useMedia from '../hooks/useMedia'

export default function Archive({ onOpen }) {
  const [cat, setCat] = useState('all')
  const [hovered, setHovered] = useState(null)
  const fine = useMedia('(hover: hover) and (pointer: fine)')
  const list = useMemo(() => (cat === 'all' ? allProjects : allProjects.filter((p) => p.category === cat)), [cat])
  const count = (k) => (k === 'all' ? allProjects.length : projects[k].length)

  // floating preview that trails the cursor over the list
  const box = useRef(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 200, damping: 24, mass: 0.5 })
  const sy = useSpring(my, { stiffness: 200, damping: 24, mass: 0.5 })
  const track = (e) => {
    const r = box.current.getBoundingClientRect()
    mx.set(e.clientX - r.left)
    my.set(e.clientY - r.top)
  }

  return (
    <section className="mx-auto max-w-[1240px] px-5 pb-24 md:px-8 md:pb-36">
      <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div>
          <h3 className="text-[1.6rem] font-semibold">More projects</h3>
          <p className="mt-1 text-[15px] text-mute">The full archive, filter by platform.</p>
        </div>
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter projects">
          {categories.map((c) => {
            const on = c.key === cat
            return (
              <button
                key={c.key}
                role="tab"
                aria-selected={on}
                onClick={() => setCat(c.key)}
                className={`relative h-10 rounded-full px-4 text-[13px] transition-colors duration-300 ${on ? 'text-stone' : 'border border-line text-ink hover:border-ink'}`}
              >
                {on && <motion.span layoutId="arch-pill" className="absolute inset-0 rounded-full bg-ink" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
                <span className="relative">
                  {c.label} <span className={on ? 'text-mint' : 'text-mute'}>{count(c.key)}</span>
                </span>
              </button>
            )
          })}
        </div>
      </div>

      <div ref={box} className="relative" onPointerMove={fine ? track : undefined} onPointerLeave={() => setHovered(null)}>
        <div className="hidden grid-cols-[60px_minmax(0,1.4fr)_minmax(0,0.7fr)_minmax(0,1.2fr)_32px] gap-6 border-b border-ink pb-3 text-xs font-medium uppercase tracking-wider text-mute md:grid">
          <span>No.</span>
          <span>Project</span>
          <span>Platform</span>
          <span>Stack</span>
          <span />
        </div>
        <ul>
          <AnimatePresence mode="popLayout" initial={false}>
            {list.map((p, i) => (
              <motion.li
                key={p.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45, delay: i * 0.025, ease }}
                className="border-b border-line"
              >
                <button
                  type="button"
                  onClick={() => onOpen(p)}
                  onPointerEnter={() => setHovered(p)}
                  data-cursor="Open"
                  className="group grid w-full grid-cols-[64px_minmax(0,1fr)_20px] items-center gap-4 py-4 text-left md:grid-cols-[60px_minmax(0,1.4fr)_minmax(0,0.7fr)_minmax(0,1.2fr)_32px] md:gap-6 md:py-5"
                >
                  <span className="text-sm text-mute md:block">
                    <span className="hidden md:inline">{String(i + 1).padStart(2, '0')}</span>
                    <span className="block aspect-square w-14 overflow-hidden rounded-lg md:hidden">
                      <SmartImage src={p.src} alt={p.name} label={false} className="h-full w-full object-cover" />
                    </span>
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate font-display text-[1.1rem] font-semibold transition-transform duration-500 ease-out md:text-[1.2rem] md:group-hover:translate-x-2">{p.name}</span>
                    <span className="block text-[13px] text-mute md:hidden">
                      {categoryLabel[p.category]} · {p.techStack.slice(0, 2).join(', ')}
                    </span>
                  </span>
                  <span className="hidden text-[14px] text-mute md:block">{categoryLabel[p.category]}</span>
                  <span className="hidden truncate text-[14px] text-mute md:block">{p.techStack.slice(0, 3).join(' · ')}</span>
                  <span className="text-lg text-moss transition-transform duration-500 ease-out group-hover:-rotate-45" aria-hidden>
                    →
                  </span>
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>

        {fine && (
          <motion.div
            className="pointer-events-none absolute left-0 top-0 z-10 h-[190px] w-[280px] overflow-hidden rounded-xl shadow-[0_30px_60px_-20px_rgba(18,20,22,0.45)]"
            style={{ x: sx, y: sy, translateX: '-50%', translateY: '-115%' }}
            animate={{ opacity: hovered ? 1 : 0, scale: hovered ? 1 : 0.6, rotate: hovered ? -3 : 0 }}
            transition={{ duration: 0.35, ease }}
            aria-hidden
          >
            <AnimatePresence initial={false}>
              {hovered && (
                <motion.div key={hovered.id} className="absolute inset-0" initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '-100%' }} transition={{ duration: 0.5, ease }}>
                  <SmartImage src={hovered.src} alt={hovered.name} className="h-full w-full object-cover object-top" />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  )
}
