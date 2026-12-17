'use client'
import Image from 'next/image'
import { useCallback, useState, useEffect, useRef } from 'react'
import {
  ChevronLeft,
  ChevronRight,
  Power,
  Terminal,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react'
import DecryptedText from './DecryptedText'

const stops = [
  ['2019', 'JavaScript', 'GroceriStar'],
  ['2020', 'Flutter', 'Freelancing'],
  ['2022', 'Full stack', 'Move Forward'],
  ['2023', 'Bookings', 'Ehjezlee'],
  ['2024', 'AI search', 'Ehjezlee'],
  ['2026', 'Mosaed', 'Founder'],
]
const commands: Record<string, string> = {
  skills: '#skills',
  projects: '/projects',
  journey: '#journey',
  contact: '#contact',
  mosaed: '#demo',
}
const help =
  'Available commands: help, journey, skills, projects, mosaed, contact, exit.'

export default function Retro() {
  const host = useRef<HTMLDivElement>(null)
  const modal = useRef<HTMLDialogElement>(null)
  const swipe = useRef<{ x: number; y: number } | null>(null)
  const scene = useRef<ReturnType<typeof import('./computer').computer> | null>(
    null,
  )
  const audio = useRef<AudioContext | null>(null)
  const [index, setIndex] = useState(5)
  const [sound, setSound] = useState(false)
  const [ready, setReady] = useState(false)
  const [on, setOn] = useState(true)
  const [message, setMessage] = useState(help)
  const [year, topic, role] = stops[index]
  const beep = useCallback(() => {
    const ac = audio.current
    if (!ac || ac.state !== 'running') return
    const oscillator = ac.createOscillator(),
      gain = ac.createGain()
    oscillator.type = 'triangle'
    oscillator.frequency.value = 460
    gain.gain.setValueAtTime(0.055, ac.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 0.09)
    oscillator.connect(gain).connect(ac.destination)
    oscillator.start()
    oscillator.stop(ac.currentTime + 0.1)
  }, [])
  const toggle = useCallback(() => {
    setOn((v) => !v)
    beep()
  }, [beep])
  function open() {
    setOn(true)
    setMessage(help)
    modal.current?.showModal()
    modal.current?.querySelector('input')?.focus()
  }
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
          scene.current = computer(parent, toggle, open)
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
      void audio.current?.close()
      window.removeEventListener('scroll', read)
      window.removeEventListener('resize', read)
    }
  }, [toggle])
  useEffect(() => {
    if (ready) scene.current?.draw(stops[index], on)
  }, [index, on, ready])
  function change(offset: number) {
    const next = (index + offset + stops.length) % stops.length
    setIndex(next)
    setOn(true)
    beep()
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
          style={{
            opacity: !on && !ready ? 0.24 : 1,
          }}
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
          <div className="hardware">
            <button
              onClick={toggle}
              aria-pressed={on}
              aria-label="Computer power"
              title="Computer power"
            >
              <Power />
            </button>
            <button onClick={open} aria-label="Open terminal">
              <Terminal />
              Terminal
            </button>
            <button
              title="Sound"
              aria-label="Sound"
              aria-pressed={sound}
              onClick={async () => {
                if (sound) {
                  await audio.current?.suspend()
                  setSound(false)
                } else {
                  audio.current ??= new AudioContext()
                  await audio.current.resume()
                  setSound(true)
                  beep()
                }
              }}
            >
              {sound ? <Volume2 /> : <VolumeX />}
            </button>
          </div>
        </div>
      </div>
      <dialog ref={modal} aria-label="Portfolio terminal" className="shell">
        <button
          aria-label="Close terminal"
          onClick={() => modal.current?.close()}
        >
          <X />
        </button>
        <h2>ebrahim.pro / terminal</h2>
        <p role="status">{message}</p>
        <form
          onSubmit={(e) => {
            e.preventDefault()
            const input = e.currentTarget.elements.namedItem(
              'command',
            ) as HTMLInputElement
            const cmd = input.value.toLowerCase().trim()
            input.value = ''
            if (cmd === 'exit') modal.current?.close()
            else if (Object.hasOwn(commands, cmd)) {
              modal.current?.close()
              location.assign(commands[cmd])
            } else
              setMessage(cmd === 'help' ? help : 'Unknown command. ' + help)
          }}
        >
          <label>
            &gt;{' '}
            <input
              autoComplete="off"
              aria-label="Command"
              name="command"
              placeholder="Type a command"
              onChange={(e) => {
                scene.current?.type(
                  e.target.value.charCodeAt(e.target.value.length - 1) || 0,
                )
                beep()
              }}
            />
          </label>
          <button>Run</button>
        </form>
      </dialog>
    </div>
  )
}
