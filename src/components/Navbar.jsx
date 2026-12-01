import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { navLinks, profile } from '../data/portfolio'
import { scrollToId } from '../hooks/useLenis'
import Button from './Button'
import { ease } from './Reveal'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')
  const { scrollY } = useScroll()

  // hide while scrolling down, show again when scrolling up
  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setHidden(y > prev && y > 400 && !open)
    setScrolled(y > 30)
  })

  useEffect(() => {
    const ids = navLinks.map((l) => l.href.slice(1))
    const onScroll = () => {
      let cur = 'home'
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.45) cur = id
      }
      setActive(cur)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (open) window.__lenis?.stop()
    else window.__lenis?.start()
  }, [open])

  const go = (href) => (e) => {
    e.preventDefault()
    setOpen(false)
    setTimeout(() => scrollToId(href), open ? 350 : 0)
  }

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: hidden ? -100 : 0 }}
        transition={{ duration: 0.6, ease }}
        className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6"
      >
        <nav
          className={`mx-auto flex max-w-[1240px] items-center justify-between rounded-full py-2 pl-5 pr-2 transition-all duration-500 ${
            scrolled ? 'bg-stone/75 shadow-[0_8px_30px_-12px_rgba(18,20,22,0.25)] ring-1 ring-line/60 backdrop-blur-xl' : ''
          }`}
          aria-label="Main"
        >
          <a href="#home" onClick={go('#home')} className="group flex items-center gap-2.5" aria-label="Abdul Hafeez, home">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-moss font-display text-[13px] font-bold text-stone transition-transform duration-500 ease-out group-hover:rotate-[-8deg]">AH</span>
            <span className="font-display text-[17px] font-bold tracking-tight">ABDUL HAFEEZ</span>
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {navLinks.map((l) => {
              const on = active === l.href.slice(1)
              return (
                <li key={l.href} className="relative">
                  <a href={l.href} onClick={go(l.href)} className={`relative block px-4 py-2 text-sm transition-colors ${on ? 'text-ink' : 'text-mute hover:text-ink'}`}>
                    {l.label}
                    {on && <motion.span layoutId="nav-dot" className="absolute bottom-0 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-moss" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />}
                  </a>
                </li>
              )
            })}
          </ul>

          <div className="flex items-center gap-2">
            <div className="hidden sm:block">
              <Button href={profile.bookDemo} external variant="moss" arrow className="!h-11 !px-5 !text-sm">
                Book a demo
              </Button>
            </div>
            <button
              onClick={() => setOpen((o) => !o)}
              className="relative grid h-11 w-11 place-items-center rounded-full bg-ink text-stone md:hidden"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
            >
              <span className={`absolute h-[1.5px] w-4 bg-current transition-transform duration-300 ${open ? 'rotate-45' : '-translate-y-[3px]'}`} />
              <span className={`absolute h-[1.5px] w-4 bg-current transition-transform duration-300 ${open ? '-rotate-45' : 'translate-y-[3px]'}`} />
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col justify-between bg-ink px-6 pb-10 pt-28 text-stone md:hidden"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <ul>
              {navLinks.map((l, i) => (
                <li key={l.href} className="overflow-hidden border-b border-stone/10">
                  <motion.a
                    href={l.href}
                    onClick={go(l.href)}
                    initial={{ y: '100%' }}
                    animate={{ y: 0 }}
                    transition={{ delay: 0.25 + i * 0.06, duration: 0.7, ease }}
                    className="flex items-baseline justify-between py-4 font-display text-4xl font-semibold tracking-tight"
                  >
                    {l.label}
                    <span className="text-sm font-normal text-mint">0{i + 1}</span>
                  </motion.a>
                </li>
              ))}
            </ul>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="space-y-4">
              <a href={profile.bookDemo} target="_blank" rel="noopener noreferrer" className="flex h-14 items-center justify-center rounded-full bg-moss font-medium text-stone">
                Book a demo →
              </a>
              <p className="text-center text-sm text-stone/50">devabdulhafeez@gmail.com</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
