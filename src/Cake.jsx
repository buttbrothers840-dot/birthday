import { useState } from 'react'
import '@fontsource/great-vibes/400.css'
import './cake.css'

// cake first; the garden mounts after the button, so the reel starts from 0
export default function Cake({ children }) {
  const [out, setOut] = useState(false)
  const [open, setOpen] = useState(new URLSearchParams(window.location.search).has('render'))
  if (open) return children
  const blow = () => { setOut(true); setTimeout(() => setOpen(true), 2000) }
  return (
    <main className={`cake-page ${out ? 'out' : ''}`}>
      <h1>Happy Birthday</h1>
      <div className="cake" aria-hidden="true">
        <div className="candles">{[0, 1, 2].map((i) => <span key={i}><i /></span>)}</div>
        <div className="tier top" /><div className="tier base" /><div className="plate" />
      </div>
      <button onClick={blow} disabled={out}>{out ? 'Make a wish…' : 'Blow the candles'}</button>
      {out && Array.from({ length: 60 }, (_, i) => (
        <b key={i} style={{ left: `${(i * 37) % 100}%`, animationDelay: `${(i % 12) * 0.07}s`, background: ['#ff8fab', '#ffd166', '#cdb4ff', '#fff'][i % 4] }} />
      ))}
    </main>
  )
}
