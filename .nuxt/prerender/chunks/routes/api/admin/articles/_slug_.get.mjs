import { defineEventHandler, getHeader, createError, getRouterParam } from 'file://E:/blog_web_ads/node_modules/h3/dist/index.mjs';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const ADMIN_PASS = process.env.ADMIN_PASSWORD || "admin123";
const _slug__get = defineEventHandler(async (event) => {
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
  const raw = readFileSync(filePath, "utf-8");
  const fmMatch = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  const fm = { slug };
  let bodyContent = raw;
  if (fmMatch) {
    fmMatch[1].split("\n").forEach((line) => {
      const colonIdx = line.indexOf(":");
      if (colonIdx > -1) {
        const key = line.slice(0, colonIdx).trim();
        let val = line.slice(colonIdx + 1).trim().replace(/^"|"$/g, "");
        try {
          if (val.startsWith("[") && val.endsWith("]")) {
            val = JSON.parse(val);
          }
        } catch (e) {
        }
        fm[key] = val;
      }
    });
    bodyContent = fmMatch[2].trim();
  }
  return { ...fm, content: bodyContent };
});

export { _slug__get as default };
//# sourceMappingURL=_slug_.get.mjs.map
