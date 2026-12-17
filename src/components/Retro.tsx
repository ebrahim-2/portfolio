'use client'
import Image from 'next/image'
import { useState, useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import DecryptedText from './DecryptedText'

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
  const swipe = useRef<{ x: number; y: number } | null>(null)
  const scene = useRef<ReturnType<typeof import('./computer').computer> | null>(
    null,
  )
  const [index, setIndex] = useState(5)
  const [ready, setReady] = useState(false)
  const [year, topic, role] = stops[index]
  useEffect(() => {
    let gone = false
    const parent = host.current!
    const reduce = matchMedia('(prefers-reduced-motion: reduce)')
    const limited = (
      navigator as Navigator & { connection?: { saveData?: boolean } }
    ).connection?.saveData
    let started = false
    function load() {
      if (
        started ||
        !window.WebGL2RenderingContext ||
        limited ||
        reduce.matches
      )
        return
      started = true
      import('./computer')
        .then(({ computer }) => {
          if (gone) return
          scene.current = computer(parent)
          setReady(true)
        })
        .catch(() => {
          /* The six pre-rendered screens remain functional. */
        })
    }
    const touch = matchMedia('(pointer: coarse)').matches
    if (!touch) load()
    window.addEventListener('pointerdown', load, { once: true })
    window.addEventListener('keydown', load, { once: true })
    window.addEventListener('scroll', load, { once: true, passive: true })
    const articles = stops.map(([y]) => document.getElementById('year-' + y)!)
    const machine = parent.closest<HTMLElement>('.machine')!
    let last = -1
    function read() {
      const compact = matchMedia('(max-width:800px)').matches
      const threshold = compact
        ? Math.max(260, innerHeight * 0.48)
        : innerHeight * 0.5
      const active = Math.max(
        document.getElementById('journey')!.getBoundingClientRect().top <=
          (compact ? 210 : 100)
          ? 0
          : -1,
        articles.filter((el) => el.getBoundingClientRect().top <= threshold)
          .length - 1,
      )
      if (last !== active) {
        setIndex(active < 0 ? 5 : active)
        last = active
      }
      machine.classList.toggle(
        'compact',
        compact && machine.getBoundingClientRect().bottom <= 205,
      )
    }
    read()
    window.addEventListener('scroll', read, { passive: true })
    window.addEventListener('resize', read)
    return () => {
      gone = true
      window.removeEventListener('pointerdown', load)
      window.removeEventListener('keydown', load)
      window.removeEventListener('scroll', load)
      scene.current?.dispose()
      scene.current = null
      window.removeEventListener('scroll', read)
      window.removeEventListener('resize', read)
    }
  }, [])
  useEffect(() => {
    if (ready) scene.current?.draw(stops[index])
  }, [index, ready])
  function change(offset: number) {
    const next = (index + offset + stops.length) % stops.length
    setIndex(next)
    if (document.getElementById('journey')!.getBoundingClientRect().top < 220)
      document.getElementById('year-' + stops[next][0])?.scrollIntoView()
  }
  return (
    <div className="machine">
      <div className="console-body">
        <div
          className="model"
          ref={host}
          aria-hidden="true"
          onTouchStart={(e) => {
            const t = e.touches[0]
            swipe.current =
              e.touches.length === 1 ? { x: t.clientX, y: t.clientY } : null
          }}
          onTouchCancel={() => (swipe.current = null)}
          onTouchEnd={(e) => {
            const start = swipe.current
            swipe.current = null
            if (!start) return
            const dx = e.changedTouches[0].clientX - start.x,
              dy = e.changedTouches[0].clientY - start.y
            if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.6)
              change(dx < 0 ? 1 : -1)
          }}
        >
          {!ready && (
            <Image
              priority={year === '2026'}
              loading={year === '2026' ? undefined : 'eager'}
              fetchPriority="high"
              src={'/terminal-' + year + '.webp'}
              alt=""
              width={800}
              height={720}
              className="pointer-events-none absolute inset-0 h-full w-full"
            />
          )}
        </div>
        <div className="controls">
          <div className="dial">
            <button aria-label="Previous milestone" onClick={() => change(-1)}>
              <ChevronLeft />
            </button>
            <a
              href={'#year-' + year}
              aria-label={year + ' / ' + topic + ' / ' + role}
            >
              {year} /{' '}
              <DecryptedText
                key={year}
                text={topic}
                speed={32}
                maxIterations={6}
                animateOn="view"
                characters="ABCDE0123456789"
              />
            </a>
            <button aria-label="Next milestone" onClick={() => change(1)}>
              <ChevronRight />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
