import Magnetic from './Magnetic'

// Pill button: fill wipes up from the bottom on hover, label rolls over.
const styles = {
  moss: 'bg-moss text-stone',
  mossOnDark: 'bg-moss text-stone',
  ink: 'bg-ink text-stone',
  light: 'bg-stone text-ink',
  outline: 'border border-ink text-ink hover:border-moss',
  outlineLight: 'border border-stone/40 text-stone',
}
const fills = { moss: 'bg-ink', mossOnDark: 'bg-mint', ink: 'bg-moss', light: 'bg-mint', outline: 'bg-moss', outlineLight: 'bg-stone' }
const hoverText = { mossOnDark: 'hover:text-ink', outline: 'hover:text-stone', outlineLight: 'hover:text-ink' }

export default function Button({ children, href, onClick, variant = 'moss', type, external, className = '', arrow = false, disabled }) {
  const Tag = href ? 'a' : 'button'
  const extra = external ? { target: '_blank', rel: 'noopener noreferrer' } : {}
  return (
    <Magnetic strength={0.25}>
      <Tag
        href={href}
        onClick={onClick}
        type={type}
        disabled={disabled}
        {...extra}
        className={`group relative inline-flex h-12 items-center gap-2 overflow-hidden rounded-full px-6 text-[15px] font-medium transition-colors duration-300 disabled:opacity-60 ${styles[variant]} ${hoverText[variant] || ''} ${className}`}
      >
        <span className={`absolute inset-0 translate-y-full rounded-full transition-transform duration-500 ease-out group-hover:translate-y-0 ${fills[variant]}`} />
        <span className="relative block overflow-hidden">
          <span className="block transition-transform duration-500 ease-out group-hover:-translate-y-full">{children}</span>
          <span className="absolute inset-0 block translate-y-full transition-transform duration-500 ease-out group-hover:translate-y-0">{children}</span>
        </span>
        {arrow && (
          <span className="relative inline-block transition-transform duration-500 ease-out group-hover:translate-x-1 group-hover:-rotate-45" aria-hidden>
            →
          </span>
        )}
      </Tag>
    </Magnetic>
  )
}
