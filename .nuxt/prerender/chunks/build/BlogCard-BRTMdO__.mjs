import { _ as __nuxt_component_0 } from './nuxt-link-oTF-Cd1d.mjs';
import { defineComponent, computed, mergeProps, withCtx, createVNode, toDisplayString, createTextVNode, useSSRContext } from 'file://E:/blog_web_ads/node_modules/vue/index.mjs';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderList } from 'file://E:/blog_web_ads/node_modules/vue/server-renderer/index.mjs';

const MAX_TAGS = 5;
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "BlogCard",
  __ssrInlineRender: true,
  props: {
    article: {}
  },
  setup(__props) {
    const props = __props;
    const articlePath = computed(() => {
      const path = props.article._path;
      if (path) {
        const slug = path.split("/").pop();
        return `/blog/${slug}`;
      }
      return `/blog/${props.article.slug}`;
    });
    const excerpt = computed(
      () => props.article.description || props.article.excerpt || ""
    );
    const author = computed(() => props.article.author || "");
    const formattedDate = computed(() => {
      if (!props.article.date) return "";
      return new Date(props.article.date).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric"
      });
    });
    const allTags = computed(() => {
      const t = props.article.tags;
      if (!t) return [];
      return Array.isArray(t) ? t : String(t).split(",").map((s) => s.trim()).filter(Boolean);
    });
    const visibleTags = computed(() => allTags.value.slice(0, MAX_TAGS));
    const extraTagCount = computed(() => Math.max(0, allTags.value.length - MAX_TAGS));
    const relatedLinks = computed(() => {
      const manualSlugs = props.article.relatedSlugs;
      if (!manualSlugs) return [];
      const slugArray = Array.isArray(manualSlugs) ? manualSlugs : String(manualSlugs).split(",").map((s) => s.trim()).filter(Boolean);
      return slugArray.map((slug) => {
        const title = slug.split("-").map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
        return { slug, title };
      });
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<article${ssrRenderAttrs(mergeProps({ class: "bg-white border border-border p-6 shadow-sm" }, _attrs))}>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: articlePath.value,
        class: "underline text-primary hover:text-primary/80 transition-colors"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<h2 class="font-serif font-bold text-xl sm:text-2xl leading-snug mb-1"${_scopeId}>${ssrInterpolate(__props.article.title)}</h2>`);
          } else {
            return [
              createVNode("h2", { class: "font-serif font-bold text-xl sm:text-2xl leading-snug mb-1" }, toDisplayString(__props.article.title), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<p class="text-xs text-muted mb-4">${ssrInterpolate(formattedDate.value)} `);
      if (author.value) {
        _push(`<!--[--> \xB7 by <span class="text-text">${ssrInterpolate(author.value)}</span><!--]-->`);
      } else {
        _push(`<!---->`);
      }
      if (__props.article.category) {
        _push(`<!--[--> \xB7 in `);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: `/category/${__props.article.category.toLowerCase().replace(/\s+/g, "-")}`,
          class: "text-primary underline hover:text-primary/80 transition-colors"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(__props.article.category)}`);
            } else {
              return [
                createTextVNode(toDisplayString(__props.article.category), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`<!--]-->`);
      } else {
        _push(`<!---->`);
      }
      _push(`</p><p class="text-sm text-text leading-relaxed mb-3">${ssrInterpolate(excerpt.value)} `);
      if (excerpt.value) {
        _push(`<!--[--> \u2026 <!--]-->`);
      } else {
        _push(`<!---->`);
      }
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: articlePath.value,
        class: "text-primary underline font-medium hover:text-primary/80 transition-colors"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Read more`);
          } else {
            return [
              createTextVNode("Read more")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</p>`);
      if (relatedLinks.value.length > 0) {
        _push(`<div class="mb-4 pl-3 border-l-2 border-primary/20"><span class="text-xs font-semibold text-muted uppercase tracking-wider block mb-1.5">Related</span><ul class="space-y-1"><!--[-->`);
        ssrRenderList(relatedLinks.value, (link) => {
          _push(`<li class="flex items-start gap-1.5"><span class="text-primary mt-0.5 shrink-0 text-xs text-primary/70">\u203A</span>`);
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: `/blog/${link.slug}`,
            class: "text-primary underline text-sm leading-tight font-medium hover:text-primary/80 transition-colors"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(link.title)}`);
              } else {
                return [
                  createTextVNode(toDisplayString(link.title), 1)
                ];
              }
            }),
            _: 2
          }, _parent));
          _push(`</li>`);
        });
        _push(`<!--]--></ul></div>`);
      } else {
        _push(`<!---->`);
      }
      if (allTags.value.length > 0) {
        _push(`<div class="flex items-start gap-2 flex-wrap text-xs"><span class="text-muted">Tags:</span><!--[-->`);
        ssrRenderList(visibleTags.value, (tag, i) => {
          _push(`<!--[-->`);
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: `/tag/${tag}`,
            class: "text-primary underline hover:text-primary/80 transition-colors"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(tag)}`);
              } else {
                return [
                  createTextVNode(toDisplayString(tag), 1)
                ];
              }
            }),
            _: 2
          }, _parent));
          if (i < visibleTags.value.length - 1 || extraTagCount.value > 0) {
            _push(`<span class="text-muted">,</span>`);
          } else {
            _push(`<!---->`);
          }
          _push(`<!--]-->`);
        });
        _push(`<!--]-->`);
        if (extraTagCount.value > 0) {
          _push(`<span class="text-muted">+${ssrInterpolate(extraTagCount.value)} more</span>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</article>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/BlogCard.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as _ };
//# sourceMappingURL=BlogCard-BRTMdO__.mjs.map
