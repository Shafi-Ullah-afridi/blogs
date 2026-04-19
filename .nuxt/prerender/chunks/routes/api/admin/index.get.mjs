import { defineEventHandler, getHeader, createError } from 'file://E:/blog_web_ads/node_modules/h3/dist/index.mjs';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const ADMIN_PASS = process.env.ADMIN_PASSWORD || "admin123";
const index_get = defineEventHandler(async (event) => {
  const auth = getHeader(event, "authorization") || "";
  const token = auth.replace("Bearer ", "");
  if (token !== ADMIN_PASS) {
    throw createError({ statusCode: 401, message: "Unauthorised" });
  }
  const articlesDir = join(process.cwd(), "content", "articles");
  let files = [];
  try {
    files = readdirSync(articlesDir).filter((f) => f.endsWith(".md"));
  } catch {
    return [];
  }
  const articles = files.map((filename) => {
    const slug = filename.replace(/\.md$/, "");
    const content = readFileSync(join(articlesDir, filename), "utf-8");
    const fm = { slug };
    const fmMatch = content.match(/^---\n([\s\S]*?)\n---/);
    if (fmMatch) {
      fmMatch[1].split("\n").forEach((line) => {
        const [key, ...rest] = line.split(":");
        if (key && rest.length) {
          const val = rest.join(":").trim().replace(/^"|"$/g, "");
          fm[key.trim()] = val;
        }
      });
    }
    return fm;
  });
  articles.sort((a, b) => {
    const da = a.date ? new Date(a.date).getTime() : 0;
    const db = b.date ? new Date(b.date).getTime() : 0;
    return db - da;
  });
  return articles;
});

export { index_get as default };
//# sourceMappingURL=index.get.mjs.map
