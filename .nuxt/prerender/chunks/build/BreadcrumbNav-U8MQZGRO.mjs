import { _ as __nuxt_component_0 } from './nuxt-link-oTF-Cd1d.mjs';
import { defineComponent, mergeProps, withCtx, unref, createVNode, createTextVNode, toDisplayString, useSSRContext } from 'file://E:/blog_web_ads/node_modules/vue/index.mjs';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate } from 'file://E:/blog_web_ads/node_modules/vue/server-renderer/index.mjs';
import { Home, ChevronRight } from 'file://E:/blog_web_ads/node_modules/lucide-vue-next/dist/cjs/lucide-vue-next.js';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "BreadcrumbNav",
  __ssrInlineRender: true,
  props: {
    category: {},
    title: {}
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<nav${ssrRenderAttrs(mergeProps({
        "aria-label": "Breadcrumb",
        class: "mb-6"
      }, _attrs))}><ol class="flex items-center space-x-2 text-sm text-muted"><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/",
        class: "hover:text-primary transition-colors flex items-center gap-1"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(unref(Home), { class: "w-4 h-4" }, null, _parent2, _scopeId));
            _push2(`<span${_scopeId}>Home</span>`);
          } else {
            return [
              createVNode(unref(Home), { class: "w-4 h-4" }),
              createVNode("span", null, "Home")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li>`);
      _push(ssrRenderComponent(unref(ChevronRight), { class: "w-4 h-4" }, null, _parent));
      _push(`</li>`);
      if (__props.category) {
        _push(`<li>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: `/category/${__props.category}`,
          class: "hover:text-primary transition-colors capitalize"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(__props.category.replace(/-/g, " "))}`);
            } else {
              return [
                createTextVNode(toDisplayString(__props.category.replace(/-/g, " ")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</li>`);
      } else {
        _push(`<!---->`);
      }
      if (__props.category && __props.title) {
        _push(`<li>`);
        _push(ssrRenderComponent(unref(ChevronRight), { class: "w-4 h-4" }, null, _parent));
        _push(`</li>`);
      } else {
        _push(`<!---->`);
      }
      if (__props.title) {
        _push(`<li class="text-text font-medium truncate max-w-[200px] sm:max-w-md" aria-current="page">${ssrInterpolate(__props.title)}</li>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</ol></nav>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/BreadcrumbNav.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as _ };
//# sourceMappingURL=BreadcrumbNav-U8MQZGRO.mjs.map
