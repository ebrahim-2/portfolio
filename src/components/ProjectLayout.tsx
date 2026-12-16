import Link from 'next/link'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { Prose } from './Prose'
import { Preview, selected } from './SelectedProjects'
import type { Project } from '@/lib/projects'

export function ProjectLayout({
  project,
  children,
  showcase,
}: {
  project: Project
  children: React.ReactNode
  showcase?: React.ReactNode
}) {
  const featured = selected.find((p) => p.slug === project.slug)
  const back = (
    <Link className="inline-link" href="/projects">
      <ArrowLeft size={17} /> All projects
    </Link>
  )
  return (
    <article className="project">
      <header className="page-heading">
        {back}
        <div className="project-title">
          <h1>{project.title}</h1>
          {project.liveUrl && (
            <a
              className="pill"
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {project.liveUrl.startsWith('https://play.google.com/')
                ? 'View on Google Play'
                : 'Visit ' + project.title}{' '}
              <ArrowUpRight />
            </a>
          )}
          {project.githubUrl && (
            <a className="inline-link" href={project.githubUrl}>
              Source code <ArrowUpRight size={17} />
            </a>
          )}
        </div>
        <p className="lead">{project.description}</p>
      </header>
      {showcase}
      <div className="project-body">
        <aside>
          {featured && <Preview item={featured} />}
          <dl>
            <dt>Role</dt>
            <dd>{project.role}</dd>
            {project.company !== project.title && (
              <>
                <dt>Company</dt>
                <dd>{project.company}</dd>
              </>
            )}
            <dt>Year</dt>
            <dd>{project.date.slice(0, 4)}</dd>
            <dt>Built with</dt>
            <dd>{project.technologies.join(', ')}</dd>
          </dl>
        </aside>
        <Prose className="story" data-mdx-content>
          {children}
          {back}
        </Prose>
      </div>
    </article>
  )
}
