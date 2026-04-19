import { _ as __nuxt_component_1 } from "./AdUnit-J_aogwvl.js";
import { _ as _sfc_main$1 } from "./BlogCard-BRTMdO__.js";
import { _ as __nuxt_component_0 } from "./nuxt-link-oTF-Cd1d.js";
import { defineComponent, withAsyncContext, computed, withCtx, createTextVNode, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrInterpolate } from "vue/server-renderer";
import { a as useSeoMeta } from "./v3-CHw1voL2.js";
import { u as useRoute } from "../server.mjs";
import { u as useAsyncData } from "./asyncData-xOcPoIiy.js";
import { q as queryContent } from "./query-BhIhvd7a.js";
import "E:/blog_web_ads/node_modules/ufo/dist/index.mjs";
import "E:/blog_web_ads/node_modules/defu/dist/defu.mjs";
import "E:/blog_web_ads/node_modules/nuxt/node_modules/@unhead/vue/dist/index.mjs";
import "E:/blog_web_ads/node_modules/ofetch/dist/node.mjs";
import "#internal/nuxt/paths";
import "E:/blog_web_ads/node_modules/nuxt/node_modules/hookable/dist/index.mjs";
import "E:/blog_web_ads/node_modules/unctx/dist/index.mjs";
import "E:/blog_web_ads/node_modules/h3/dist/index.mjs";
import "vue-router";
import "E:/blog_web_ads/node_modules/klona/dist/index.mjs";
import "E:/blog_web_ads/node_modules/perfect-debounce/dist/index.mjs";
import "E:/blog_web_ads/node_modules/@nuxt/content/node_modules/ohash/dist/index.mjs";
import "./preview-B7sKIaQq.js";
import "E:/blog_web_ads/node_modules/cookie-es/dist/index.mjs";
import "E:/blog_web_ads/node_modules/destr/dist/index.mjs";
import "E:/blog_web_ads/node_modules/ohash/dist/index.mjs";
const itemsPerPage = 5;
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    useSeoMeta({
      title: "MediGuide - Medical Careers, Exams & Global Healthcare",
      description: "Your definitive guide for medical exams, healthcare careers, international placements, and financial aid specifically tailored for aspiring and practicing doctors globally.",
      ogTitle: "MediGuide - Medical Careers, Exams & Global Healthcare",
      ogDescription: "Your definitive guide for medical exams, healthcare careers, international placements, and financial aid specifically tailored for aspiring and practicing doctors globally."
    });
    const route = useRoute();
    const { data: articles } = ([__temp, __restore] = withAsyncContext(() => useAsyncData("home-articles", () => queryContent("articles").sort({ date: -1 }).find())), __temp = await __temp, __restore(), __temp);
    const allArticles = computed(() => articles.value || []);
    const currentPage = computed(() => {
      const pageStr = route.query.page;
      const pageNum = Number(pageStr);
      if (!isNaN(pageNum) && pageNum > 0) {
        return pageNum;
      }
      return 1;
    });
    const totalPages = computed(() => Math.ceil(allArticles.value.length / itemsPerPage));
    const paginatedArticles = computed(() => {
      const start = (currentPage.value - 1) * itemsPerPage;
      const end = start + itemsPerPage;
      return allArticles.value.slice(start, end);
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AdUnit = __nuxt_component_1;
      const _component_BlogCard = _sfc_main$1;
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(_attrs)}><div class="mb-6">`);
      _push(ssrRenderComponent(_component_AdUnit, { "ad-format": "horizontal" }, null, _parent));
      _push(`</div><div class="flex flex-col gap-6"><!--[-->`);
      ssrRenderList(paginatedArticles.value, (article) => {
        _push(ssrRenderComponent(_component_BlogCard, {
          key: article._path,
          article
        }, null, _parent));
      });
      _push(`<!--]--></div>`);
      if (allArticles.value && allArticles.value.length === 0) {
        _push(`<div class="text-center py-12 text-muted text-sm"> No articles found. Check back soon! </div>`);
      } else {
        _push(`<!---->`);
      }
      if (totalPages.value > 1 || paginatedArticles.value.length > 0) {
        _push(`<div class="my-8">`);
        _push(ssrRenderComponent(_component_AdUnit, { "ad-format": "horizontal" }, null, _parent));
        _push(`</div>`);
      } else {
        _push(`<!---->`);
      }
      if (totalPages.value > 1) {
        _push(`<div class="flex justify-between items-center bg-white border border-border p-4 shadow-sm mb-6"><div class="w-24">`);
        if (currentPage.value > 1) {
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: { query: { page: currentPage.value - 1 } },
            class: "text-primary hover:text-primary/80 transition-colors text-sm font-medium flex items-center gap-1"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(` ← Newer `);
              } else {
                return [
                  createTextVNode(" ← Newer ")
                ];
              }
            }),
            _: 1
          }, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(`</div><span class="text-xs text-muted font-medium uppercase tracking-widest"> Page ${ssrInterpolate(currentPage.value)} of ${ssrInterpolate(totalPages.value)}</span><div class="w-24 text-right">`);
        if (currentPage.value < totalPages.value) {
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: { query: { page: currentPage.value + 1 } },
            class: "text-primary hover:text-primary/80 transition-colors text-sm font-medium flex items-center justify-end gap-1"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(` Older → `);
              } else {
                return [
                  createTextVNode(" Older → ")
                ];
              }
            }),
            _: 1
          }, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(`</div></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=index-cHf0vceu.js.map
