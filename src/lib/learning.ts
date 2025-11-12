import glob from 'fast-glob'

interface LearningProject {
  title: string
  description: string
  date: string
  technologies: string[]
  liveUrl?: string
  githubUrl?: string
}

export interface LearningProjectWithSlug extends LearningProject {
  slug: string
}

async function importLearningProject(
  projectFilename: string,
): Promise<LearningProjectWithSlug> {
  let { project } = (await import(`../app/learning/${projectFilename}`)) as {
    default: React.ComponentType
    project: LearningProject
  }

  return {
    slug: projectFilename.replace(/(\/page)?\.mdx$/, ''),
    ...project,
  }
}

export async function getAllLearningProjects() {
  let projectFilenames = await glob('*/page.mdx', {
    cwd: './src/app/learning',
  })

  let projects = await Promise.all(projectFilenames.map(importLearningProject))

  return projects.sort((a, z) => +new Date(z.date) - +new Date(a.date))
}
