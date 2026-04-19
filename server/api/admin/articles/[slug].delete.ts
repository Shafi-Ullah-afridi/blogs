import { unlinkSync, existsSync } from 'fs'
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

  unlinkSync(filePath)
  return { success: true }
})
