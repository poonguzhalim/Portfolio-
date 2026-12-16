import { useEffect, useState } from 'react'
import { X, ChevronLeft, ChevronRight, ImageIcon } from 'lucide-react'
import Section from './Section'
import { gallery } from '../data'

function Pic({ item, className }) {
  const [ok, setOk] = useState(true)
  if (!ok) return <div className={`pic-ph ${className || ''}`}><ImageIcon size={28} aria-hidden="true" /><small>Add {item.src.replace('/images/', 'public/images/')}</small></div>
  return <img className={className} src={item.src} alt={item.caption} loading="lazy" decoding="async" onError={() => setOk(false)} />
}

export default function Gallery() {
  const [i, setI] = useState(null)
  const n = gallery.length
  useEffect(() => {
    if (i === null) return
    const key = (e) => {
      if (e.key === 'Escape') setI(null)
      if (e.key === 'ArrowRight') setI((x) => (x + 1) % n)
      if (e.key === 'ArrowLeft') setI((x) => (x - 1 + n) % n)
    }
    document.addEventListener('keydown', key)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', key); document.body.style.overflow = '' }
  }, [i, n])
  return (
    <Section id="gallery" title="Gallery">
      <div className="gallery">
        {gallery.map((g, k) => (
          <button key={g.src} className="g-item reveal" onClick={() => setI(k)} aria-label={`Open ${g.caption}`}>
            <Pic item={g} />
          </button>
        ))}
      </div>
      {i !== null && (
        <div className="overlay" onClick={() => setI(null)}>
          <div className="lightbox" role="dialog" aria-modal="true" aria-label="Image preview" onClick={(e) => e.stopPropagation()}>
            <button className="icon-btn close" onClick={() => setI(null)} aria-label="Close preview" autoFocus><X size={18} /></button>
            <button className="icon-btn prev" onClick={() => setI((i - 1 + n) % n)} aria-label="Previous image"><ChevronLeft size={20} /></button>
            <Pic item={gallery[i]} className="lb-img" />
            <button className="icon-btn next" onClick={() => setI((i + 1) % n)} aria-label="Next image"><ChevronRight size={20} /></button>
            <p className="caption">{gallery[i].caption} ({i + 1}/{n})</p>
          </div>
        </div>
      )}
    </Section>
  )
}
