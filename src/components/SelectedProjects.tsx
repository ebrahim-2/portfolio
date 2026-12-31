import Link from 'next/link'
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'

export const selected = [
  {
    name: 'Ehjezlee',
    slug: 'ehjezlee-platform',
    description: 'Chalet and farm bookings with AI-powered search.',
    image: 'ehjezlee-app',
    alt: 'Ehjezlee property search with chalet photos',
  },
  {
    name: 'Malaeb Yemen',
    slug: 'malaeb-yemen',
    description:
      'I built the mobile app, dashboard, API and database from scratch.',
    image: 'malaeb-play',
    alt: 'Malaeb venue search and pitch prices beside two illustrated footballers',
  },
]

export function Preview({ item }: { item: (typeof selected)[number] }) {
  return (
    <div className={`preview ${item.image}`}>
      <Image
        src={`/projects/${item.image}.webp`}
        alt={item.alt}
        width={item.image === 'malaeb-play' ? 1200 : 720}
        height={item.image === 'malaeb-play' ? 1600 : 1280}
      />
    </div>
  )
}

export function SelectedProjects() {
  return (
    <div className="selected">
      {selected.map((item) => (
        <Link key={item.slug} href={`/projects/${item.slug}`}>
          <Preview item={item} />
          <h3>
            {item.name} <ArrowUpRight />
          </h3>
          <p>{item.description}</p>
        </Link>
      ))}
    </div>
  )
}
