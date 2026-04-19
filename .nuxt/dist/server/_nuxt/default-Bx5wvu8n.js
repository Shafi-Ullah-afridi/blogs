import { _ as _sfc_main$1, a as _sfc_main$2, b as __nuxt_component_2 } from "./AppFooter-COQemO6y.js";
import { mergeProps, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderSlot } from "vue/server-renderer";
import { _ as _export_sfc } from "../server.mjs";
import "./nuxt-link-oTF-Cd1d.js";
import "E:/blog_web_ads/node_modules/ufo/dist/index.mjs";
import "E:/blog_web_ads/node_modules/defu/dist/defu.mjs";
import "./AdUnit-J_aogwvl.js";
import "vue-router";
import "./asyncData-xOcPoIiy.js";
import "E:/blog_web_ads/node_modules/perfect-debounce/dist/index.mjs";
import "./query-BhIhvd7a.js";
import "E:/blog_web_ads/node_modules/@nuxt/content/node_modules/ohash/dist/index.mjs";
import "E:/blog_web_ads/node_modules/klona/dist/index.mjs";
import "./preview-B7sKIaQq.js";
import "E:/blog_web_ads/node_modules/cookie-es/dist/index.mjs";
import "E:/blog_web_ads/node_modules/h3/dist/index.mjs";
import "E:/blog_web_ads/node_modules/destr/dist/index.mjs";
import "E:/blog_web_ads/node_modules/ohash/dist/index.mjs";
import "E:/blog_web_ads/node_modules/ofetch/dist/node.mjs";
import "#internal/nuxt/paths";
import "E:/blog_web_ads/node_modules/nuxt/node_modules/hookable/dist/index.mjs";
import "E:/blog_web_ads/node_modules/unctx/dist/index.mjs";
const _sfc_main = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs) {
  const _component_AppHeader = _sfc_main$1;
  const _component_Sidebar = _sfc_main$2;
  const _component_AppFooter = __nuxt_component_2;
  _push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-screen bg-neutral flex flex-col" }, _attrs))}>`);
  _push(ssrRenderComponent(_component_AppHeader, null, null, _parent));
  _push(`<main class="flex-grow max-w-[1100px] mx-auto px-4 sm:px-6 py-6 w-full flex flex-col lg:flex-row gap-10"><div class="w-full lg:w-[65%] min-w-0">`);
  ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
  _push(`</div><div class="w-full lg:w-[35%] shrink-0">`);
  _push(ssrRenderComponent(_component_Sidebar, null, null, _parent));
  _push(`</div></main>`);
  _push(ssrRenderComponent(_component_AppFooter, null, null, _parent));
  _push(`</div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("layouts/default.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _default = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  _default as default
};
//# sourceMappingURL=default-Bx5wvu8n.js.map
