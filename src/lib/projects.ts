import glob from 'fast-glob'

export interface Project {
  slug?: string
  title: string
  description: string
  date: string
  role: string
  company: string
  technologies: string[]
  image?: string
  liveUrl?: string
  githubUrl?: string
}

export interface ProjectWithSlug extends Project {
  slug: string
}

async function importProject(
  projectFilename: string,
): Promise<ProjectWithSlug> {
  let { project } = (await import(`../app/projects/${projectFilename}`)) as {
    default: React.ComponentType
    project: Project
  }

  return {
    ...project,
    slug: projectFilename.replace(/(\/page)?\.mdx$/, ''),
  }
}

export async function getAllProjects() {
  let projectFilenames = await glob('*/page.mdx', {
    cwd: './src/app/projects',
  })

  let projects = await Promise.all(projectFilenames.map(importProject))

  return projects.sort((a, z) => +new Date(z.date) - +new Date(a.date))
}
