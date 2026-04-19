import { defineComponent, ref, computed, mergeProps, useSSRContext } from 'file://E:/blog_web_ads/node_modules/vue/index.mjs';
import { ssrRenderAttrs, ssrRenderStyle, ssrRenderAttr } from 'file://E:/blog_web_ads/node_modules/vue/server-renderer/index.mjs';
import { _ as _export_sfc } from './server.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "AdUnit",
  __ssrInlineRender: true,
  props: {
    adClient: { default: "" },
    adSlot: { default: "" },
    adFormat: { default: "auto" },
    fullWidthResponsive: { type: Boolean, default: true }
  },
  setup(__props) {
    const props = __props;
    ref(null);
    const adClient = computed(() => props.adClient && props.adClient.trim() !== "" ? props.adClient : "ca-pub-XXXXXXXXXXXXXXXX");
    const adSlot = computed(() => props.adSlot && props.adSlot.trim() !== "" ? props.adSlot : "XXXXXXXXXX");
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "w-full flex justify-center bg-transparent my-4" }, _attrs))} data-v-36b4ccac><ins class="adsbygoogle" style="${ssrRenderStyle({ "display": "block" })}"${ssrRenderAttr("data-ad-client", adClient.value)}${ssrRenderAttr("data-ad-slot", adSlot.value)}${ssrRenderAttr("data-ad-format", __props.adFormat)}${ssrRenderAttr("data-full-width-responsive", __props.fullWidthResponsive ? "true" : "false")} data-v-36b4ccac></ins></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/AdUnit.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const __nuxt_component_1 = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-36b4ccac"]]);

export { __nuxt_component_1 as _ };
//# sourceMappingURL=AdUnit-J_aogwvl.mjs.map
