import { type Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getAllProjects } from '@/lib/projects'

export async function generateStaticParams() {
  let projects = await getAllProjects()
  return projects.map((project) => ({
    slug: project.slug,
  }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  let projects = await getAllProjects()
  let project = projects.find((p) => p.slug === slug)

  if (!project) {
    return {}
  }

  return {
    title: project.title,
    description: project.description,
  }
}

export default async function Project({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  let projects = await getAllProjects()
  let project = projects.find((p) => p.slug === slug)

  if (!project) {
    notFound()
  }

  let MDXContent = (await import(`../${slug}/page.mdx`)).default

  return <MDXContent />
}
