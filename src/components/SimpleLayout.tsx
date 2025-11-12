'use client'

import { Container } from '@/components/Container'
import clsx from 'clsx'
import { ScrollReveal } from './animations/ScrollReveal'

export function SimpleLayout({
  title,
  intro,
  center = false,
  children,
}: {
  title: string
  intro: string
  center?: boolean
  children?: React.ReactNode
}) {
  return (
    <Container className="mt-12 sm:mt-32">
      <header className={clsx(center && 'mx-auto max-w-2xl text-center')}>
        <ScrollReveal>
          <h1
            className={clsx(
              'text-4xl font-bold tracking-tight text-zinc-800 sm:text-5xl dark:text-zinc-100',
              center && 'text-center',
            )}
          >
            {title}
          </h1>
        </ScrollReveal>
        <ScrollReveal delay={100}>
          <div
            className={clsx('mt-6', center ? 'mx-auto max-w-lg' : 'max-w-2xl')}
          >
            <p
              className={clsx(
                'text-base text-zinc-600 dark:text-zinc-400',
                center && 'text-center',
              )}
            >
              {intro}
            </p>
          </div>
        </ScrollReveal>
      </header>
      {children && <div className="mt-16 sm:mt-20">{children}</div>}
    </Container>
  )
}
