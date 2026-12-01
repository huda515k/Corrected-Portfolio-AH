import { motion } from 'framer-motion'
import { navLinks, profile } from '../data/portfolio'
import { scrollToId } from '../hooks/useLenis'
import { ease } from './Reveal'

export default function Footer() {
  return (
    <footer className="bg-ink text-stone">
      <div className="mx-auto max-w-[1240px] px-5 md:px-8">
        <div className="flex flex-col gap-8 pb-8 md:flex-row md:items-center md:justify-between">
          <ul className="flex flex-wrap gap-x-7 gap-y-2 text-sm text-stone/60">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={(e) => {
                    e.preventDefault()
                    scrollToId(l.href)
                  }}
                  className="link-u hover:text-stone"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <button onClick={() => scrollToId('#home')} className="group flex items-center gap-3 self-start text-sm text-stone/60 hover:text-stone md:self-auto">
            Back to top
            <span className="grid h-10 w-10 place-items-center rounded-full border border-stone/20 transition-all duration-500 group-hover:-translate-y-1 group-hover:border-mint group-hover:text-mint">↑</span>
          </button>
        </div>
      </div>

      {/* big wordmark that rises into view, always fits the width */}
      <div className="overflow-hidden px-4" aria-hidden>
        <motion.svg
          viewBox="0 0 1000 118"
          className="w-full"
          initial={{ y: '60%', opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease }}
        >
          <defs>
            <linearGradient id="wm" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="rgb(143 185 162)" stopOpacity="0.55" />
              <stop offset="1" stopColor="rgb(143 185 162)" stopOpacity="0.04" />
            </linearGradient>
          </defs>
          <text x="0" y="104" textLength="1000" lengthAdjust="spacingAndGlyphs" fill="url(#wm)" className="font-display" style={{ fontSize: 128, fontWeight: 700 }}>
            {profile.name.toUpperCase()}
          </text>
        </motion.svg>
      </div>

      <div className="mx-auto max-w-[1240px] px-5 py-5 md:px-8">
        <p className="text-[11px] text-stone/40">
          © {new Date().getFullYear()} {profile.name}.
        </p>
      </div>
    </footer>
  )
}
