import { defineEventHandler, getHeader, createError, getRouterParam, readBody } from 'file://E:/blog_web_ads/node_modules/h3/dist/index.mjs';
import { existsSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ADMIN_PASS = process.env.ADMIN_PASSWORD || "admin123";
const _slug__put = defineEventHandler(async (event) => {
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
  const body = await readBody(event);
  const { title, description, content, author, category, tags, date, readTime, relatedSlugs } = body;
  const tagsRaw = Array.isArray(tags) ? tags : (tags || "").split(",");
  const tagsArray = tagsRaw.map((t) => t.trim().toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "").replace(/-+/g, "-").replace(/^-|-$/g, "")).filter(Boolean);
  const relatedRaw = Array.isArray(relatedSlugs) ? relatedSlugs : (relatedSlugs || "").split(",");
  const relatedSlugsArray = relatedRaw.map((s) => s.trim().toLowerCase().replace(/[^a-z0-9-]/g, "")).filter(Boolean);
  const articleDate = date || (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
  const frontmatter = `---
title: "${(title || "").replace(/"/g, "'")}"
description: "${(description || "").replace(/"/g, "'")}"
date: "${articleDate}"
author: "${(author || "Editorial Team").replace(/"/g, "'")}"
category: "${(category || "General").replace(/"/g, "'")}"
tags: [${tagsArray.map((t) => `"${t}"`).join(", ")}]
relatedSlugs: [${relatedSlugsArray.map((s) => `"${s}"`).join(", ")}]
readTime: "${readTime || "5 min read"}"
---

${content}`;
  writeFileSync(filePath, frontmatter, "utf-8");
  return { success: true, slug };
});

export { _slug__put as default };
//# sourceMappingURL=_slug_.put.mjs.map
