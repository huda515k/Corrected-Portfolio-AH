import { motion } from 'framer-motion'
import { profile } from '../data/portfolio'
import { scrollToId } from '../hooks/useLenis'
import Button from './Button'
import ProjectRing from './ProjectRing'
import { ease } from './Reveal'

const words = 'Concept to working AI product, in weeks, not months.'.split(' ')

// words that get colour + a hand-drawn line that draws itself in.
// weeks = green with an underline, months = red and struck through
const highlights = {
  'weeks,': { color: 'rgb(31 74 56)', delay: 1.1, line: 'under' },
  'months.': { color: '#b23a2c', delay: 1.5, line: 'strike' },
}

export default function Hero({ ready, onOpen }) {
  let w = 0
  return (
    <section id="home" className="relative overflow-hidden pt-28 md:pt-36">
      <div className="mx-auto grid max-w-[1240px] items-center gap-6 px-5 pb-10 md:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:pb-16">
        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1, ease }}
            className="mb-7 inline-flex items-center gap-3 rounded-full border border-line bg-sand/60 py-1.5 pl-1.5 pr-4 text-sm"
          >
            <span className="relative grid h-7 w-7 place-items-center overflow-hidden rounded-full bg-moss font-display text-[10px] font-bold text-stone">
              AH
              <img src={profile.photo} alt="" className="absolute inset-0 h-full w-full bg-moss object-cover object-top" onError={(e) => (e.currentTarget.style.display = 'none')} />
            </span>
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-moss/60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-moss" />
            </span>
            <span className="text-mute">
              <span className="font-medium text-moss">{profile.role}</span>
            </span>
          </motion.div>

          <h1 className="font-display text-[2.6rem] font-semibold leading-[1.04] tracking-[-0.035em] sm:text-5xl lg:text-[3.4rem]">
            {[words].map((line, li) => (
              <span key={li} className="block">
                {line.map((word) => {
                  const i = w++
                  // highlighted words: colour + a hand-drawn underline that draws itself in
                  const accent = highlights[word]
                  return (
                    <span key={word + i} className="mr-[0.22em] inline-block overflow-hidden pb-[0.06em] align-bottom">
                      <motion.span
                        className="relative inline-block"
                        style={accent ? { color: accent.color } : undefined}
                        initial={{ y: '110%' }}
                        animate={ready ? { y: 0 } : {}}
                        transition={{ duration: 1, delay: 0.2 + i * 0.05, ease }}
                      >
                        {word}
                        {accent && (
                          <svg
                            className={`absolute left-0 w-full overflow-visible ${accent.line === 'strike' ? 'top-[52%] h-[0.12em] -translate-y-1/2' : '-bottom-1'}`}
                            viewBox="0 0 100 10"
                            preserveAspectRatio="none"
                            aria-hidden
                          >
                            <motion.path
                              d={accent.line === 'strike' ? 'M0 6 C 30 3, 65 7, 100 4' : 'M2 7 C 25 2, 55 2, 98 6'}
                              fill="none"
                              stroke={accent.color}
                              strokeWidth={accent.line === 'strike' ? 6 : 2.5}
                              strokeLinecap="round"
                              initial={{ pathLength: 0 }}
                              animate={ready ? { pathLength: 1 } : {}}
                              transition={{ duration: 0.9, delay: accent.delay, ease }}
                            />
                          </svg>
                        )}
                      </motion.span>
                    </span>
                  )
                })}
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.75, ease }}
            className="mt-7 max-w-[30rem] text-[17px] leading-relaxed text-mute"
          >
            I'm Abdul Hafeez. For 7+ years I've built websites, mobile apps, SaaS platforms and AI-driven MVPs for founders across the globe.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.9, ease }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <Button
              href="#contact"
              onClick={(e) => {
                e.preventDefault()
                scrollToId('#contact')
              }}
              arrow
            >
              Contact me
            </Button>
            <Button
              href="#work"
              variant="outline"
              onClick={(e) => {
                e.preventDefault()
                scrollToId('#work')
              }}
            >
              Recent work
            </Button>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={ready ? { opacity: 1, scale: 1 } : {}} transition={{ duration: 1.4, delay: 0.4, ease }}>
          <ProjectRing onOpen={onOpen} />
        </motion.div>
      </div>
    </section>
  )
}
