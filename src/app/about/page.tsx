import Image from 'next/image'
import Link from 'next/link'
import { Resume } from '@/components/Resume'
import { SocialLinks } from '@/components/Footer'
import portrait from '@/images/portrait-2.jpg'

export const metadata = {
  title: 'About',
  description:
    'How I went from learning JavaScript in Sana’a to building Mosaed and booking platforms in Yemen.',
}

export default function About() {
  return (
    <>
      <section className="about page-heading">
        <div>
          <h1>About me</h1>
          <p className="lead">
            I’m Ebrahim Alkhamesi, a software engineer and founder in Sana’a,
            Yemen.
          </p>
          <p>
            I taught myself to code with JavaScript and Python. Remote
            internships and freelance projects took me from small experiments to
            shipping apps for clients.
          </p>
          <p>
            At Move Forward, I led development of{' '}
            <Link className="text-link" href="/projects/ehjezlee-platform">
              Ehjezlee
            </Link>{' '}
            and rebuilt{' '}
            <Link className="text-link" href="/projects/malaeb-yemen">
              Malaeb
            </Link>{' '}
            from scratch. I built the mobile app and admin dashboard, designed
            the database and wrote the booking API.
          </p>
          <p>
            Today I’m building{' '}
            <Link className="text-link" href="/projects/mosaed">
              Mosaed
            </Link>
            . My favorite engineering question came from a very ordinary moment
            at a shop counter. How do you record a sale on credit when the
            internet drops, then make sure both people can check the balance?
          </p>
          <SocialLinks />
        </div>
        <Image src={portrait} priority alt="Ebrahim Alkhamesi" />
      </section>
      <Resume />
    </>
  )
}
