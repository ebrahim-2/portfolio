import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { SocialLinks } from '@/components/Footer'
import { DownloadCV, Resume } from '@/components/Resume'
import { MosaedFeature } from '@/components/Mosaed'
import { SelectedProjects } from '@/components/SelectedProjects'
import portrait from '@/images/portrait.jpg'

export default function Home() {
  return (
    <>
      <section className="intro">
        <div className="identity">
          <Image src={portrait} priority alt="Portrait of Ebrahim Alkhamesi" />
          <h1>Ebrahim Alkhamesi</h1>
        </div>
        <div className="bio">
          <p>
            Software engineer and founder based in Sana’a, Yemen.
            <br /> I’m currently building{' '}
            <Link href="/projects/mosaed" className="text-link">
              Mosaed
            </Link>{' '}
            for mobile and web.
          </p>
          <div className="connections">
            <SocialLinks />
            <DownloadCV />
          </div>
        </div>
      </section>
      <MosaedFeature />
      <section className="block-section">
        <div className="section-head">
          <h2>More work</h2>
          <Link className="inline-link" href="/projects">
            All projects <ArrowRight size={18} />
          </Link>
        </div>
        <SelectedProjects />
      </section>
      <Resume />
    </>
  )
}
