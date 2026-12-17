'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useTheme } from 'next-themes'
import { ArrowUpRight, Moon, Sun, Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

const navigation = [
  ['Journey', '/#journey'],
  ['Skills', '/#skills'],
  ['Work', '/projects'],
  ['About', '/about'],
  ['Uses', '/uses'],
]

export function Header() {
  const pathname = usePathname()
  const { resolvedTheme, setTheme } = useTheme()
  const [open, setOpen] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  const header = useRef<HTMLElement>(null)
  useEffect(() => {
    if (!open) return
    function closeOutside(e: PointerEvent) {
      if (!header.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', closeOutside)
    return () => document.removeEventListener('pointerdown', closeOutside)
  }, [open])
  return (
    <header
      ref={header}
      className="masthead"
      onKeyDown={(e) => {
        if (e.key === 'Escape' && open) {
          setOpen(false)
          trigger.current?.focus()
        }
      }}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget))
          setOpen(false)
      }}
    >
      <Link
        className="monogram"
        href="/"
        aria-label="Ebrahim Alkhamesi home"
        onClick={() => setOpen(false)}
      >
        <svg viewBox="0 0 66 36" fill="currentColor" aria-hidden="true">
          <path d="M10 2h28l-5 8H16l-1.6 4.3h15.8l-4.6 7.4H12L10.4 26h12.9l-5 8H0L10 2Z" />
          <path d="M22 34 42 2h11l5.8 32h-9.4L46 12 33 34H22Z" />
          <circle cx="40.8" cy="30.1" r="4.1" />
        </svg>
      </Link>
      <button
        className="round menu-toggle"
        aria-controls="main-nav"
        aria-expanded={open}
        aria-label={open ? 'Close menu' : 'Open menu'}
        ref={trigger}
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
      <nav id="main-nav" aria-label="Main" data-open={open}>
        {navigation.map(([label, href]) => (
          <Link
            key={href}
            href={href}
            aria-current={
              pathname === href
                ? 'page'
                : href !== '/' && pathname.startsWith(href + '/')
                  ? 'location'
                  : undefined
            }
            onClick={() => setOpen(false)}
          >
            {label}
          </Link>
        ))}
      </nav>
      <div className="header-actions">
        <button
          className="round theme"
          aria-label="Toggle color theme"
          onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
        >
          <Moon className="moon" />
          <Sun className="sun" />
        </button>
        <a className="pill" href="#contact" onClick={() => setOpen(false)}>
          Let’s talk <ArrowUpRight />
        </a>
      </div>
    </header>
  )
}
