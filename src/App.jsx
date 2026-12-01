import { useCallback, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { Toaster } from 'react-hot-toast'
import useLenis from './hooks/useLenis'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Stats from './components/Stats'
import About from './components/About'
import Services from './components/Services'
import Featured from './components/Featured'
import Archive from './components/Archive'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ProjectModal from './components/ProjectModal'

export default function App() {
  useLenis()
  const [open, setOpen] = useState(null)
  const close = useCallback(() => setOpen(null), [])
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28 })

  return (
    <>
      <a href="#about" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[300] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-stone">
        Skip to content
      </a>
      <motion.div style={{ scaleX: progress }} className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-moss" />

      <Navbar />
      <main>
        <Hero ready onOpen={setOpen} />
        <Stats />
        <About />
        <Services />
        <Featured onOpen={setOpen} />
        <Archive onOpen={setOpen} />
        <Contact />
      </main>
      <Footer />

      <ProjectModal project={open} onClose={close} />
      <div className="paper" />
      <Toaster position="bottom-center" toastOptions={{ style: { background: '#121416', color: '#ecebe6', borderRadius: '999px', fontSize: 14 } }} />
    </>
  )
}
