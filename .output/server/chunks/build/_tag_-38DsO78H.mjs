import { _ as _sfc_main$1 } from './BreadcrumbNav-U8MQZGRO.mjs';
import { _ as _sfc_main$2 } from './BlogCard-BRTMdO__.mjs';
import { _ as __nuxt_component_0 } from './nuxt-link-oTF-Cd1d.mjs';
import { defineComponent, computed, withAsyncContext, unref, withCtx, createTextVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderList } from 'vue/server-renderer';
import { useRoute } from 'vue-router';
import { Tag } from 'lucide-vue-next';
import { u as useAsyncData } from './asyncData-xOcPoIiy.mjs';
import { q as queryContent } from './query-BhIhvd7a.mjs';
import { u as useSeoMeta } from './v3-CHw1voL2.mjs';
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
import './preview-B7sKIaQq.mjs';
import 'unhead/plugins';
import 'unhead/utils';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "[tag]",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const route = useRoute();
    const tag = route.params.tag;
    const displayTag = computed(
      () => tag.replace(/-/g, " ")
    );
    const { data: articles } = ([__temp, __restore] = withAsyncContext(() => useAsyncData(
      `tag-${tag}`,
      () => queryContent("articles").where({ tags: { $contains: tag } }).sort({ date: -1 }).find()
    )), __temp = await __temp, __restore(), __temp);
    useSeoMeta({
      title: `Articles tagged "${displayTag.value}" | MediGuide`,
      description: `Browse all MediGuide articles tagged with "${displayTag.value}". Explore expert insights on medical careers, exams, and global healthcare.`,
      ogTitle: `Tag: #${displayTag.value} | MediGuide`,
      ogDescription: `Explore all articles about ${displayTag.value} on MediGuide.`
    });
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b, _c, _d;
      const _component_BreadcrumbNav = _sfc_main$1;
      const _component_BlogCard = _sfc_main$2;
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(_attrs)}>`);
      _push(ssrRenderComponent(_component_BreadcrumbNav, { title: "Tag Archive" }, null, _parent));
      _push(`<div class="mb-10 relative bg-white rounded-2xl border border-border overflow-hidden shadow-sm"><div class="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 pointer-events-none"></div><div class="relative px-8 py-10 text-center"><div class="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-4">`);
      _push(ssrRenderComponent(unref(Tag), { class: "w-7 h-7 text-primary" }, null, _parent));
      _push(`</div><h1 class="font-serif font-bold text-3xl sm:text-4xl text-text mb-2"> #<span class="text-primary">${ssrInterpolate(displayTag.value)}</span></h1><p class="text-muted text-sm"><span class="font-semibold text-text">${ssrInterpolate((_b = (_a = unref(articles)) == null ? void 0 : _a.length) != null ? _b : 0)}</span> ${ssrInterpolate(((_d = (_c = unref(articles)) == null ? void 0 : _c.length) != null ? _d : 0) !== 1 ? " articles" : " article")} tagged with this topic </p></div></div>`);
      if (unref(articles) && unref(articles).length > 0) {
        _push(`<div class="flex flex-col gap-6"><!--[-->`);
        ssrRenderList(unref(articles), (article) => {
          _push(ssrRenderComponent(_component_BlogCard, {
            key: article._path,
            article
          }, null, _parent));
        });
        _push(`<!--]--></div>`);
      } else {
        _push(`<div class="text-center py-20 bg-white rounded-2xl border border-border shadow-sm"><div class="w-16 h-16 rounded-2xl bg-neutral flex items-center justify-center mx-auto mb-4">`);
        _push(ssrRenderComponent(unref(Tag), { class: "w-8 h-8 text-muted/50" }, null, _parent));
        _push(`</div><h2 class="font-serif font-bold text-xl text-text mb-2">No articles found</h2><p class="text-muted text-sm mb-6"> There are no published articles tagged <strong>#${ssrInterpolate(displayTag.value)}</strong> yet. </p>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/",
          class: "inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` Browse all articles `);
            } else {
              return [
                createTextVNode(" Browse all articles ")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div>`);
      }
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/tag/[tag].vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=_tag_-38DsO78H.mjs.map
