import { c as defineEventHandler, g as getHeader, e as createError } from '../../../_/nitro.mjs';
import { readdirSync, readFileSync } from 'fs';
import { join } from 'path';
import 'unist-util-visit';
import 'hast-util-to-string';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'vue';
import 'nitropack/dist/runtime/plugin';
import 'node:fs';
import 'node:url';
import 'unified';
import 'mdast-util-to-string';
import 'micromark';
import 'unist-util-stringify-position';
import 'micromark-util-character';
import 'micromark-util-chunked';
import 'micromark-util-resolve-all';
import 'micromark-util-sanitize-uri';
import 'slugify';
import 'remark-parse';
import 'remark-rehype';
import 'remark-mdc';
import 'remark-gfm';
import 'rehype-external-links';
import 'rehype-sort-attribute-values';
import 'rehype-sort-attributes';
import 'rehype-raw';
import 'detab';
import 'github-slugger';
import 'node:path';
import 'ipx';
import 'node:crypto';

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
