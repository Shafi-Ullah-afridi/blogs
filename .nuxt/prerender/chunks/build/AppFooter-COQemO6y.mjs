import { _ as __nuxt_component_0 } from './nuxt-link-oTF-Cd1d.mjs';
import { defineComponent, ref, mergeProps, withCtx, createVNode, createTextVNode, withAsyncContext, computed, unref, toDisplayString, useSSRContext } from 'file://E:/blog_web_ads/node_modules/vue/index.mjs';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderStyle, ssrRenderAttr, ssrRenderList } from 'file://E:/blog_web_ads/node_modules/vue/server-renderer/index.mjs';
import { _ as __nuxt_component_1 } from './AdUnit-J_aogwvl.mjs';
import { useRouter } from 'file://E:/blog_web_ads/node_modules/vue-router/vue-router.node.mjs';
import { u as useAsyncData } from './asyncData-xOcPoIiy.mjs';
import { q as queryContent } from './query-BhIhvd7a.mjs';
import { _ as _export_sfc } from './server.mjs';

const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "AppHeader",
  __ssrInlineRender: true,
  setup(__props) {
    const isMobileMenuOpen = ref(false);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<header${ssrRenderAttrs(mergeProps({ class: "bg-white border-b border-border sticky top-0 z-50" }, _attrs))}><div class="max-w-[1100px] mx-auto px-4 sm:px-6"><div class="flex justify-between items-center h-14">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/",
        class: "group"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span class="font-serif font-bold text-xl text-text tracking-tight group-hover:text-primary transition-colors"${_scopeId}> MediGuide </span><span class="hidden sm:inline text-xs text-muted ml-2 font-normal"${_scopeId}>Medical Careers &amp; Exams</span>`);
          } else {
            return [
              createVNode("span", { class: "font-serif font-bold text-xl text-text tracking-tight group-hover:text-primary transition-colors" }, " MediGuide "),
              createVNode("span", { class: "hidden sm:inline text-xs text-muted ml-2 font-normal" }, "Medical Careers & Exams")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<nav class="hidden md:flex items-center gap-6 text-sm">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/",
        class: "text-text hover:text-primary transition-colors"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Home`);
          } else {
            return [
              createTextVNode("Home")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/privacy-policy",
        class: "text-text hover:text-primary transition-colors"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Privacy Policy`);
          } else {
            return [
              createTextVNode("Privacy Policy")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/search",
        class: "text-text hover:text-primary transition-colors flex items-center gap-1"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` \u{1F50D} Search `);
          } else {
            return [
              createTextVNode(" \u{1F50D} Search ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</nav><button class="md:hidden text-text hover:text-primary" aria-label="Toggle Menu"><span class="text-xl">${ssrInterpolate(isMobileMenuOpen.value ? "\u2715" : "\u2630")}</span></button></div></div><div class="md:hidden border-t border-border bg-white" style="${ssrRenderStyle(isMobileMenuOpen.value ? null : { display: "none" })}"><nav class="flex flex-col px-4 py-3 gap-3 text-sm">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/",
        onClick: ($event) => isMobileMenuOpen.value = false,
        class: "text-text hover:text-primary"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Home`);
          } else {
            return [
              createTextVNode("Home")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/privacy-policy",
        onClick: ($event) => isMobileMenuOpen.value = false,
        class: "text-text hover:text-primary"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Privacy Policy`);
          } else {
            return [
              createTextVNode("Privacy Policy")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/search",
        onClick: ($event) => isMobileMenuOpen.value = false,
        class: "text-text hover:text-primary"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`\u{1F50D} Search`);
          } else {
            return [
              createTextVNode("\u{1F50D} Search")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</nav></div></header>`);
    };
  }
});
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/AppHeader.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "Sidebar",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    useRouter();
    const searchQuery = ref("");
    const { data: allArticles, pending } = ([__temp, __restore] = withAsyncContext(() => useAsyncData(
      "sidebar-all-articles",
      () => queryContent("articles").only(["title", "date", "_path", "tags"]).sort({ date: -1 }).where({ _extension: "md" }).find()
    )), __temp = await __temp, __restore(), __temp);
    const recentArticles = computed(() => {
      var _a;
      return ((_a = allArticles.value) == null ? void 0 : _a.slice(0, 8)) || [];
    });
    const popularTags = computed(() => {
      var _a;
      if (!((_a = allArticles.value) == null ? void 0 : _a.length)) return [];
      const counts = {};
      for (const article of allArticles.value) {
        const tags = Array.isArray(article.tags) ? article.tags : String(article.tags || "").split(",").map((s) => s.trim()).filter(Boolean);
        for (const tag of tags) {
          if (tag) counts[tag] = (counts[tag] || 0) + 1;
        }
      }
      return Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 15).map(([tag, count]) => ({ tag, count }));
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      const _component_AdUnit = __nuxt_component_1;
      _push(`<aside${ssrRenderAttrs(mergeProps({ class: "space-y-6" }, _attrs))}><div class="bg-white border border-border p-5"><h3 class="font-bold text-sm uppercase tracking-wider text-text mb-3 border-b border-border pb-2">Search</h3><form class="flex gap-2"><input${ssrRenderAttr("value", searchQuery.value)} type="text" placeholder="Search articles..." class="flex-1 text-sm px-3 py-2 border border-border focus:outline-none focus:border-primary text-text bg-white"><button type="submit" class="bg-primary text-white text-xs px-3 py-2 hover:bg-primary/90 transition-colors"> Go </button></form></div><div class="bg-white border border-border p-5"><h3 class="font-bold text-sm uppercase tracking-wider text-text mb-3 border-b border-border pb-2">Recent Posts</h3>`);
      if (unref(pending)) {
        _push(`<div class="text-xs text-muted animate-pulse">Loading...</div>`);
      } else {
        _push(`<ul class="space-y-2.5"><!--[-->`);
        ssrRenderList(recentArticles.value, (article) => {
          _push(`<li class="text-sm">`);
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: `/blog/${article._path.split("/").pop()}`,
            class: "text-primary underline leading-snug hover:text-primary/80 transition-colors"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(article.title)}`);
              } else {
                return [
                  createTextVNode(toDisplayString(article.title), 1)
                ];
              }
            }),
            _: 2
          }, _parent));
          if (article.date) {
            _push(`<p class="text-xs text-muted mt-0.5">${ssrInterpolate(new Date(article.date).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" }))}</p>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</li>`);
        });
        _push(`<!--]--></ul>`);
      }
      _push(`</div>`);
      if (popularTags.value.length > 0) {
        _push(`<div class="bg-white border border-border p-5"><h3 class="font-bold text-sm uppercase tracking-wider text-text mb-3 border-b border-border pb-2">Tags</h3><div class="flex flex-wrap gap-2"><!--[-->`);
        ssrRenderList(popularTags.value, ({ tag, count }) => {
          _push(ssrRenderComponent(_component_NuxtLink, {
            key: tag,
            to: `/tag/${tag}`,
            class: "text-xs text-primary underline border border-border px-2 py-1 bg-neutral hover:bg-white hover:text-primary/80 transition-colors"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(tag)} (${ssrInterpolate(count)}) `);
              } else {
                return [
                  createTextVNode(toDisplayString(tag) + " (" + toDisplayString(count) + ") ", 1)
                ];
              }
            }),
            _: 2
          }, _parent));
        });
        _push(`<!--]--></div></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(ssrRenderComponent(_component_AdUnit, null, null, _parent));
      _push(`</aside>`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/Sidebar.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const _sfc_main = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs) {
  const _component_NuxtLink = __nuxt_component_0;
  _push(`<footer${ssrRenderAttrs(mergeProps({ class: "bg-white border-t border-border mt-12" }, _attrs))}><div class="max-w-[1100px] mx-auto px-4 sm:px-6 py-5"><div class="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted"><p>\xA9 ${ssrInterpolate((/* @__PURE__ */ new Date()).getFullYear())} MediGuide. All rights reserved.</p><nav class="flex items-center gap-4">`);
  _push(ssrRenderComponent(_component_NuxtLink, {
    to: "/",
    class: "hover:text-primary transition-colors"
  }, {
    default: withCtx((_, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(`Home`);
      } else {
        return [
          createTextVNode("Home")
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(ssrRenderComponent(_component_NuxtLink, {
    to: "/privacy-policy",
    class: "hover:text-primary transition-colors"
  }, {
    default: withCtx((_, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(`Privacy Policy`);
      } else {
        return [
          createTextVNode("Privacy Policy")
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(ssrRenderComponent(_component_NuxtLink, {
    to: "/search",
    class: "hover:text-primary transition-colors"
  }, {
    default: withCtx((_, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(`Search`);
      } else {
        return [
          createTextVNode("Search")
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(ssrRenderComponent(_component_NuxtLink, {
    to: "/admin",
    class: "hover:text-primary transition-colors text-muted/70 hover:text-primary/70 ml-2"
  }, {
    default: withCtx((_, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(`Admin`);
      } else {
        return [
          createTextVNode("Admin")
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(`</nav></div></div></footer>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/AppFooter.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const __nuxt_component_2 = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);

export { _sfc_main$2 as _, _sfc_main$1 as a, __nuxt_component_2 as b };
//# sourceMappingURL=AppFooter-COQemO6y.mjs.map
