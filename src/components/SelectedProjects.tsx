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
    description: 'A booking platform for sports venues across Yemen.',
    image: 'malaeb-app',
    alt: 'Malaeb mobile app showing available sports venues',
  },
]

export function Preview({ item }: { item: (typeof selected)[number] }) {
  return (
    <div className={`preview ${item.image}`}>
      <Image
        src={`/projects/${item.image}.webp`}
        alt={item.alt}
        width={720}
        height={1280}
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
