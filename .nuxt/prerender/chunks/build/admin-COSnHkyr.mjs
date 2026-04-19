import { _ as __nuxt_component_0 } from './nuxt-link-oTF-Cd1d.mjs';
import { defineComponent, mergeProps, unref, withCtx, createVNode, createTextVNode, useSSRContext } from 'file://E:/blog_web_ads/node_modules/vue/index.mjs';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderSlot } from 'file://E:/blog_web_ads/node_modules/vue/server-renderer/index.mjs';
import { Shield, ExternalLink, LayoutDashboard, Plus, LogOut } from 'file://E:/blog_web_ads/node_modules/lucide-vue-next/dist/cjs/lucide-vue-next.js';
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
import 'file://E:/blog_web_ads/node_modules/vue-router/vue-router.node.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "admin",
  __ssrInlineRender: true,
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-screen bg-neutral flex flex-col" }, _attrs))}><header class="bg-white border-b border-border sticky top-0 z-50 shadow-sm"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="flex justify-between items-center h-16"><div class="flex items-center gap-3"><div class="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">`);
      _push(ssrRenderComponent(unref(Shield), { class: "w-5 h-5 text-white" }, null, _parent));
      _push(`</div><div><span class="font-serif font-bold text-lg text-text">MediGuide</span><span class="ml-2 text-xs font-semibold text-white bg-primary px-2 py-0.5 rounded-full">Admin</span></div></div><div class="flex items-center gap-4">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/",
        class: "text-sm text-muted hover:text-primary flex items-center gap-1.5 transition-colors",
        target: "_blank"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(unref(ExternalLink), { class: "w-4 h-4" }, null, _parent2, _scopeId));
            _push2(` View Site `);
          } else {
            return [
              createVNode(unref(ExternalLink), { class: "w-4 h-4" }),
              createTextVNode(" View Site ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/admin",
        class: "text-sm text-muted hover:text-primary flex items-center gap-1.5 transition-colors"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(unref(LayoutDashboard), { class: "w-4 h-4" }, null, _parent2, _scopeId));
            _push2(` Dashboard `);
          } else {
            return [
              createVNode(unref(LayoutDashboard), { class: "w-4 h-4" }),
              createTextVNode(" Dashboard ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/admin/editor",
        class: "bg-primary hover:bg-primary/90 text-white text-sm font-medium px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(unref(Plus), { class: "w-4 h-4" }, null, _parent2, _scopeId));
            _push2(` New Article `);
          } else {
            return [
              createVNode(unref(Plus), { class: "w-4 h-4" }),
              createTextVNode(" New Article ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<button title="Logout" class="text-sm text-red-500 hover:text-red-700 bg-red-50 hover:bg-red-100 px-3 py-2 rounded-lg flex items-center gap-1.5 transition-colors">`);
      _push(ssrRenderComponent(unref(LogOut), { class: "w-4 h-4" }, null, _parent));
      _push(`<span class="hidden sm:inline">Logout</span></button></div></div></div></header><main class="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">`);
      ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
      _push(`</main><footer class="border-t border-border bg-white py-4 text-center text-xs text-muted"> MediGuide Admin Panel \u2014 Changes are written directly to your content files. </footer></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("layouts/admin.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=admin-COSnHkyr.mjs.map
