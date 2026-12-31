'use client'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
const names = [
  'React Native',
  'TypeScript',
  'Flutter',
  'Next.js',
  'SQLite',
  'PostgreSQL',
  'MongoDB',
  'Python',
  'Supabase',
]
export default function SkillLoop({ total }: { total: number }) {
  const root = useRef<HTMLDivElement>(null)
  const [paused, pause] = useState(false)
  const [visible, show] = useState(false)
  const [count, set] = useState(total)
  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0,
      started = false
    const observer = new IntersectionObserver(([entry]) => {
      show(entry.isIntersecting)
      if (!entry.isIntersecting || media.matches || started) return
      started = true
      const start = performance.now()
      function step(time: number) {
        const fraction = Math.min(1, (time - start) / 650)
        set(Math.ceil(fraction * total))
        if (fraction < 1) frame = requestAnimationFrame(step)
      }
      frame = requestAnimationFrame(step)
    })
    observer.observe(root.current!)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [total])
  return (
    <div ref={root} className="skill-loop">
      <Link href="/projects" className="project-count">
        <b aria-hidden>{count}</b>
        <span className="sr-only">{total}</span> projects
      </Link>
      <div aria-hidden className="belt">
        <div
          style={{
            animationPlayState: paused || !visible ? 'paused' : 'running',
          }}
        >
          {[0, 1].map((k) => (
            <div key={k}>
              {names.map((n) => (
                <span key={n}>{n}</span>
              ))}
            </div>
          ))}
        </div>
      </div>
      <button
        onClick={() => pause(!paused)}
        aria-label={paused ? 'Play skill reel' : 'Pause skill reel'}
      >
        {paused ? <Play /> : <Pause />}
      </button>
    </div>
  )
}
