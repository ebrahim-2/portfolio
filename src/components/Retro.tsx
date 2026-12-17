'use client'
import { useState, useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
const stops = [
  ['2019', 'JavaScript', 'GroceriStar'],
  ['2020', 'Flutter', 'Freelancing'],
  ['2022', 'Full stack', 'Move Forward'],
  ['2023', 'Bookings', 'Ehjezlee'],
  ['2024', 'AI search', 'Ehjezlee'],
  ['2026', 'Mosaed', 'Founder'],
]
export default function Retro() {
  const host = useRef<HTMLDivElement>(null)
  const [index, setIndex] = useState(stops.length - 1)
  const [ready, setReady] = useState(false)
  const update = useRef<(stop: string[]) => void>(() => {})
  useEffect(() => {
    let gone = false,
      cleanup = () => {}
    const parent = host.current!
    if (!window.WebGL2RenderingContext) return
    import('./computer')
      .then(({ computer }) => {
        if (gone) return
        const scene = computer(parent)
        update.current = scene.draw
        cleanup = scene.dispose
        setReady(true)
      })
      .catch(() => {
        /* The poster and milestone links work without WebGL. */
      })
    return () => {
      gone = true
      cleanup()
    }
  }, [])
  useEffect(() => {
    if (ready) update.current(stops[index])
  }, [index, ready])
  const [year, topic, role] = stops[index]
  return (
    <div className="machine">
      <div
        ref={host}
        className="model"
        aria-hidden="true"
        style={{
          backgroundImage: ready ? 'none' : `url(/terminal-${year}.webp)`,
        }}
      />
      <div className="dial">
        <button
          aria-label="Previous milestone"
          onClick={() => setIndex((index + stops.length - 1) % stops.length)}
        >
          <ChevronLeft />
        </button>
        <a href={'#year-' + year} aria-live="polite">
          {year} / {topic} <span className="sr-only">{role}</span>
        </a>
        <button
          aria-label="Next milestone"
          onClick={() => setIndex((index + 1) % stops.length)}
        >
          <ChevronRight />
        </button>
      </div>
    </div>
  )
}
