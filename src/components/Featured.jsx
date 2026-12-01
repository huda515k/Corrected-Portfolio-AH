import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { featuredProjects } from '../data/portfolio'
import SmartImage from './SmartImage'
import { Kicker, MaskText, ease } from './Reveal'

function Card({ p, i, wide, onOpen }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-6%', '6%'])

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 1, delay: wide ? 0 : (i % 2) * 0.12, ease }}
      className={wide ? 'md:col-span-2' : ''}
    >
      <button type="button" onClick={() => onOpen(p)} data-cursor="Open" className="group block w-full text-left" aria-label={`Open ${p.name} details`}>
        <motion.div
          className={`relative overflow-hidden rounded-2xl bg-clay ${wide ? 'aspect-[16/10] md:aspect-[21/9]' : 'aspect-[16/10]'}`}
          initial={{ clipPath: 'inset(12% 12% 12% 12% round 16px)' }}
          whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 16px)' }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 1.3, ease }}
        >
          <motion.div style={{ y }} className="absolute inset-[-7%]">
            <SmartImage src={p.img} alt={p.name} className="h-full w-full object-cover object-top transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]" />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          <span className="absolute left-4 top-4 rounded-full bg-stone/85 px-3 py-1 text-xs font-medium backdrop-blur">{String(i + 1).padStart(2, '0')}</span>
          <div className="absolute bottom-4 left-4 right-4 flex translate-y-3 flex-wrap gap-1.5 opacity-0 transition-all duration-500 ease-out group-hover:translate-y-0 group-hover:opacity-100">
            {p.techStack.slice(0, 5).map((t) => (
              <span key={t} className="rounded-full bg-stone/90 px-2.5 py-1 text-xs backdrop-blur">
                {t}
              </span>
            ))}
          </div>
        </motion.div>
        <div className="mt-5 flex items-baseline justify-between gap-4">
          <h3 className={`font-semibold ${wide ? 'text-[1.6rem]' : 'text-[1.35rem]'}`}>
            <span className="link-u">{p.name}</span>
          </h3>
          <span className="shrink-0 text-[13px] text-moss">{p.techStack.slice(0, 3).join(' · ')}</span>
        </div>
        <p className={`mt-1.5 text-[15px] leading-relaxed text-mute ${wide ? 'max-w-3xl' : 'line-clamp-2'}`}>{p.description}</p>
      </button>
    </motion.article>
  )
}

export default function Featured({ onOpen }) {
  return (
    <section id="work" className="mx-auto max-w-[1240px] px-5 pb-20 pt-24 md:px-8 md:pb-28 md:pt-32">
      <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <Kicker>Recent works</Kicker>
          <MaskText lines="Featured projects" className="text-[2.1rem] font-semibold leading-none md:text-[2.5rem]" />
        </div>
        <p className="max-w-xs text-[15px] text-mute">A showcase of my recent projects and work.</p>
      </div>
      <div className="grid gap-x-6 gap-y-14 md:grid-cols-2">
        {featuredProjects.map((p, i) => (
          <Card key={p.id} p={p} i={i} wide={i === 0 || (i === featuredProjects.length - 1 && i % 2 === 1)} onOpen={onOpen} />
        ))}
      </div>
    </section>
  )
}
