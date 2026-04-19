import { _ as __nuxt_component_0 } from './nuxt-link-oTF-Cd1d.mjs';
import { defineComponent, computed, ref, withCtx, unref, createVNode, createTextVNode, useSSRContext } from 'file://E:/blog_web_ads/node_modules/vue/index.mjs';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderComponent, ssrRenderAttr, ssrRenderClass, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual, ssrRenderList } from 'file://E:/blog_web_ads/node_modules/vue/server-renderer/index.mjs';
import { useRoute, useRouter } from 'file://E:/blog_web_ads/node_modules/vue-router/vue-router.node.mjs';
import { ArrowLeft, AlertCircle, Send, CheckCircle, Loader, Save, ExternalLink, Settings } from 'file://E:/blog_web_ads/node_modules/lucide-vue-next/dist/cjs/lucide-vue-next.js';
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

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "editor",
  __ssrInlineRender: true,
  setup(__props) {
    const route = useRoute();
    useRouter();
    const slugParam = computed(() => route.query.slug || "");
    const isEditing = computed(() => !!slugParam.value);
    const activeTab = ref("write");
    ref(null);
    const saving = ref(false);
    const saveSuccess = ref(false);
    const normalizedTagsPreview = computed(
      () => form.value.tags.split(",").map((t) => t.trim().toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "").replace(/-+/g, "-").replace(/^-|-$/g, "")).filter(Boolean)
    );
    const saveError = ref("");
    const fetchError = ref("");
    const today = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
    const form = ref({
      title: "",
      slug: "",
      description: "",
      content: "",
      author: "",
      category: "",
      tags: "",
      relatedSlugs: "",
      date: today,
      readTime: "5 min read"
    });
    const markdownPreview = computed(() => {
      if (!form.value.content) return '<p class="text-muted text-sm italic">Nothing to preview yet...</p>';
      return form.value.content.replace(/^### (.+)$/gm, '<h3 class="font-bold text-lg mt-4 mb-2">$1</h3>').replace(/^## (.+)$/gm, '<h2 class="font-bold text-xl mt-6 mb-3">$1</h2>').replace(/^# (.+)$/gm, '<h1 class="font-bold text-2xl mt-6 mb-3">$1</h1>').replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\*(.+?)\*/g, "<em>$1</em>").replace(/`(.+?)`/g, '<code class="bg-neutral px-1 rounded font-mono text-xs">$1</code>').replace(/^> (.+)$/gm, '<blockquote class="border-l-4 border-primary pl-4 italic text-muted my-2">$1</blockquote>').replace(/^- (.+)$/gm, '<li class="ml-4 list-disc">$1</li>').replace(/\n\n/g, '</p><p class="mb-3">').replace(/^(?!<)(.+)$/gm, (m) => m.startsWith("<") ? m : `<p class="mb-3">${m}</p>`);
    });
    return (_ctx, _push, _parent, _attrs) => {
      var _a;
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(_attrs)}><div class="flex items-center justify-between mb-8"><div><h1 class="font-serif font-bold text-2xl text-text">${ssrInterpolate(isEditing.value ? "Edit Article" : "Create New Article")}</h1><p class="text-sm text-muted mt-1">${ssrInterpolate(isEditing.value ? `Editing: /blog/${slugParam.value}` : "Write your article below and click Save.")}</p></div>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/admin",
        class: "flex items-center gap-2 text-sm text-muted hover:text-primary border border-border px-3 py-2 rounded-lg hover:bg-neutral transition-colors"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(unref(ArrowLeft), { class: "w-4 h-4" }, null, _parent2, _scopeId));
            _push2(` Back `);
          } else {
            return [
              createVNode(unref(ArrowLeft), { class: "w-4 h-4" }),
              createTextVNode(" Back ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div>`);
      if (fetchError.value) {
        _push(`<div class="bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 mb-6 flex items-center gap-2">`);
        _push(ssrRenderComponent(unref(AlertCircle), { class: "w-5 h-5 shrink-0" }, null, _parent));
        _push(` ${ssrInterpolate(fetchError.value)}</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<form class="grid grid-cols-1 lg:grid-cols-3 gap-6"><div class="lg:col-span-2 space-y-6"><div class="bg-white rounded-2xl border border-border shadow-sm p-6"><label class="block text-sm font-semibold text-text mb-2">Title <span class="text-red-500">*</span></label><input type="text"${ssrRenderAttr("value", form.value.title)} placeholder="Enter a compelling article title..." required class="w-full px-4 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-text text-lg font-medium transition-colors"></div><div class="bg-white rounded-2xl border border-border shadow-sm p-6"><label class="block text-sm font-semibold text-text mb-2">Description / Excerpt</label><textarea rows="3" placeholder="Short description for SEO and article cards..." class="w-full px-4 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-text text-sm resize-none transition-colors">${ssrInterpolate(form.value.description)}</textarea><p class="text-xs text-muted mt-1.5">${ssrInterpolate(form.value.description.length)}/160 characters recommended</p></div><div class="bg-white rounded-2xl border border-border shadow-sm p-6"><div class="flex items-center justify-between mb-3"><label class="text-sm font-semibold text-text">Content (Markdown) <span class="text-red-500">*</span></label><div class="flex items-center gap-2"><button type="button" class="${ssrRenderClass(["text-xs px-3 py-1 rounded-lg font-medium transition-colors", activeTab.value === "write" ? "bg-primary text-white" : "text-muted hover:text-text border border-border"])}"> \u270F\uFE0F Write </button><button type="button" class="${ssrRenderClass(["text-xs px-3 py-1 rounded-lg font-medium transition-colors", activeTab.value === "preview" ? "bg-primary text-white" : "text-muted hover:text-text border border-border"])}"> \u{1F441}\uFE0F Preview </button></div></div>`);
      if (activeTab.value === "write") {
        _push(`<div><div class="flex flex-wrap gap-1 mb-2 p-2 bg-neutral rounded-lg border border-border"><button type="button" class="px-2 py-1 text-xs font-bold text-text hover:bg-white rounded border border-border/0 hover:border-border transition-colors" title="Bold">B</button><button type="button" class="px-2 py-1 text-xs italic text-text hover:bg-white rounded border border-border/0 hover:border-border transition-colors" title="Italic">I</button><button type="button" class="px-2 py-1 text-xs text-text hover:bg-white rounded border border-border/0 hover:border-border transition-colors" title="Heading 2">H2</button><button type="button" class="px-2 py-1 text-xs text-text hover:bg-white rounded border border-border/0 hover:border-border transition-colors" title="Heading 3">H3</button><span class="w-px bg-border mx-1"></span><button type="button" class="px-2 py-1 text-xs text-text hover:bg-white rounded border border-border/0 hover:border-border transition-colors" title="Bullet List">\u2022 List</button><button type="button" class="px-2 py-1 text-xs text-text hover:bg-white rounded border border-border/0 hover:border-border transition-colors" title="Quote">\u275D Quote</button><button type="button" class="px-2 py-1 text-xs font-mono text-text hover:bg-white rounded border border-border/0 hover:border-border transition-colors" title="Inline code">Code</button><button type="button" class="px-2 py-1 text-xs font-mono text-text hover:bg-white rounded border border-border/0 hover:border-border transition-colors" title="Code block">\`\`\`</button><span class="w-px bg-border mx-1"></span><button type="button" class="px-2 py-1 text-xs text-text hover:bg-white rounded border border-border/0 hover:border-border transition-colors" title="Link">\u{1F517} Link</button></div><textarea rows="20" required placeholder="Start writing your article in Markdown format...

## Introduction

Write a compelling introduction here...

## Main Points

- Point one
- Point two

## Conclusion

Wrap up your article here." class="w-full px-4 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-text text-sm font-mono resize-none transition-colors leading-relaxed">${ssrInterpolate(form.value.content)}</textarea></div>`);
      } else {
        _push(`<div class="min-h-[400px] border border-border rounded-xl p-6 prose prose-sm max-w-none">${(_a = markdownPreview.value) != null ? _a : ""}</div>`);
      }
      _push(`<p class="text-xs text-muted mt-2">${ssrInterpolate(form.value.content.length)} characters \u2022 Markdown supported</p></div></div><div class="space-y-6"><div class="bg-white rounded-2xl border border-border shadow-sm p-6"><h3 class="text-sm font-semibold text-text mb-4 flex items-center gap-2">`);
      _push(ssrRenderComponent(unref(Send), { class: "w-4 h-4 text-primary" }, null, _parent));
      _push(` Publish </h3>`);
      if (saveSuccess.value) {
        _push(`<div class="bg-green-50 border border-green-200 text-green-700 text-sm p-3 rounded-xl mb-4 flex items-center gap-2">`);
        _push(ssrRenderComponent(unref(CheckCircle), { class: "w-4 h-4 shrink-0" }, null, _parent));
        _push(` Article saved successfully! </div>`);
      } else {
        _push(`<!---->`);
      }
      if (saveError.value) {
        _push(`<div class="bg-red-50 border border-red-200 text-red-700 text-sm p-3 rounded-xl mb-4">${ssrInterpolate(saveError.value)}</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<button type="submit"${ssrIncludeBooleanAttr(saving.value) ? " disabled" : ""} class="w-full bg-primary hover:bg-primary/90 disabled:opacity-60 text-white font-semibold py-3 rounded-xl transition-colors flex items-center justify-center gap-2">`);
      if (saving.value) {
        _push(ssrRenderComponent(unref(Loader), { class: "w-4 h-4 animate-spin" }, null, _parent));
      } else {
        _push(ssrRenderComponent(unref(Save), { class: "w-4 h-4" }, null, _parent));
      }
      _push(` ${ssrInterpolate(saving.value ? "Saving..." : isEditing.value ? "Update Article" : "Publish Article")}</button>`);
      if (isEditing.value) {
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: `/blog/${slugParam.value}`,
          target: "_blank",
          class: "w-full mt-3 border border-border text-text text-sm font-medium py-2.5 rounded-xl flex items-center justify-center gap-2 hover:bg-neutral transition-colors"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(unref(ExternalLink), { class: "w-4 h-4" }, null, _parent2, _scopeId));
              _push2(` View Article `);
            } else {
              return [
                createVNode(unref(ExternalLink), { class: "w-4 h-4" }),
                createTextVNode(" View Article ")
              ];
            }
          }),
          _: 1
        }, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div class="bg-white rounded-2xl border border-border shadow-sm p-6"><label class="block text-sm font-semibold text-text mb-2"> URL Slug <span class="text-red-500">*</span></label><div class="flex items-center gap-2"><span class="text-xs text-muted shrink-0">/blog/</span><input type="text"${ssrRenderAttr("value", form.value.slug)}${ssrIncludeBooleanAttr(isEditing.value) ? " disabled" : ""} required placeholder="article-url-slug" class="flex-1 px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-text text-xs font-mono transition-colors disabled:bg-neutral disabled:text-muted"></div>`);
      if (isEditing.value) {
        _push(`<p class="text-xs text-muted mt-1.5">Slug cannot be changed after creation.</p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div class="bg-white rounded-2xl border border-border shadow-sm p-6"><h3 class="text-sm font-semibold text-text mb-4 flex items-center gap-2">`);
      _push(ssrRenderComponent(unref(Settings), { class: "w-4 h-4 text-primary" }, null, _parent));
      _push(` Article Details </h3><div class="space-y-4"><div><label class="block text-xs font-semibold text-muted uppercase tracking-wide mb-1.5">Author</label><input type="text"${ssrRenderAttr("value", form.value.author)} placeholder="e.g. Dr. Jane Smith" class="w-full px-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:border-primary transition-colors"></div><div><label class="block text-xs font-semibold text-muted uppercase tracking-wide mb-1.5">Category</label><select class="w-full px-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:border-primary bg-white transition-colors"><option value=""${ssrIncludeBooleanAttr(Array.isArray(form.value.category) ? ssrLooseContain(form.value.category, "") : ssrLooseEqual(form.value.category, "")) ? " selected" : ""}>Select category</option><option${ssrIncludeBooleanAttr(Array.isArray(form.value.category) ? ssrLooseContain(form.value.category, null) : ssrLooseEqual(form.value.category, null)) ? " selected" : ""}>Medical Exams</option><option${ssrIncludeBooleanAttr(Array.isArray(form.value.category) ? ssrLooseContain(form.value.category, null) : ssrLooseEqual(form.value.category, null)) ? " selected" : ""}>Careers</option><option${ssrIncludeBooleanAttr(Array.isArray(form.value.category) ? ssrLooseContain(form.value.category, null) : ssrLooseEqual(form.value.category, null)) ? " selected" : ""}>Finance</option><option${ssrIncludeBooleanAttr(Array.isArray(form.value.category) ? ssrLooseContain(form.value.category, null) : ssrLooseEqual(form.value.category, null)) ? " selected" : ""}>General</option><option${ssrIncludeBooleanAttr(Array.isArray(form.value.category) ? ssrLooseContain(form.value.category, null) : ssrLooseEqual(form.value.category, null)) ? " selected" : ""}>Residency</option><option${ssrIncludeBooleanAttr(Array.isArray(form.value.category) ? ssrLooseContain(form.value.category, null) : ssrLooseEqual(form.value.category, null)) ? " selected" : ""}>Telemedicine</option><option${ssrIncludeBooleanAttr(Array.isArray(form.value.category) ? ssrLooseContain(form.value.category, null) : ssrLooseEqual(form.value.category, null)) ? " selected" : ""}>Wellness</option></select></div><div><label class="block text-xs font-semibold text-muted uppercase tracking-wide mb-1.5">Tags</label><input type="text"${ssrRenderAttr("value", form.value.tags)} placeholder="usmle, residency, doctor salary" class="w-full px-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:border-primary transition-colors"><p class="text-xs text-muted mt-1">Comma-separated \u2014 will be auto-normalized to slug format</p>`);
      if (normalizedTagsPreview.value.length > 0) {
        _push(`<div class="mt-2 flex flex-wrap gap-1.5"><!--[-->`);
        ssrRenderList(normalizedTagsPreview.value, (tag) => {
          _push(`<span class="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-primary/10 text-primary border border-primary/20"> #${ssrInterpolate(tag)}</span>`);
        });
        _push(`<!--]--></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div><label class="block text-xs font-semibold text-muted uppercase tracking-wide mb-1.5">Date</label><input type="date"${ssrRenderAttr("value", form.value.date)} class="w-full px-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:border-primary transition-colors"></div><div><label class="block text-xs font-semibold text-muted uppercase tracking-wide mb-1.5">Related Articles (Slugs)</label><input type="text"${ssrRenderAttr("value", form.value.relatedSlugs)} placeholder="article-slug-1, article-slug-2" class="w-full px-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:border-primary transition-colors"><p class="text-xs text-muted mt-1">Comma-separated slugs for manual related links.</p></div><div><label class="block text-xs font-semibold text-muted uppercase tracking-wide mb-1.5">Read Time</label><input type="text"${ssrRenderAttr("value", form.value.readTime)} placeholder="5 min read" class="w-full px-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:border-primary transition-colors"></div></div></div></div></form></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/editor.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=editor-CoQSSknM.mjs.map
