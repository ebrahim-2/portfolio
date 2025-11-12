import Image from 'next/image'
import Link from 'next/link'

import { Button } from '@/components/Button'
import { Container } from '@/components/Container'
import { GitHubIcon, LinkedInIcon, XIcon } from '@/components/SocialIcons'
import Projects from './projects/page'
import portraitImage from '@/images/portrait.jpg'
import { DownloadCV, Resume } from '@/components/Resume'
import { ScrollReveal } from '@/components/animations/ScrollReveal'
import { MagnetButton } from '@/components/animations/MagnetButton'

function MailIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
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
        d="M2.75 7.75a3 3 0 0 1 3-3h12.5a3 3 0 0 1 3 3v8.5a3 3 0 0 1-3 3H5.75a3 3 0 0 1-3-3v-8.5Z"
        className="fill-zinc-100 stroke-zinc-400 dark:fill-zinc-100/10 dark:stroke-zinc-500"
      />
      <path
        d="m4 6 6.024 5.479a2.915 2.915 0 0 0 3.952 0L20 6"
        className="stroke-zinc-400 dark:stroke-zinc-500"
      />
    </svg>
  )
}

function SocialLink({
  icon: Icon,
  ...props
}: React.ComponentPropsWithoutRef<typeof Link> & {
  icon: React.ComponentType<{ className?: string }>
}) {
  return (
    <Link
      className="group -m-1 p-1"
      target="_blank"
      rel="noopener noreferrer"
      {...props}
    >
      <Icon className="h-6 w-6 fill-zinc-500 transition group-hover:fill-zinc-600 dark:fill-zinc-400 dark:group-hover:fill-zinc-300" />
    </Link>
  )
}

function Newsletter() {
  return (
    <form
      action="/thank-you"
      className="rounded-2xl border border-zinc-100 p-6 dark:border-zinc-700/40"
    >
      <h2 className="flex text-sm font-semibold text-zinc-900 dark:text-zinc-100">
        <MailIcon className="h-6 w-6 flex-none" />
        <span className="ml-3">Stay up to date</span>
      </h2>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
        Get notified when I publish something new, and unsubscribe at any time.
      </p>
      <div className="mt-6 flex">
        <input
          type="email"
          placeholder="Email address"
          aria-label="Email address"
          required
          className="min-w-0 flex-auto appearance-none rounded-md border border-zinc-900/10 bg-white px-3 py-[calc(theme(spacing.2)-1px)] shadow-md shadow-zinc-800/5 placeholder:text-zinc-400 focus:border-teal-500 focus:outline-none focus:ring-4 focus:ring-teal-500/10 sm:text-sm dark:border-zinc-700 dark:bg-zinc-700/[0.15] dark:text-zinc-200 dark:placeholder:text-zinc-500 dark:focus:border-teal-400 dark:focus:ring-teal-400/10"
        />
        <Button type="submit" className="ml-4 flex-none">
          Join
        </Button>
      </div>
    </form>
  )
}

export default function Home() {
  return (
    <>
      {/* Hero Section with DotShader Background */}
      <div className="relative overflow-hidden pb-20">
        {/* DotShader Background - constrained to hero section */}

        {/* Hero Content */}
        <Container className="mt-28">
          <div className="flex flex-col lg:flex-row lg:items-center lg:gap-12">
            <div className="max-w-2xl lg:flex-1">
              <ScrollReveal>
                <h1 className="text-4xl font-bold tracking-tight text-zinc-800 sm:text-5xl dark:text-zinc-100">
                  Self-taught developer, founding startup engineer
                </h1>
              </ScrollReveal>
              <ScrollReveal delay={200}>
                <p className="mt-6 text-base text-zinc-600 dark:text-zinc-400">
                  I&apos;m Ebrahim, a self-taught software developer from
                  Sana&apos;a, Yemen. As a founding developer in a startup, I
                  have worked on diverse projects across mobile, backend, and
                  frontend, taking on leadership roles and collaborating to
                  deliver impactful solutions.
                </p>
              </ScrollReveal>
              <ScrollReveal delay={400}>
                <div className="mt-6">
                  <MagnetButton>
                    <DownloadCV />
                  </MagnetButton>
                </div>
              </ScrollReveal>
              <ScrollReveal delay={600}>
                <div className="mt-6 flex gap-6">
                  <MagnetButton>
                    <SocialLink
                      href="https://x.com/ebrahim_kareem1"
                      aria-label="Follow on X"
                      icon={XIcon}
                    />
                  </MagnetButton>
                  <MagnetButton>
                    <SocialLink
                      href="https://github.com/ebrahim-2"
                      aria-label="Follow on GitHub"
                      icon={GitHubIcon}
                    />
                  </MagnetButton>
                  <MagnetButton>
                    <SocialLink
                      href="https://www.linkedin.com/in/ebrahim-alkamesi-368470187/"
                      aria-label="Follow on LinkedIn"
                      icon={LinkedInIcon}
                    />
                  </MagnetButton>
                </div>
              </ScrollReveal>
            </div>
            <ScrollReveal delay={300}>
              <div className="mt-8 lg:mt-0 lg:flex-none">
                <div className="relative aspect-[4/5] w-64 overflow-hidden rounded-2xl bg-zinc-100 sm:w-80 dark:bg-zinc-800">
                  <Image
                    src={portraitImage}
                    alt="Ebrahim Alkamesi"
                    sizes="(min-width: 640px) 20rem, 16rem"
                    className="absolute inset-0 h-full w-full object-cover"
                    priority
                  />
                </div>
              </div>
            </ScrollReveal>
          </div>
        </Container>
      </div>
      <div className="mt-20 h-px bg-gradient-to-r from-transparent via-zinc-300/30 to-transparent dark:via-zinc-700/30"></div>
      {/* Projects Section */}
      <Container>
        <div className="relative">
          {/* Section separator */}
          <Projects />
        </div>
      </Container>

      <div className="mt-20 h-px bg-gradient-to-r from-transparent via-zinc-300/30 to-transparent dark:via-zinc-700/30"></div>
      {/* Work Section */}
      <Container>
        <div className="relative">
          {/* Section separator */}
          <Resume />
        </div>
      </Container>
    </>
  )
}
