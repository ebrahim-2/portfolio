import rehypePrism from '@mapbox/rehype-prism'
import nextMDX from '@next/mdx'
import remarkGfm from 'remark-gfm'

/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ['js', 'jsx', 'ts', 'tsx', 'mdx'],
  async headers() {
    return ['/terminal-:year.webp', '/projects/:asset*.:ext(webp|svg)'].map(
      (source) => ({
        source,
        headers: [
          {
            key: 'Cache-Control',
            value:
              'public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400',
          },
        ],
      }),
    )
  },
  images: {
    unoptimized: true,
  },
  outputFileTracingIncludes: {
    '/articles/*': ['./src/app/articles/**/*.mdx'],
    '/projects/*': ['./src/app/projects/**/*.mdx'],
    '/learning/*': ['./src/app/learning/**/*.mdx'],
  },
}

const withMDX = nextMDX({
  extension: /\.mdx?$/,
  options: {
    remarkPlugins: [remarkGfm],
    rehypePlugins: [rehypePrism],
  },
})

export default withMDX(nextConfig)
