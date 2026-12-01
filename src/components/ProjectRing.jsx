import { useRef, useState } from 'react'
import { motion, useAnimationFrame, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { featuredProjects } from '../data/portfolio'
import SmartImage from './SmartImage'
import useMedia from '../hooks/useMedia'

/*
  A carousel of the featured projects arranged in a 3D ring.
  - spins slowly on its own
  - spins faster while the page scrolls
  - slows right down when hovered, so cards are easy to click
  - can be dragged / swiped to spin it by hand
  - tilts gently toward the mouse
*/
export default function ProjectRing({ onOpen }) {
  const small = useMedia('(max-width: 767px)')
  // phones show the first 7 so cards don't overlap; a short list is doubled on desktop so the ring looks full
  const items = small ? featuredProjects.slice(0, 7) : featuredProjects.length < 8 ? [...featuredProjects, ...featuredProjects] : featuredProjects
  const n = items.length
  const step = 360 / n
  const radius = small ? 160 : 300
  const cardW = small ? 120 : 138
  const cardH = small ? 156 : 186

  const angle = useMotionValue(0)
  const tiltX = useMotionValue(-6)
  const sTilt = useSpring(tiltX, { stiffness: 60, damping: 18 })
  const rotate = useTransform(angle, (a) => `rotateX(${sTilt.get()}deg) rotateY(${a}deg)`)
  const hovering = useRef(false)
  const drag = useRef({ on: false, x: 0, moved: 0, v: 0 })
  const speed = useRef(-6) // degrees per second
  const lastY = useRef(typeof window !== 'undefined' ? window.scrollY : 0)
  const [grabbing, setGrabbing] = useState(false)

  useAnimationFrame((_, delta) => {
    const dt = Math.min(delta, 50) / 1000
    // scroll velocity gives the ring a push
    const y = window.scrollY
    const dy = y - lastY.current
    lastY.current = y
    const target = hovering.current ? -1.2 : -6
    speed.current += (target - speed.current) * 0.05
    if (!drag.current.on) {
      angle.set(angle.get() + speed.current * dt - dy * 0.12 + drag.current.v)
      drag.current.v *= 0.92 // momentum after a flick
    }
  })

  const down = (e) => {
    drag.current = { on: true, x: e.clientX, moved: 0, v: 0 }
    setGrabbing(true)
    e.currentTarget.setPointerCapture?.(e.pointerId)
  }
  const move = (e) => {
    if (e.pointerType === 'mouse') {
      const r = e.currentTarget.getBoundingClientRect()
      tiltX.set(-6 - ((e.clientY - r.top) / r.height - 0.5) * 14)
    }
    if (!drag.current.on) return
    const dx = e.clientX - drag.current.x
    drag.current.x = e.clientX
    drag.current.moved += Math.abs(dx)
    drag.current.v = dx * 0.25
    angle.set(angle.get() + dx * 0.35)
  }
  const up = () => {
    drag.current.on = false
    setGrabbing(false)
  }

  return (
    <div
      className={`relative flex h-[340px] w-full touch-pan-y overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_14%,black_86%,transparent)] select-none items-center justify-center md:h-[520px] ${grabbing ? 'cursor-grabbing' : 'cursor-grab'}`}
      style={{ perspective: small ? 900 : 1300 }}
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
      onPointerEnter={() => (hovering.current = true)}
      onPointerLeave={() => {
        hovering.current = false
        up()
        tiltX.set(-6)
      }}
      aria-label="Featured projects carousel. Drag to spin."
    >
      {/* soft floor shadow */}
      <div className="absolute bottom-6 left-1/2 h-10 w-[70%] -translate-x-1/2 rounded-[50%] bg-ink/15 blur-2xl md:bottom-10" />
      <motion.div className="relative" style={{ width: cardW, height: cardH, transformStyle: 'preserve-3d', transform: rotate }}>
        {items.map((p, i) => (
          <button
            key={p.id + i}
            type="button"
            data-cursor="Open"
            onClick={() => drag.current.moved < 6 && onOpen(p)}
            className="group absolute inset-0 flex flex-col gap-2 rounded-xl border border-line bg-[#f6f5f1] p-2.5 text-left shadow-[0_24px_50px_-20px_rgba(18,20,22,0.35)] transition-colors duration-300 hover:border-moss"
            style={{ transform: `rotateY(${i * step}deg) translateZ(${radius}px)`, backfaceVisibility: 'hidden' }}
            aria-label={`Open ${p.name}`}
          >
            <span className="relative block flex-1 overflow-hidden rounded-lg">
              <SmartImage src={p.img} alt={p.name} className="pointer-events-none h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105" />
            </span>
            <span className="flex items-center justify-between px-0.5 text-[12px] font-medium md:text-[13px]">
              {p.name}
              <span className="text-moss transition-transform duration-300 group-hover:-rotate-45">→</span>
            </span>
          </button>
        ))}
      </motion.div>
      <p className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 text-xs text-mute md:bottom-2">Drag to spin</p>
    </div>
  )
}
