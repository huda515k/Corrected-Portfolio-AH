import { useState } from 'react'

// Real screenshot, or a quiet striped placeholder with the project's name
// until the image is added (run `npm run fetch-images`).
export default function SmartImage({ src, alt, className = '', draggable = false, label = true }) {
  const [failed, setFailed] = useState(!src)
  if (failed) {
    return (
      <div className={`img-fallback flex items-center justify-center ${className}`} role="img" aria-label={alt}>
        {label && <span className="px-2 text-center font-display text-sm font-semibold text-mute/70">{alt}</span>}
      </div>
    )
  }
  return <img src={src} alt={alt} loading="lazy" draggable={draggable} className={className} onError={() => setFailed(true)} />
}
