import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { services, servicesIntro } from '../data/portfolio'
import { Kicker, MaskText, ease } from './Reveal'
import useMedia from '../hooks/useMedia'

/* Short tag shown in the corner of each tile */
const tags = { web: 'WEB', ai: 'AI / ML', mobile: 'MOBILE', bot: 'LLM AGENTS', auto: 'AUTOMATION', native: 'iOS · ANDROID' }

/* Simple line icons, one per service */
function Icon({ name, className = 'h-6 w-6' }) {
  const p = {
    web: (<><rect x="3" y="4" width="18" height="14" rx="2" /><path d="M3 8h18M9 12l-2 2 2 2M15 12l2 2-2 2" /></>),
    ai: (<><rect x="6" y="6" width="12" height="12" rx="2" /><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" /><path d="M10 10h4v4h-4z" /></>),
    mobile: (<><rect x="6" y="2" width="12" height="20" rx="3" /><path d="M10 18h4" /></>),
    bot: (<><rect x="4" y="8" width="16" height="11" rx="3" /><path d="M12 4v4M9 13h.01M15 13h.01M9.5 16h5" /><circle cx="12" cy="3" r="1" /></>),
    auto: (<><path d="M4 12a8 8 0 0 1 13.7-5.6L20 9" /><path d="M20 4v5h-5" /><path d="M20 12a8 8 0 0 1-13.7 5.6L4 15" /><path d="M4 20v-5h5" /></>),
    native: (<><rect x="3" y="5" width="8" height="15" rx="2" /><rect x="13" y="3" width="8" height="15" rx="2" /><path d="M6 17h2M16 15h2" /></>),
  }
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {p[name]}
    </svg>
  )
}

/* ---------- Desktop: isometric 3D board ---------- */
function IsoBoard({ active, onPick }) {
  // the whole board leans a little toward the mouse
  const mx = useMotionValue(0)
  const smx = useSpring(mx, { stiffness: 60, damping: 18 })
  const rotateZ = useTransform(smx, [-1, 1], [-42, -34])

  return (
    <div
      className="relative h-[500px] w-full"
      style={{ perspective: 1600 }}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        mx.set(((e.clientX - r.left) / r.width) * 2 - 1)
      }}
      onPointerLeave={() => mx.set(0)}
    >
      {/* soft green glow under the board */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[380px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-moss/40 blur-[90px]" />

      <motion.div
        className="absolute left-[56%] top-1/2"
        style={{ x: '-50%', y: '-50%', rotateX: 56, rotateZ, transformStyle: 'preserve-3d' }}
        animate={{ y: ['-50%', '-52%', '-50%'] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      >
        {/* dotted floor the tiles sit on */}
        <div
          className="absolute -inset-16 rounded-[28px]"
          style={{
            background: 'radial-gradient(rgb(var(--stone) / 0.16) 1.2px, transparent 1.2px) 0 0 / 22px 22px',
            maskImage: 'radial-gradient(closest-side, black 60%, transparent)',
            WebkitMaskImage: 'radial-gradient(closest-side, black 60%, transparent)',
          }}
        />
        <div className="relative grid grid-cols-[repeat(3,210px)] gap-8" style={{ transformStyle: 'preserve-3d' }}>
          {services.map((s, i) => {
            const on = active === i
            return (
              <motion.button
                key={s.key}
                type="button"
                onPointerEnter={() => onPick(i)}
                onFocus={() => onPick(i)}
                onClick={() => onPick(i)}
                aria-pressed={on}
                aria-label={s.service}
                animate={{ z: on ? 46 : 0 }}
                transition={{ type: 'spring', stiffness: 220, damping: 20 }}
                style={{ transformStyle: 'preserve-3d' }}
                className="relative h-[140px] w-[210px] text-left outline-none"
              >
                {/* the tile's "thickness": stacked layers underneath the face */}
                {[4, 8, 12].map((d) => (
                  <span
                    key={d}
                    className={`absolute inset-0 rounded-2xl transition-colors duration-300 ${on ? 'bg-[#0f2a1f]' : 'bg-[#9d9a92]'}`}
                    style={{ transform: `translateZ(-${d}px)` }}
                  />
                ))}
                {/* shadow cast on the floor, stretches when the tile lifts */}
                <motion.span
                  className="absolute inset-0 rounded-2xl bg-black/60 blur-md"
                  animate={{ opacity: on ? 1 : 0, x: on ? -30 : 0, y: on ? 30 : 0 }}
                  transition={{ duration: 0.4 }}
                  style={{ transform: 'translateZ(-50px)' }}
                />
                {/* tile face */}
                <span
                  className={`absolute inset-0 flex flex-col justify-between rounded-2xl border p-4 transition-colors duration-300 ${
                    on ? 'border-mint/40 bg-moss text-stone' : 'border-line bg-[#f4f3ef] text-ink'
                  }`}
                >
                  <span className="flex items-center justify-between">
                    <span className={`text-[10px] font-semibold tracking-[0.14em] ${on ? 'text-mint' : 'text-moss'}`}>{tags[s.key]}</span>
                    <span className={`text-[10px] ${on ? 'text-stone/60' : 'text-mute'}`}>0{i + 1}</span>
                  </span>
                  <span className="flex items-end justify-between gap-2">
                    <span className="font-display text-[15px] font-semibold leading-tight">{s.service}</span>
                    <Icon name={s.key} className={`h-5 w-5 shrink-0 ${on ? 'text-mint' : 'text-moss/70'}`} />
                  </span>
                </span>
              </motion.button>
            )
          })}
        </div>
      </motion.div>
    </div>
  )
}

/* Readable panel next to the board showing the selected service */
function Detail({ active, setActive }) {
  const s = services[active]
  return (
    <div className="rounded-3xl bg-coal p-7 ring-1 ring-stone/10">
      <AnimatePresence mode="wait">
        <motion.div key={s.key} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35, ease }}>
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-moss text-stone">
              <Icon name={s.key} className="h-5 w-5" />
            </span>
            <span className="text-sm font-medium text-mint">
              0{active + 1} / 0{services.length}
            </span>
          </div>
          <h3 className="mt-5 text-[1.45rem] font-semibold leading-tight">{s.service}</h3>
          <p className="mt-3 text-[15px] leading-relaxed text-stone/60">{s.description}</p>
        </motion.div>
      </AnimatePresence>
      {/* little progress dots, also clickable */}
      <div className="mt-6 flex gap-1.5">
        {services.map((x, i) => (
          <button
            key={x.key}
            onClick={() => setActive(i)}
            aria-label={`Show ${x.service}`}
            className={`h-1.5 rounded-full transition-all duration-500 ${i === active ? 'w-8 bg-mint' : 'w-3 bg-stone/20 hover:bg-stone/40'}`}
          />
        ))}
      </div>
    </div>
  )
}

