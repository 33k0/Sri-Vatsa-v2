import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// The address the site is published at, with no trailing slash, for example
// 'https://example.com'. Search engines need it for the canonical link, the
// sitemap and link previews. Leave it empty until the site has an address.
const SITE_URL = ''

const PERSON = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Sri Vatsa Vuddanti',
  jobTitle: 'Software Developer',
  description: 'Software developer and computer science student at San Jose State University.',
  email: 'mailto:srivatsa.vuddanti@sjsu.edu',
  affiliation: { '@type': 'CollegeOrUniversity', name: 'San Jose State University' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'San Jose State University' },
  knowsAbout: ['Software development', 'Web development', 'Tool-using AI agents', 'Machine learning'],
  sameAs: ['https://www.linkedin.com/in/sri-vatsa-vuddanti-a81b68336/', 'https://github.com/33k0/'],
}

// Adds the parts of the page's SEO that depend on the site's address, and
// writes robots.txt and sitemap.xml into the build.
function siteMeta() {
  const tag = (name, attrs) => ({ tag: name, attrs, injectTo: 'head' })
  return {
    name: 'site-meta',
    transformIndexHtml(html) {
      const person = SITE_URL ? { ...PERSON, url: SITE_URL, image: `${SITE_URL}/og.png` } : PERSON
      const tags = [
        {
          tag: 'script',
          attrs: { type: 'application/ld+json' },
          children: JSON.stringify(person),
          injectTo: 'head',
        },
      ]
      if (!SITE_URL) return { html, tags }
      tags.push(
        tag('link', { rel: 'canonical', href: `${SITE_URL}/` }),
        tag('meta', { property: 'og:url', content: `${SITE_URL}/` }),
      )
      // Link previews need the image's full address.
      return { html: html.replaceAll('content="/og.png"', `content="${SITE_URL}/og.png"`), tags }
    },
    generateBundle() {
      const robots = ['User-agent: *', 'Allow: /']
      if (SITE_URL) {
        robots.push('', `Sitemap: ${SITE_URL}/sitemap.xml`)
        const today = new Date().toISOString().slice(0, 10)
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${SITE_URL}/</loc>
    <lastmod>${today}</lastmod>
  </url>
</urlset>
`,
        })
      }
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots.join('\n') + '\n' })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), siteMeta()],
})
