import { c as defineEventHandler, g as getHeader, e as createError, f as getRouterParam } from '../../../../_/nitro.mjs';
import { existsSync, unlinkSync } from 'fs';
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
