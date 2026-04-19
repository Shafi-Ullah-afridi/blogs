import { _ as _sfc_main$1 } from './BreadcrumbNav-U8MQZGRO.mjs';
import { _ as _sfc_main$2 } from './BlogCard-BRTMdO__.mjs';
import { defineComponent, computed, withAsyncContext, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderList } from 'vue/server-renderer';
import { useRoute } from 'vue-router';
import { u as useAsyncData } from './asyncData-xOcPoIiy.mjs';
import { q as queryContent } from './query-BhIhvd7a.mjs';
import { u as useSeoMeta } from './v3-CHw1voL2.mjs';
import './nuxt-link-oTF-Cd1d.mjs';
import '../_/nitro.mjs';
import 'unist-util-visit';
import 'hast-util-to-string';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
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
import './server.mjs';
import 'lucide-vue-next';
import './preview-B7sKIaQq.mjs';
import 'unhead/plugins';
import 'unhead/utils';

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
