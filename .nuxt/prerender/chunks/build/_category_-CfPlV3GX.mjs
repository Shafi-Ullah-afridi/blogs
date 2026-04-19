import { _ as _sfc_main$1 } from './BreadcrumbNav-U8MQZGRO.mjs';
import { _ as _sfc_main$2 } from './BlogCard-BRTMdO__.mjs';
import { defineComponent, computed, withAsyncContext, unref, useSSRContext } from 'file://E:/blog_web_ads/node_modules/vue/index.mjs';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderList } from 'file://E:/blog_web_ads/node_modules/vue/server-renderer/index.mjs';
import { useRoute } from 'file://E:/blog_web_ads/node_modules/vue-router/vue-router.node.mjs';
import { u as useAsyncData } from './asyncData-xOcPoIiy.mjs';
import { q as queryContent } from './query-BhIhvd7a.mjs';
import { u as useSeoMeta } from './v3-CHw1voL2.mjs';
import './nuxt-link-oTF-Cd1d.mjs';
import 'file://E:/blog_web_ads/node_modules/ufo/dist/index.mjs';
import './server.mjs';
import 'file://E:/blog_web_ads/node_modules/ofetch/dist/node.mjs';
import '../_/nitro.mjs';
import 'file://E:/blog_web_ads/node_modules/h3/dist/index.mjs';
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
import 'file://E:/blog_web_ads/node_modules/perfect-debounce/dist/index.mjs';
import './preview-B7sKIaQq.mjs';
import 'file://E:/blog_web_ads/node_modules/cookie-es/dist/index.mjs';
import 'file://E:/blog_web_ads/node_modules/nuxt/node_modules/unhead/dist/plugins.mjs';
import 'file://E:/blog_web_ads/node_modules/nuxt/node_modules/unhead/dist/utils.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "[category]",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const route = useRoute();
    const formattedCategory = computed(() => route.params.category.replace(/-/g, " "));
    const catMap = {
      "medical-exams": "Medical Exams",
      "careers": "Careers",
      "finance": "Finance"
    };
    const targetCategory = catMap[route.params.category] || formattedCategory.value;
    const { data: articles } = ([__temp, __restore] = withAsyncContext(() => useAsyncData(`cat-${route.params.category}`, () => {
      return queryContent("articles").where({ category: targetCategory }).sort({ date: -1 }).find();
    })), __temp = await __temp, __restore(), __temp);
    useSeoMeta({
      title: `${targetCategory} | MediGuide Categories`
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_BreadcrumbNav = _sfc_main$1;
      const _component_BlogCard = _sfc_main$2;
      _push(`<div${ssrRenderAttrs(_attrs)}>`);
      _push(ssrRenderComponent(_component_BreadcrumbNav, {
        category: unref(route).params.category
      }, null, _parent));
      _push(`<div class="mb-10 border-b border-border pb-6"><h1 class="font-serif font-bold text-4xl text-primary mb-2 capitalize">Category: ${ssrInterpolate(formattedCategory.value)}</h1><p class="text-muted text-lg">${ssrInterpolate(unref(articles).length)} post${ssrInterpolate(unref(articles).length !== 1 ? "s" : "")} published in this category.</p></div><div class="flex flex-col gap-6"><!--[-->`);
      ssrRenderList(unref(articles), (article) => {
        _push(ssrRenderComponent(_component_BlogCard, {
          key: article._path,
          article
        }, null, _parent));
      });
      _push(`<!--]--></div>`);
      if (unref(articles) && unref(articles).length === 0) {
        _push(`<div class="text-center py-12 text-muted"> No articles found in this category. </div>`);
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/category/[category].vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=_category_-CfPlV3GX.mjs.map
