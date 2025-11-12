'use client'

import Image, { type ImageProps } from 'next/image'
import logoFreelancing from '@/images/logos/freelancing.svg'
import { SimpleLayout } from './SimpleLayout'
import { FadeContent } from './animations/FadeContent'

function BriefcaseIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M2.75 9.75a3 3 0 0 1 3-3h12.5a3 3 0 0 1 3 3v8.5a3 3 0 0 1-3 3H5.75a3 3 0 0 1-3-3v-8.5Z"
        className="fill-zinc-100 stroke-zinc-400 dark:fill-zinc-100/10 dark:stroke-zinc-500"
      />
      <path
        d="M3 14.25h6.249c.484 0 .952-.002 1.316.319l.777.682a.996.996 0 0 0 1.316 0l.777-.682c.364-.32.832-.319 1.316-.319H21M8.75 6.5V4.75a2 2 0 0 1 2-2h2.5a2 2 0 0 1 2 2V6.5"
        className="stroke-zinc-400 dark:stroke-zinc-500"
      />
    </svg>
  )
}

function ArrowDownIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" {...props}>
      <path
        d="M4.75 8.75 8 12.25m0 0 3.25-3.5M8 12.25v-8.5"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

interface Role {
  company: string
  title: string
  logo: ImageProps['src']
  start: string | { label: string; dateTime: string }
  end: string | { label: string; dateTime: string }
}

export function DownloadCV() {
  const handleDownloadCV = () => {
    window.open('/Ebrahim-Al-khamesi-CV.pdf', '_blank')
  }

  return (
    <button
      onClick={handleDownloadCV}
      className="group inline-flex items-center gap-2 rounded-md bg-zinc-50 px-4 py-2 text-sm font-medium text-zinc-900 shadow-sm ring-1 ring-zinc-900/5 transition hover:bg-zinc-100 hover:shadow-md dark:bg-zinc-800/90 dark:text-zinc-200 dark:ring-white/10 dark:hover:bg-zinc-700/90 dark:hover:ring-white/20"
    >
      Download CV
      <ArrowDownIcon className="h-4 w-4 stroke-zinc-400 transition group-hover:stroke-zinc-600 dark:group-hover:stroke-zinc-50" />
    </button>
  )
}

export function Resume() {
  let resume: Array<Role> = [
    {
      company: 'Move Forward',
      title: 'Founding Software Developer',
      logo: '/work/forward.png',
      start: { label: 'May 2022', dateTime: '2022-05' },
      end: {
        label: 'Present',
        dateTime: new Date().getFullYear().toString(),
      },
    },
    {
      company: 'Freelancing',
      title: 'Full-Stack Developer',
      logo: logoFreelancing,
      start: { label: 'Feb 2020', dateTime: '2020-02' },
      end: { label: 'Mar 2022', dateTime: '2022-03' },
    },
    {
      company: 'GroceriStar',
      title: 'JavaScript Developer',
      logo: '/work/grocerystart.png',
      start: { label: 'Mar 2019', dateTime: '2019-03' },
      end: { label: 'Jun 2019', dateTime: '2019-06' },
    },
  ]

  return (
    <SimpleLayout
      title="Work Experience"
      intro="From founding a startup to freelancing globally, I've built diverse solutions across web, mobile, and AI. Here's my professional journey."
    >
      <div className="mx-auto max-w-2xl lg:max-w-5xl">
        <div className="mt-16 sm:mt-20">
          <div className="flex flex-wrap justify-start gap-8 lg:gap-12">
            {resume.map((role, index) => (
              <FadeContent key={role.company} delay={index * 150}>
                <div className="group relative flex min-w-0 max-w-sm flex-1 basis-full flex-col items-start sm:basis-[calc(50%-1rem)] lg:basis-[calc(25%-2.25rem)]">
                  <div className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-md shadow-zinc-800/5 ring-1 ring-zinc-900/5 dark:border dark:border-zinc-700/50 dark:bg-zinc-800 dark:ring-0">
                    <Image
                      src={role.logo}
                      alt=""
                      className="h-6 w-6 rounded-full object-cover"
                      width={24}
                      height={24}
                      unoptimized
                    />
                  </div>
                  <h2 className="mt-4 text-sm font-semibold text-zinc-800 dark:text-zinc-100">
                    {role.company}
                  </h2>
                  <p className="relative z-10 mt-1 text-xs text-zinc-600 dark:text-zinc-400">
                    {role.title}
                  </p>
                  <p className="relative z-10 mt-3 flex text-xs font-medium text-zinc-400 transition dark:text-zinc-200">
                    <time
                      dateTime={
                        typeof role.start === 'string'
                          ? role.start
                          : role.start.dateTime
                      }
                    >
                      {typeof role.start === 'string'
                        ? role.start
                        : role.start.label}
                    </time>
                    <span className="mx-1">—</span>
                    <time
                      dateTime={
                        typeof role.end === 'string'
                          ? role.end
                          : role.end.dateTime
                      }
                    >
                      {typeof role.end === 'string' ? role.end : role.end.label}
                    </time>
                  </p>
                </div>
              </FadeContent>
            ))}
          </div>
        </div>
      </div>
    </SimpleLayout>
  )
}