/* ---------- Mobile: simple, readable list ---------- */
function MobileList() {
  return (
    <ul className="mt-10 grid gap-3">
      {services.map((s, i) => (
        <motion.li
          key={s.key}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-30px' }}
          transition={{ duration: 0.6, delay: i * 0.04, ease }}
          className="rounded-2xl border border-stone/10 bg-coal p-5"
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-semibold tracking-[0.14em] text-mint">{tags[s.key]}</span>
            <Icon name={s.key} className="h-5 w-5 text-mint/70" />
          </div>
          <h3 className="mt-4 text-[1.15rem] font-semibold">{s.service}</h3>
          <p className="mt-2 text-[14.5px] leading-relaxed text-stone/60">{s.description}</p>
        </motion.li>
      ))}
    </ul>
  )
}

export default function Services() {
  const desktop = useMedia('(min-width: 1024px)')
  const [active, setActive] = useState(0)
  const touched = useRef(false)

  // cycle through the services on its own until the visitor interacts
  useEffect(() => {
    if (!desktop) return
    const id = setInterval(() => {
      if (!touched.current) setActive((a) => (a + 1) % services.length)
    }, 3500)
    return () => clearInterval(id)
  }, [desktop])

  const pick = (i) => {
    touched.current = true
    setActive(i)
  }

  return (
    <section id="services" className="relative overflow-hidden rounded-[2rem] bg-ink text-stone md:rounded-[3rem]">
      <div className="mx-auto max-w-[1240px] px-5 py-24 md:px-8 md:py-32">
      {desktop ? (
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div>
            <Kicker light>What I do</Kicker>
            <MaskText lines="Services" className="text-[2.1rem] font-semibold leading-none md:text-[2.5rem]" />
            <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.2 }} className="mb-8 mt-5 max-w-md text-[15px] leading-relaxed text-stone/60">
              {servicesIntro}
            </motion.p>
            <Detail active={active} setActive={pick} />
          </div>
          <IsoBoard active={active} onPick={pick} />
        </div>
      ) : (
        <>
          <Kicker light>What I do</Kicker>
          <MaskText lines="Services" className="text-[2.1rem] font-semibold leading-none" />
          <p className="mt-5 text-[15px] leading-relaxed text-stone/60">{servicesIntro}</p>
          <MobileList />
        </>
      )}
      </div>
    </section>
  )
}
