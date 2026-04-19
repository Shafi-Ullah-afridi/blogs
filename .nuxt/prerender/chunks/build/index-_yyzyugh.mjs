import { _ as __nuxt_component_0 } from './nuxt-link-oTF-Cd1d.mjs';
import { defineComponent, ref, computed, unref, withCtx, createVNode, createTextVNode, useSSRContext } from 'file://E:/blog_web_ads/node_modules/vue/index.mjs';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr, ssrRenderDynamicModel, ssrInterpolate, ssrIncludeBooleanAttr, ssrRenderList, ssrRenderTeleport } from 'file://E:/blog_web_ads/node_modules/vue/server-renderer/index.mjs';
import { Shield, Lock, Eye, EyeOff, AlertCircle, Loader, FileText, Tag, Calendar, Plus, ExternalLink, Pencil, Trash, AlertTriangle } from 'file://E:/blog_web_ads/node_modules/lucide-vue-next/dist/cjs/lucide-vue-next.js';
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
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    const isAuthenticated = ref(false);
    const password = ref("");
    const showPass = ref(false);
    const loginError = ref("");
    const loading = ref(false);
    const pending = ref(false);
    const articles = ref([]);
    const deleteTarget = ref(null);
    const deleting = ref(false);
    const uniqueCategories = computed(() => new Set(articles.value.map((a) => a.category).filter(Boolean)).size);
    const latestTitle = computed(() => {
      var _a;
      return ((_a = articles.value[0]) == null ? void 0 : _a.title) || "\u2014";
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(_attrs)}>`);
      if (!isAuthenticated.value) {
        _push(`<div class="min-h-[calc(100vh-120px)] flex items-center justify-center"><div class="w-full max-w-md"><div class="bg-white rounded-2xl border border-border shadow-sm p-8 sm:p-10"><div class="text-center mb-8"><div class="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">`);
        _push(ssrRenderComponent(unref(Shield), { class: "w-8 h-8 text-primary" }, null, _parent));
        _push(`</div><h1 class="font-serif font-bold text-2xl text-text">Admin Login</h1><p class="text-sm text-muted mt-2">Enter your admin password to continue</p></div><div class="space-y-4"><div><label class="block text-sm font-medium text-text mb-1.5">Password</label><div class="relative">`);
        _push(ssrRenderComponent(unref(Lock), { class: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" }, null, _parent));
        _push(`<input${ssrRenderAttr("type", showPass.value ? "text" : "password")}${ssrRenderDynamicModel(showPass.value ? "text" : "password", password.value, null)} placeholder="Enter admin password" class="w-full pl-10 pr-10 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-text bg-white text-sm transition-colors"><button type="button" class="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-text">`);
        if (!showPass.value) {
          _push(ssrRenderComponent(unref(Eye), { class: "w-4 h-4" }, null, _parent));
        } else {
          _push(ssrRenderComponent(unref(EyeOff), { class: "w-4 h-4" }, null, _parent));
        }
        _push(`</button></div></div>`);
        if (loginError.value) {
          _push(`<p class="text-red-500 text-sm flex items-center gap-1.5">`);
          _push(ssrRenderComponent(unref(AlertCircle), { class: "w-4 h-4 shrink-0" }, null, _parent));
          _push(` ${ssrInterpolate(loginError.value)}</p>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<button${ssrIncludeBooleanAttr(loading.value) ? " disabled" : ""} class="w-full bg-primary hover:bg-primary/90 disabled:opacity-60 text-white font-semibold py-3 rounded-xl transition-colors flex items-center justify-center gap-2">`);
        if (loading.value) {
          _push(ssrRenderComponent(unref(Loader), { class: "w-4 h-4 animate-spin" }, null, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(` ${ssrInterpolate(loading.value ? "Verifying..." : "Login to Dashboard")}</button></div></div></div></div>`);
      } else {
        _push(`<div><div class="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8"><div class="bg-white rounded-xl border border-border p-6 shadow-sm"><div class="flex items-center justify-between"><div><p class="text-sm text-muted font-medium">Total Articles</p><p class="text-3xl font-bold text-text mt-1">${ssrInterpolate(articles.value.length)}</p></div><div class="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">`);
        _push(ssrRenderComponent(unref(FileText), { class: "w-6 h-6 text-primary" }, null, _parent));
        _push(`</div></div></div><div class="bg-white rounded-xl border border-border p-6 shadow-sm"><div class="flex items-center justify-between"><div><p class="text-sm text-muted font-medium">Categories</p><p class="text-3xl font-bold text-text mt-1">${ssrInterpolate(uniqueCategories.value)}</p></div><div class="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center">`);
        _push(ssrRenderComponent(unref(Tag), { class: "w-6 h-6 text-secondary" }, null, _parent));
        _push(`</div></div></div><div class="bg-white rounded-xl border border-border p-6 shadow-sm"><div class="flex items-center justify-between"><div><p class="text-sm text-muted font-medium">Latest Article</p><p class="text-sm font-semibold text-text mt-1 line-clamp-2">${ssrInterpolate(latestTitle.value)}</p></div><div class="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center">`);
        _push(ssrRenderComponent(unref(Calendar), { class: "w-6 h-6 text-accent" }, null, _parent));
        _push(`</div></div></div></div><div class="bg-white rounded-2xl border border-border shadow-sm overflow-hidden"><div class="flex items-center justify-between px-6 py-5 border-b border-border"><h2 class="font-serif font-bold text-xl text-text">All Articles</h2>`);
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
        _push(`</div>`);
        if (pending.value) {
          _push(`<div class="px-6 py-12 text-center text-muted animate-pulse"> Loading articles... </div>`);
        } else if (articles.value.length === 0) {
          _push(`<div class="px-6 py-16 text-center">`);
          _push(ssrRenderComponent(unref(FileText), { class: "w-12 h-12 text-muted/40 mx-auto mb-4" }, null, _parent));
          _push(`<h3 class="font-bold text-text mb-2">No articles yet</h3><p class="text-sm text-muted mb-4">Create your first article to get started.</p>`);
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: "/admin/editor",
            class: "bg-primary text-white text-sm px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(` Create Article `);
              } else {
                return [
                  createTextVNode(" Create Article ")
                ];
              }
            }),
            _: 1
          }, _parent));
          _push(`</div>`);
        } else {
          _push(`<div class="overflow-x-auto"><table class="w-full"><thead><tr class="bg-neutral text-left text-xs font-semibold text-muted uppercase tracking-wider"><th class="px-6 py-3">Title</th><th class="px-6 py-3 hidden md:table-cell">Category</th><th class="px-6 py-3 hidden sm:table-cell">Date</th><th class="px-6 py-3 text-right">Actions</th></tr></thead><tbody class="divide-y divide-border"><!--[-->`);
          ssrRenderList(articles.value, (article) => {
            _push(`<tr class="hover:bg-neutral/50 transition-colors"><td class="px-6 py-4"><div><p class="font-medium text-text text-sm line-clamp-1">${ssrInterpolate(article.title)}</p><p class="text-xs text-muted mt-0.5 font-mono">/blog/${ssrInterpolate(article.slug)}</p></div></td><td class="px-6 py-4 hidden md:table-cell"><span class="px-2 py-1 text-xs font-semibold rounded-full bg-primary/10 text-primary">${ssrInterpolate(article.category || "General")}</span></td><td class="px-6 py-4 hidden sm:table-cell text-sm text-muted">${ssrInterpolate(article.date ? new Date(article.date).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" }) : "\u2014")}</td><td class="px-6 py-4"><div class="flex items-center justify-end gap-2">`);
            _push(ssrRenderComponent(_component_NuxtLink, {
              to: `/blog/${article.slug}`,
              target: "_blank",
              class: "p-2 text-muted hover:text-primary hover:bg-primary/10 rounded-lg transition-colors",
              title: "View article"
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(ssrRenderComponent(unref(ExternalLink), { class: "w-4 h-4" }, null, _parent2, _scopeId));
                } else {
                  return [
                    createVNode(unref(ExternalLink), { class: "w-4 h-4" })
                  ];
                }
              }),
              _: 2
            }, _parent));
            _push(ssrRenderComponent(_component_NuxtLink, {
              to: `/admin/editor?slug=${article.slug}`,
              class: "p-2 text-muted hover:text-secondary hover:bg-secondary/10 rounded-lg transition-colors",
              title: "Edit article"
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(ssrRenderComponent(unref(Pencil), { class: "w-4 h-4" }, null, _parent2, _scopeId));
                } else {
                  return [
                    createVNode(unref(Pencil), { class: "w-4 h-4" })
                  ];
                }
              }),
              _: 2
            }, _parent));
            _push(`<button class="p-2 text-muted hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors" title="Delete article">`);
            _push(ssrRenderComponent(unref(Trash), { class: "w-4 h-4" }, null, _parent));
            _push(`</button></div></td></tr>`);
          });
          _push(`<!--]--></tbody></table></div>`);
        }
        _push(`</div></div>`);
      }
      ssrRenderTeleport(_push, (_push2) => {
        if (deleteTarget.value) {
          _push2(`<div class="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"><div class="bg-white rounded-2xl shadow-xl p-8 max-w-sm w-full"><div class="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center mx-auto mb-4">`);
          _push2(ssrRenderComponent(unref(AlertTriangle), { class: "w-6 h-6 text-red-500" }, null, _parent));
          _push2(`</div><h3 class="font-bold text-lg text-text text-center mb-2">Delete Article?</h3><p class="text-sm text-muted text-center mb-6"> &quot;<span class="font-medium text-text">${ssrInterpolate(deleteTarget.value.title)}</span>&quot; will be permanently removed from disk. </p><div class="flex gap-3"><button class="flex-1 border border-border text-text py-2.5 rounded-xl text-sm font-medium hover:bg-neutral transition-colors"> Cancel </button><button${ssrIncludeBooleanAttr(deleting.value) ? " disabled" : ""} class="flex-1 bg-red-500 hover:bg-red-600 text-white py-2.5 rounded-xl text-sm font-semibold transition-colors disabled:opacity-60">${ssrInterpolate(deleting.value ? "Deleting..." : "Delete")}</button></div></div></div>`);
        } else {
          _push2(`<!---->`);
        }
      }, "body", false, _parent);
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=index-_yyzyugh.mjs.map
