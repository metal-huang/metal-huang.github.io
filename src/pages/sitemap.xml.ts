import { getCollection } from 'astro:content'

const SITE = 'https://metal-huang.github.io'

function fmtDate(d: Date): string {
  return d.toISOString().slice(0, 10)
}

export async function GET() {
  const posts = (await getCollection('posts', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
  )
  const latest = posts[0]?.data.updated ?? posts[0]?.data.date ?? new Date('2026-12-28T00:00:00Z')
  const today = fmtDate(latest)

  const urls: Array<{ loc: string; lastmod: string; priority: string }> = [
    { loc: `${SITE}/`, lastmod: today, priority: '1.0' },
    { loc: `${SITE}/posts/`, lastmod: today, priority: '0.9' },
    { loc: `${SITE}/projects/`, lastmod: today, priority: '0.9' },
    { loc: `${SITE}/about/`, lastmod: today, priority: '0.6' },
    { loc: `${SITE}/dsh/`, lastmod: '2026-12-28', priority: '0.9' },
    { loc: `${SITE}/dsh/toolchain/`, lastmod: '2026-12-28', priority: '0.9' },
    { loc: `${SITE}/dsh-plugin-toolchain/report/`, lastmod: '2026-12-29', priority: '0.8' },
    { loc: `${SITE}/opencode/doom-loop-report/`, lastmod: '2026-12-28', priority: '0.9' },
    {
      loc: `${SITE}/opencode/doom-loop-report/prior-art.html`,
      lastmod: '2026-12-28',
      priority: '0.8',
    },
    ...posts.map((p) => ({
      loc: `${SITE}/posts/${p.id}/`,
      lastmod: fmtDate(p.data.updated ?? p.data.date),
      priority: '0.8',
    })),
  ]

  const body = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls.map(
      (u) =>
        `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${u.lastmod}</lastmod>\n    <priority>${u.priority}</priority>\n  </url>`,
    ),
    '</urlset>',
  ].join('\n')

  return new Response(body + '\n', {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  })
}
