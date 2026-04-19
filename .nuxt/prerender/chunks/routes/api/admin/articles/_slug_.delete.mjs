import { defineEventHandler, getHeader, createError, getRouterParam } from 'file://E:/blog_web_ads/node_modules/h3/dist/index.mjs';
import { existsSync, unlinkSync } from 'node:fs';
import { join } from 'node:path';

const ADMIN_PASS = process.env.ADMIN_PASSWORD || "admin123";
const _slug__delete = defineEventHandler(async (event) => {
  const auth = getHeader(event, "authorization") || "";
  const token = auth.replace("Bearer ", "");
  if (token !== ADMIN_PASS) {
    throw createError({ statusCode: 401, message: "Unauthorised" });
  }
  const slug = getRouterParam(event, "slug");
  const filePath = join(process.cwd(), "content", "articles", `${slug}.md`);
  if (!existsSync(filePath)) {
    throw createError({ statusCode: 404, message: "Article not found" });
  }
  unlinkSync(filePath);
  return { success: true };
});

export { _slug__delete as default };
//# sourceMappingURL=_slug_.delete.mjs.map
