import { useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { profile, skills } from '../data/portfolio'
import { Kicker, Rise, ease } from './Reveal'

/* Words go from grey to ink as you read down the page */
function ReadAlong({ text }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 55%'] })
  const words = text.split(' ')
  return (
    <p ref={ref} className="font-display text-[1.45rem] font-medium leading-snug tracking-[-0.02em] md:text-[1.75rem]">
      {words.map((w, i) => (
        <Word key={i} p={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
          {w}
        </Word>
      ))}
    </p>
  )
}
function Word({ p, range, children }) {
  const color = useTransform(p, range, ['#b9b6ad', '#121416'])
  return (
    <motion.span style={{ color }} className="mr-[0.24em] inline-block">
      {children}
    </motion.span>
  )
}

/* Outlined pill. On hover (or keyboard focus / tap) green slides in up to the
   skill level, and the label turns light only over the green part. */
function SkillPill({ name, level }) {
  const label = `${name} · ${level}%`
  return (
    <div
      tabIndex={0}
      style={{ '--fill': `${level}%`, '--rest': `${100 - level}%` }}
      className="group relative cursor-default overflow-hidden rounded-full border border-ink/80 px-5 py-2.5 text-sm outline-none"
    >
      {/* green fill: 0 width normally, grows to the skill level on hover */}
      <span className="absolute inset-y-0 left-0 w-0 bg-moss transition-[width] duration-700 ease-out group-hover:w-[var(--fill)] group-focus-visible:w-[var(--fill)]" />
      {/* dark label, always visible */}
      <span className="relative text-ink">{label}</span>
      {/* light copy of the label, clipped so it only shows on top of the green */}
      <span
        aria-hidden
        className="absolute inset-0 flex items-center px-5 text-stone transition-[clip-path] duration-700 ease-out [clip-path:inset(0_100%_0_0)] group-hover:[clip-path:inset(0_var(--rest)_0_0)] group-focus-visible:[clip-path:inset(0_var(--rest)_0_0)]"
      >
        {label}
      </span>
    </div>
  )
}

export default function About() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])
  const [photoMissing, setPhotoMissing] = useState(false)

  return (
    <section id="about" ref={ref} className="mx-auto max-w-[1240px] px-5 py-24 md:px-8 md:py-36">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20">
        {/* portrait: unveils with a clip-path wipe, then drifts with scroll */}
        <motion.div
          className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-clay lg:sticky lg:top-28 lg:self-start"
          initial={{ clipPath: 'inset(100% 0 0 0 round 16px)' }}
          whileInView={{ clipPath: 'inset(0% 0 0 0 round 16px)' }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1.3, ease: [0.76, 0, 0.24, 1] }}
        >
          {/* green backdrop behind the cut-out photo; the AH monogram shows only if me.png is missing */}
          <div className="absolute inset-0 grid place-items-center bg-gradient-to-b from-moss to-ink" aria-hidden>
            {photoMissing && <span className="font-display text-[7rem] font-bold tracking-[-0.06em] text-mint/30">AH</span>}
          </div>
          <motion.img
            src={profile.photo}
            alt={profile.name}
            style={{ y: imgY, scale: 1.18 }}
            className="relative h-full w-full object-cover object-top"
            onError={() => setPhotoMissing(true)}
          />
          <div className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-xl bg-stone/80 px-4 py-3 backdrop-blur-md">
            <div>
              <p className="font-display text-[15px] font-semibold">{profile.name}</p>
              <p className="text-xs text-mute">Lahore, Pakistan</p>
            </div>
            <span className="rounded-full bg-moss px-3 py-1 text-xs font-medium text-stone">7+ yrs</span>
          </div>
        </motion.div>

        <div>
          <Kicker>About</Kicker>
          <ReadAlong text={profile.tagline.replace("I'm Abdul Hafeez, a", "I'm a")} />
          <div className="mt-8 space-y-4 text-[16.5px] leading-relaxed text-mute">
            {profile.about.map((p, i) => (
              <Rise key={i} delay={i * 0.06} as="p">
                {p}
              </Rise>
            ))}
          </div>
          <div className="mt-10">
            <p className="mb-4 text-sm font-medium">My skills</p>
            <div className="flex flex-wrap gap-2.5">
              {skills.map((s) => (
                <SkillPill key={s.name} {...s} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
