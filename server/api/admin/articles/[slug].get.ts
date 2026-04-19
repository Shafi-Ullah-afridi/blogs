import { readFileSync, existsSync } from 'fs'
import { join } from 'path'

const ADMIN_PASS = process.env.ADMIN_PASSWORD || 'admin123'

export default defineEventHandler(async (event) => {
  const auth = getHeader(event, 'authorization') || ''
  const token = auth.replace('Bearer ', '')
  if (token !== ADMIN_PASS) {
    throw createError({ statusCode: 401, message: 'Unauthorised' })
  }

  const slug = getRouterParam(event, 'slug')
  const filePath = join(process.cwd(), 'content', 'articles', `${slug}.md`)

  if (!existsSync(filePath)) {
    throw createError({ statusCode: 404, message: 'Article not found' })
  }

  const raw = readFileSync(filePath, 'utf-8')
  const fmMatch = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/)

  const fm: Record<string, any> = { slug }
  let bodyContent = raw

  if (fmMatch) {
    fmMatch[1].split('\n').forEach(line => {
      const colonIdx = line.indexOf(':')
      if (colonIdx > -1) {
        const key = line.slice(0, colonIdx).trim()
        let val: any = line.slice(colonIdx + 1).trim().replace(/^"|"$/g, '')
        try {
          if (val.startsWith('[') && val.endsWith(']')) {
            val = JSON.parse(val)
          }
        } catch (e) {}
        fm[key] = val
      }
    })
    bodyContent = fmMatch[2].trim()
  }

  return { ...fm, content: bodyContent }
})
