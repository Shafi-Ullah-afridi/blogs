import { _ as __nuxt_component_1 } from './AdUnit-J_aogwvl.mjs';
import { _ as _sfc_main$1 } from './BreadcrumbNav-U8MQZGRO.mjs';
import { _ as __nuxt_component_0 } from './nuxt-link-oTF-Cd1d.mjs';
import _sfc_main$2 from './ContentRenderer-D_SFyeF4.mjs';
import { _ as _sfc_main$3 } from './BlogCard-BRTMdO__.mjs';
import { defineComponent, withAsyncContext, computed, unref, withCtx, createTextVNode, toDisplayString, createVNode, mergeProps, useSSRContext } from 'file://E:/blog_web_ads/node_modules/vue/index.mjs';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderList } from 'file://E:/blog_web_ads/node_modules/vue/server-renderer/index.mjs';
import { useRoute } from 'file://E:/blog_web_ads/node_modules/vue-router/vue-router.node.mjs';
import { u as useAsyncData } from './asyncData-xOcPoIiy.mjs';
import { q as queryContent } from './query-BhIhvd7a.mjs';
import { u as useSeoMeta } from './v3-CHw1voL2.mjs';
import './server.mjs';
import 'file://E:/blog_web_ads/node_modules/ofetch/dist/node.mjs';
import '../_/nitro.mjs';
import 'file://E:/blog_web_ads/node_modules/h3/dist/index.mjs';
import 'file://E:/blog_web_ads/node_modules/ufo/dist/index.mjs';
import 'file://E:/blog_web_ads/node_modules/unist-util-visit/index.js';
import 'file://E:/blog_web_ads/node_modules/hast-util-to-string/index.js';
import 'file://E:/blog_web_ads/node_modules/destr/dist/index.mjs';
import 'file://E:/blog_web_ads/node_modules/nitropack/node_modules/hookable/dist/index.mjs';
import 'file://E:/blog_web_ads/node_modules/node-mock-http/dist/index.mjs';
import 'file://E:/blog_web_ads/node_modules/klona/dist/index.mjs';
import 'file://E:/blog_web_ads/node_modules/defu/dist/defu.mjs';
import 'file://E:/blog_web_ads/node_modules/scule/dist/index.mjs';
import 'file://E:/blog_web_ads/node_modules/radix3/dist/index.mjs';
import 'file://E:/blog_web_ads/node_modules/nitropack/dist/runtime/plugin.mjs';
import 'node:fs';
import 'node:url';
import 'file://E:/blog_web_ads/node_modules/pathe/dist/index.mjs';
import 'file://E:/blog_web_ads/node_modules/unstorage/dist/index.mjs';
import 'file://E:/blog_web_ads/node_modules/@nuxt/content/node_modules/ohash/dist/index.mjs';
import 'file://E:/blog_web_ads/node_modules/@nuxt/content/node_modules/pathe/dist/index.mjs';
import 'file://E:/blog_web_ads/node_modules/unified/index.js';
import 'file://E:/blog_web_ads/node_modules/mdast-util-to-string/index.js';
import 'file://E:/blog_web_ads/node_modules/micromark/index.js';
import 'file://E:/blog_web_ads/node_modules/unist-util-stringify-position/index.js';
import 'file://E:/blog_web_ads/node_modules/micromark-util-character/index.js';
import 'file://E:/blog_web_ads/node_modules/micromark-util-chunked/index.js';
import 'file://E:/blog_web_ads/node_modules/micromark-util-resolve-all/index.js';
import 'file://E:/blog_web_ads/node_modules/micromark-util-sanitize-uri/index.js';
import 'file://E:/blog_web_ads/node_modules/slugify/slugify.js';
import 'file://E:/blog_web_ads/node_modules/remark-parse/index.js';
import 'file://E:/blog_web_ads/node_modules/remark-rehype/index.js';
import 'file://E:/blog_web_ads/node_modules/remark-mdc/dist/index.mjs';
import 'file://E:/blog_web_ads/node_modules/remark-gfm/index.js';
import 'file://E:/blog_web_ads/node_modules/rehype-external-links/index.js';
import 'file://E:/blog_web_ads/node_modules/rehype-sort-attribute-values/index.js';
import 'file://E:/blog_web_ads/node_modules/rehype-sort-attributes/index.js';
import 'file://E:/blog_web_ads/node_modules/rehype-raw/index.js';
import 'file://E:/blog_web_ads/node_modules/detab/index.js';
import 'file://E:/blog_web_ads/node_modules/github-slugger/index.js';
import 'file://E:/blog_web_ads/node_modules/unstorage/drivers/fs.mjs';
import 'file:///E:/blog_web_ads/node_modules/@nuxt/nitro-server/dist/runtime/utils/cache-driver.js';
import 'file://E:/blog_web_ads/node_modules/unstorage/drivers/fs-lite.mjs';
import 'file://E:/blog_web_ads/node_modules/ipx/dist/index.mjs';
import 'file://E:/blog_web_ads/node_modules/ohash/dist/index.mjs';
import 'file://E:/blog_web_ads/node_modules/nuxt/node_modules/hookable/dist/index.mjs';
import 'file://E:/blog_web_ads/node_modules/unctx/dist/index.mjs';
import 'file://E:/blog_web_ads/node_modules/lucide-vue-next/dist/cjs/lucide-vue-next.js';
import './ContentRendererMarkdown-DsODo4tR.mjs';
import 'file://E:/blog_web_ads/node_modules/property-information/index.js';
import './node-DPfXEbjB.mjs';
import './preview-B7sKIaQq.mjs';
import 'file://E:/blog_web_ads/node_modules/cookie-es/dist/index.mjs';
import 'file://E:/blog_web_ads/node_modules/perfect-debounce/dist/index.mjs';
import 'file://E:/blog_web_ads/node_modules/nuxt/node_modules/unhead/dist/plugins.mjs';
import 'file://E:/blog_web_ads/node_modules/nuxt/node_modules/unhead/dist/utils.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "[slug]",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const route = useRoute();
    const slug = route.params.slug;
    const { data: article } = ([__temp, __restore] = withAsyncContext(() => useAsyncData(
      `article-${slug}`,
      () => queryContent("articles").where({ _path: `/articles/${slug}` }).findOne()
    )), __temp = await __temp, __restore(), __temp);
    if (article.value) {
      useSeoMeta({
        title: `${article.value.title} | MediGuide`,
        description: article.value.description || article.value.excerpt,
        ogTitle: article.value.title,
        ogDescription: article.value.description || article.value.excerpt,
        ogImage: article.value.image,
        twitterCard: "summary_large_image",
        articlePublishedTime: article.value.date
      });
    }
    const articleTags = computed(() => {
      var _a;
      const t = (_a = article.value) == null ? void 0 : _a.tags;
      if (!t) return [];
      return Array.isArray(t) ? t : String(t).split(",").map((s) => s.trim()).filter(Boolean);
    });
    const { data: candidateArticles } = ([__temp, __restore] = withAsyncContext(() => useAsyncData(`related-candidates-${slug}`, () => {
      return queryContent("articles").where({ _path: { $ne: `/articles/${slug}` } }).only(["title", "slug", "_path", "description", "excerpt", "date", "author", "category", "tags", "readTime"]).sort({ date: -1 }).limit(50).find();
    })), __temp = await __temp, __restore(), __temp);
    const manuallyRelatedArticles = computed(() => {
      var _a, _b;
      const manualSlugs = (_a = article.value) == null ? void 0 : _a.relatedSlugs;
      if (!manualSlugs) return [];
      const slugArray = Array.isArray(manualSlugs) ? manualSlugs : String(manualSlugs).split(",").map((s) => s.trim()).filter(Boolean);
      if (!slugArray.length) return [];
      return ((_b = candidateArticles.value) == null ? void 0 : _b.filter((a) => {
        const aSlug = a.slug || a._path.split("/").pop();
        return slugArray.includes(aSlug);
      })) || [];
    });
    const otherArticles = computed(() => {
      var _a;
      return ((_a = candidateArticles.value) == null ? void 0 : _a.slice(0, 10)) || [];
    });
    const relatedArticles = computed(() => {
      var _a;
      if (!articleTags.value.length || !((_a = candidateArticles.value) == null ? void 0 : _a.length)) return [];
      return candidateArticles.value.map((a) => {
        const aTags = Array.isArray(a.tags) ? a.tags : String(a.tags || "").split(",").map((s) => s.trim()).filter(Boolean);
        const overlap = aTags.filter((t) => articleTags.value.includes(t)).length;
        return { ...a, _overlap: overlap };
      }).filter((a) => a._overlap > 0).sort((a, b) => b._overlap - a._overlap).slice(0, 4);
    });
    return (_ctx, _push, _parent, _attrs) => {
      var _a;
      const _component_AdUnit = __nuxt_component_1;
      const _component_BreadcrumbNav = _sfc_main$1;
      const _component_NuxtLink = __nuxt_component_0;
      const _component_ContentRenderer = _sfc_main$2;
      const _component_BlogCard = _sfc_main$3;
      if (unref(article)) {
        _push(`<div${ssrRenderAttrs(_attrs)}><div class="mb-4">`);
        _push(ssrRenderComponent(_component_AdUnit, { "ad-format": "horizontal" }, null, _parent));
        _push(`</div>`);
        _push(ssrRenderComponent(_component_BreadcrumbNav, {
          category: (_a = unref(article).category) == null ? void 0 : _a.toLowerCase().replace(/\s+/g, "-"),
          title: unref(article).title
        }, null, _parent));
        _push(`<article class="bg-white border border-border p-5 sm:p-8"><header class="mb-6 border-b border-border pb-5"><h1 class="font-serif font-bold text-2xl sm:text-3xl text-text leading-snug mb-2">${ssrInterpolate(unref(article).title)}</h1><p class="text-xs text-muted">${ssrInterpolate(unref(article).date ? new Date(unref(article).date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }) : "")} `);
        if (unref(article).author) {
          _push(`<!--[--> \xB7 by <strong class="text-text">${ssrInterpolate(unref(article).author)}</strong><!--]-->`);
        } else {
          _push(`<!---->`);
        }
        if (unref(article).category) {
          _push(`<!--[--> \xB7 in `);
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: `/category/${unref(article).category.toLowerCase().replace(/\s+/g, "-")}`,
            class: "text-primary underline hover:text-primary/80 transition-colors"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(unref(article).category)}`);
              } else {
                return [
                  createTextVNode(toDisplayString(unref(article).category), 1)
                ];
              }
            }),
            _: 1
          }, _parent));
          _push(`<!--]-->`);
        } else {
          _push(`<!---->`);
        }
        if (unref(article).readTime) {
          _push(`<!--[--> \xB7 ${ssrInterpolate(unref(article).readTime)}<!--]-->`);
        } else {
          _push(`<!---->`);
        }
        _push(`</p></header><div class="mb-6">`);
        _push(ssrRenderComponent(_component_AdUnit, { "ad-format": "horizontal" }, null, _parent));
        _push(`</div><div class="prose prose-sm sm:prose max-w-none prose-headings:font-serif prose-a:text-primary prose-a:no-underline hover:prose-a:underline">`);
        _push(ssrRenderComponent(_component_ContentRenderer, { value: unref(article) }, {
          empty: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<p${_scopeId}>Content is empty.</p>`);
            } else {
              return [
                createVNode("p", null, "Content is empty.")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div>`);
        if (manuallyRelatedArticles.value.length > 0) {
          _push(`<div class="mt-8 mb-4 pl-3 border-l-2 border-primary/20"><span class="text-xs font-semibold text-muted uppercase tracking-wider block mb-1.5">Related</span><ul class="space-y-1"><!--[-->`);
          ssrRenderList(manuallyRelatedArticles.value, (link) => {
            _push(`<li class="flex items-start gap-1.5"><span class="text-primary mt-0.5 shrink-0 text-xs text-primary/70">\u203A</span>`);
            _push(ssrRenderComponent(_component_NuxtLink, {
              to: `/blog/${link.slug}`,
              class: "text-primary underline text-sm leading-tight font-medium hover:text-primary/80 transition-colors"
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(`${ssrInterpolate(link.title)}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(link.title), 1)
                  ];
                }
              }),
              _: 2
            }, _parent));
            _push(`</li>`);
          });
          _push(`<!--]--></ul></div>`);
        } else {
          _push(`<!---->`);
        }
        if (articleTags.value.length > 0) {
          _push(`<footer class="mt-8 pt-5 border-t border-border"><div class="flex items-start gap-2 flex-wrap text-sm"><span class="text-muted">Tags:</span><!--[-->`);
          ssrRenderList(articleTags.value, (tag, i) => {
            _push(`<!--[-->`);
            _push(ssrRenderComponent(_component_NuxtLink, {
              to: `/tag/${tag}`,
              class: "text-primary underline hover:text-primary/80 transition-colors"
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(`${ssrInterpolate(tag)}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(tag), 1)
                  ];
                }
              }),
              _: 2
            }, _parent));
            if (i < articleTags.value.length - 1) {
              _push(`<span class="text-muted">,</span>`);
            } else {
              _push(`<!---->`);
            }
            _push(`<!--]-->`);
          });
          _push(`<!--]--></div></footer>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</article>`);
        if (otherArticles.value.length > 0) {
          _push(`<div class="mt-6 bg-white border border-border p-5"><h3 class="font-serif font-bold text-lg text-text mb-3 border-b border-border pb-2">More Articles</h3><ul class="space-y-2.5"><!--[-->`);
          ssrRenderList(otherArticles.value, (a) => {
            _push(`<li class="flex items-start gap-2"><span class="text-primary mt-0.5 shrink-0 text-sm">\u203A</span>`);
            _push(ssrRenderComponent(_component_NuxtLink, {
              to: `/blog/${a._path.split("/").pop()}`,
              class: "text-primary underline text-sm leading-snug hover:text-primary/80 transition-colors"
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(`${ssrInterpolate(a.title)}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(a.title), 1)
                  ];
                }
              }),
              _: 2
            }, _parent));
            _push(`</li>`);
          });
          _push(`<!--]--></ul></div>`);
        } else {
          _push(`<!---->`);
        }
        if (relatedArticles.value.length > 0) {
          _push(`<div class="mt-8"><h3 class="font-serif font-bold text-xl text-text mb-4 border-b-2 border-text pb-2">Related Articles</h3><div class="flex flex-col gap-6"><!--[-->`);
          ssrRenderList(relatedArticles.value, (related) => {
            _push(ssrRenderComponent(_component_BlogCard, {
              key: related._path,
              article: related
            }, null, _parent));
          });
          _push(`<!--]--></div></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div>`);
      } else {
        _push(`<div${ssrRenderAttrs(mergeProps({ class: "bg-white border border-border p-8 text-center text-muted text-sm" }, _attrs))}> Article not found. </div>`);
      }
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/blog/[slug].vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=_slug_-Bt2eFUoY.mjs.map
