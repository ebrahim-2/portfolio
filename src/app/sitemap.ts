import type { MetadataRoute } from 'next'
import { getAllProjects } from '@/lib/projects'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await getAllProjects()
  const paths = [
    '/',
    '/about',
    '/uses',
    '/projects',
    ...projects.map((p) => '/projects/' + p.slug),
  ]
  return paths.map((path) => ({
    url: new URL(
      path,
      process.env.NEXT_PUBLIC_SITE_URL || 'https://ebrahim.pro',
    ).href,
  }))
}
