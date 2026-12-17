import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { getAllProjects } from '@/lib/projects'
import { MosaedFeature } from '@/components/Mosaed'
import { selected, SelectedProjects } from '@/components/SelectedProjects'

export const metadata = {
  title: 'Work',
  description:
    'Projects across mobile, web and AI, including Mosaed, Ehjezlee and Malaeb Yemen.',
}

export default async function Projects() {
  const projects = (await getAllProjects()).filter(
    (p) =>
      p.slug !== 'mosaed' && !selected.some((item) => item.slug === p.slug),
  )
  return (
    <>
      <header className="page-heading">
        <h1>Selected work</h1>
      </header>
      <MosaedFeature priority />
      <section className="block-section">
        <div className="section-head">
          <h2>Booking platforms</h2>
        </div>
        <SelectedProjects />
      </section>
      <section className="block-section">
        <div className="section-head">
          <h2>Project archive</h2>
        </div>
        <ul className="archive">
          {projects.map((p) => (
            <li key={p.slug}>
              <Link className="index-row" href={`/projects/${p.slug}`}>
                <strong>{p.title}</strong>
                <span>{p.role}</span>
                <small>
                  {p.date.slice(0, 4)} <ArrowUpRight size={18} />
                </small>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
