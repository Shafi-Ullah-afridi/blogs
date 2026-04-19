import { _ as _sfc_main$1 } from "./BlogCard-BRTMdO__.js";
import { defineComponent, ref, withAsyncContext, computed, mergeProps, unref, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr, ssrInterpolate, ssrRenderList } from "vue/server-renderer";
import { useRoute } from "vue-router";
import { Search } from "lucide-vue-next";
import "E:/blog_web_ads/node_modules/nuxt/node_modules/hookable/dist/index.mjs";
import { u as useAsyncData } from "./asyncData-xOcPoIiy.js";
import { q as queryContent } from "./query-BhIhvd7a.js";
import { a as useSeoMeta } from "./v3-CHw1voL2.js";
import "./nuxt-link-oTF-Cd1d.js";
import "E:/blog_web_ads/node_modules/ufo/dist/index.mjs";
import "../server.mjs";
import "E:/blog_web_ads/node_modules/ofetch/dist/node.mjs";
import "#internal/nuxt/paths";
import "E:/blog_web_ads/node_modules/unctx/dist/index.mjs";
import "E:/blog_web_ads/node_modules/h3/dist/index.mjs";
import "E:/blog_web_ads/node_modules/defu/dist/defu.mjs";
import "E:/blog_web_ads/node_modules/klona/dist/index.mjs";
import "E:/blog_web_ads/node_modules/perfect-debounce/dist/index.mjs";
import "E:/blog_web_ads/node_modules/@nuxt/content/node_modules/ohash/dist/index.mjs";
import "./preview-B7sKIaQq.js";
import "E:/blog_web_ads/node_modules/cookie-es/dist/index.mjs";
import "E:/blog_web_ads/node_modules/destr/dist/index.mjs";
import "E:/blog_web_ads/node_modules/ohash/dist/index.mjs";
import "E:/blog_web_ads/node_modules/nuxt/node_modules/@unhead/vue/dist/index.mjs";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "search",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const route = useRoute();
    const searchQuery = ref(route.query.q || "");
    const { data: allArticles, pending } = ([__temp, __restore] = withAsyncContext(() => useAsyncData("all-search-articles", () => queryContent("articles").find())), __temp = await __temp, __restore(), __temp);
    const filteredArticles = computed(() => {
      if (!searchQuery.value || !allArticles.value) return [];
      const q = searchQuery.value.toLowerCase();
      return allArticles.value.filter((article) => {
        return article.title && article.title.toLowerCase().includes(q) || article.description && article.description.toLowerCase().includes(q) || article.excerpt && article.excerpt.toLowerCase().includes(q) || article.tags && article.tags.some((t) => t.toLowerCase().includes(q));
      });
    });
    useSeoMeta({
      title: "Search | MediGuide"
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_BlogCard = _sfc_main$1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "max-w-4xl mx-auto w-full pt-8" }, _attrs))}><div class="mb-10 text-center"><h1 class="font-serif font-bold text-4xl text-text mb-6">Search Articles</h1><div class="relative max-w-2xl mx-auto">`);
      _push(ssrRenderComponent(unref(Search), { class: "absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" }, null, _parent));
      _push(`<input${ssrRenderAttr("value", searchQuery.value)} type="text" placeholder="Search topics, exams, jobs..." class="w-full pl-12 pr-4 py-4 rounded-full border-2 border-border focus:outline-none focus:border-primary shadow-sm text-text bg-white text-lg transition-colors"></div></div>`);
      if (unref(pending)) {
        _push(`<div class="text-center py-12 text-muted animate-pulse"> Searching... </div>`);
      } else if (filteredArticles.value && filteredArticles.value.length > 0) {
        _push(`<div><p class="text-muted mb-6 text-center">Found ${ssrInterpolate(filteredArticles.value.length)} results for &quot;${ssrInterpolate(searchQuery.value)}&quot;</p><div class="flex flex-col gap-6"><!--[-->`);
        ssrRenderList(filteredArticles.value, (article) => {
          _push(ssrRenderComponent(_component_BlogCard, {
            key: article._path,
            article
          }, null, _parent));
        });
        _push(`<!--]--></div></div>`);
      } else if (searchQuery.value && !unref(pending)) {
        _push(`<div class="text-center py-16 bg-white rounded-2xl border border-border"><h3 class="font-bold text-xl text-text mb-2">No results found</h3><p class="text-muted mb-6">We couldn&#39;t find any articles matching &quot;${ssrInterpolate(searchQuery.value)}&quot;. Try different keywords.</p></div>`);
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/search.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=search-DRSsTmOB.js.map
