import { readdirSync, readFileSync } from 'fs'
import { join } from 'path'

const ADMIN_PASS = process.env.ADMIN_PASSWORD || 'admin123'

export default defineEventHandler(async (event) => {
  // Auth
  const auth = getHeader(event, 'authorization') || ''
  const token = auth.replace('Bearer ', '')
  if (token !== ADMIN_PASS) {
    throw createError({ statusCode: 401, message: 'Unauthorised' })
  }

  const articlesDir = join(process.cwd(), 'content', 'articles')
  let files: string[] = []
  try {
    files = readdirSync(articlesDir).filter(f => f.endsWith('.md'))
  } catch {
    return []
  }

  const articles = files.map(filename => {
    const slug = filename.replace(/\.md$/, '')
    const content = readFileSync(join(articlesDir, filename), 'utf-8')

    // Parse frontmatter
    const fm: Record<string, any> = { slug }
    const fmMatch = content.match(/^---\n([\s\S]*?)\n---/)
    if (fmMatch) {
      fmMatch[1].split('\n').forEach(line => {
        const [key, ...rest] = line.split(':')
        if (key && rest.length) {
          const val = rest.join(':').trim().replace(/^"|"$/g, '')
          fm[key.trim()] = val
        }
      })
    }
    return fm
  })

  // Sort by date desc
  articles.sort((a, b) => {
    const da = a.date ? new Date(a.date).getTime() : 0
    const db = b.date ? new Date(b.date).getTime() : 0
    return db - da
  })

  return articles
})
