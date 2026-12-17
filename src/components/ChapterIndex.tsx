'use client'
import { useState, useEffect } from 'react'

export function ChapterIndex({ years }: { years: string[] }) {
  const [current, setCurrent] = useState(years[0])
  useEffect(() => {
    const articles = years.map((year) =>
      document.getElementById('year-' + year),
    )
    const read = () => {
      const active = articles.filter(
        (el) => el && el.getBoundingClientRect().top <= innerHeight * 0.38,
      )
      setCurrent(years[Math.max(0, active.length - 1)])
    }
    read()
    window.addEventListener('scroll', read, { passive: true })
    return () => window.removeEventListener('scroll', read)
  }, [years])
  return (
    <nav aria-label="Chapters" className="chapters">
      {years.map((year) => (
        <a
          href={'#year-' + year}
          key={year}
          aria-current={year === current ? 'location' : undefined}
        >
          {year}
          {year === '2026' ? ' / Mosaed' : ''}
        </a>
      ))}
    </nav>
  )
}
