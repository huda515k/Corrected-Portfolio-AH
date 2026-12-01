import { motion } from 'framer-motion'

export const ease = [0.22, 1, 0.36, 1]

// Text that slides up out of an invisible mask, line by line.
// Pass an array of strings (one per line) or a single string.
export function MaskText({ lines, as: Tag = 'h2', className = '', delay = 0, once = true, stagger = 0.09 }) {
  const arr = Array.isArray(lines) ? lines : [lines]
  return (
    <Tag className={className}>
      {arr.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em]">
          <motion.span
            className="block"
            initial={{ y: '105%' }}
            whileInView={{ y: 0 }}
            viewport={{ once, margin: '-40px' }}
            transition={{ duration: 1, delay: delay + i * stagger, ease }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}

// Simple fade + rise
export function Rise({ children, delay = 0, y = 28, className = '', as = 'div' }) {
  const M = motion[as]
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.9, delay, ease }}
    >
      {children}
    </M>
  )
}

// Small label above section titles:  ● Services  ———
export function Kicker({ children, light = false }) {
  return (
    <motion.p
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className={`mb-5 flex items-center gap-3 text-sm font-medium ${light ? 'text-mint' : 'text-moss'}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${light ? 'bg-mint' : 'bg-moss'}`} />
      {children}
      <motion.span
        className={`h-px w-12 origin-left ${light ? 'bg-mint/50' : 'bg-moss/40'}`}
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.2, ease }}
      />
    </motion.p>
  )
}
