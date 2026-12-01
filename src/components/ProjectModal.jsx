import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { categoryLabel } from '../data/portfolio'
import SmartImage from './SmartImage'
import { ease } from './Reveal'

export default function ProjectModal({ project, onClose }) {
  const closeRef = useRef(null)
  useEffect(() => {
    if (!project) return
    window.__lenis?.stop()
    closeRef.current?.focus()
    const esc = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', esc)
    return () => {
      window.__lenis?.start()
      window.removeEventListener('keydown', esc)
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-end justify-center bg-ink/50 backdrop-blur-sm md:items-center md:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={project.name}
        >
          <motion.div
            onClick={(e) => e.stopPropagation()}
            initial={{ y: 80, opacity: 0, scale: 0.97 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 60, opacity: 0 }}
            transition={{ duration: 0.6, ease }}
            className="relative max-h-[92svh] w-full max-w-3xl overflow-y-auto rounded-t-3xl bg-stone md:rounded-3xl"
            data-lenis-prevent
          >
            <div className="p-3 pb-0">
              <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-clay">
                <SmartImage src={project.img || project.src} alt={project.name} className="h-full w-full object-cover object-top" />
              </div>
            </div>
            <button
              ref={closeRef}
              onClick={onClose}
              className="absolute right-6 top-6 grid h-11 w-11 place-items-center rounded-full bg-stone/90 text-lg backdrop-blur transition-transform duration-300 hover:rotate-90"
              aria-label="Close"
            >
              ✕
            </button>
            <div className="p-6 md:p-9">
              {project.category && <p className="mb-2 text-sm font-medium text-moss">{categoryLabel[project.category]}</p>}
              <h3 className="text-[1.9rem] font-semibold leading-tight">{project.name}</h3>
              <p className="mt-4 text-[16px] leading-relaxed text-mute">{project.description}</p>
              <p className="mb-3 mt-7 text-sm font-medium">Tech stack</p>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((t, i) => (
                  <motion.span
                    key={t}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + i * 0.04 }}
                    className="rounded-full border border-line bg-sand px-3.5 py-1.5 text-[13px]"
                  >
                    {t}
                  </motion.span>
                ))}
              </div>
              {project.href && (
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-moss px-6 text-[15px] font-medium text-stone transition-colors hover:bg-ink"
                >
                  Visit live site ↗
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
