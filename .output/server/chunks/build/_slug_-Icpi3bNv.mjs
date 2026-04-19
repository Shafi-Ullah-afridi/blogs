import { _ as __nuxt_component_1 } from './AdUnit-J_aogwvl.mjs';
import { withAsyncContext, unref, computed, toValue, reactive, watch, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderComponent } from 'vue/server-renderer';
import { useRoute } from 'vue-router';
import { T as hash } from '../_/nitro.mjs';
import { isPlainObject } from '@vue/shared';
import { _ as _export_sfc, f as fetchDefaults, a as useRequestFetch } from './server.mjs';
import { u as useAsyncData } from './asyncData-xOcPoIiy.mjs';
import { u as useSeoMeta } from './v3-CHw1voL2.mjs';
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
import 'unhead/plugins';
import 'unhead/utils';

function useFetch(request, arg1, arg2) {
  const [opts = {}, autoKey] = [{}, arg1];
  const _request = computed(() => toValue(request));
  const key = computed(() => toValue(opts.key) || "$f" + hash([autoKey, typeof _request.value === "string" ? _request.value : "", ...generateOptionSegments(opts)]));
  if (!opts.baseURL && typeof _request.value === "string" && (_request.value[0] === "/" && _request.value[1] === "/")) {
    throw new Error('[nuxt] [useFetch] the request URL must not start with "//".');
  }
  const {
    server,
    lazy,
    default: defaultFn,
    transform,
    pick,
    watch: watchSources,
    immediate,
    getCachedData,
    deep,
    dedupe,
    timeout,
    ...fetchOptions
  } = opts;
  const _fetchOptions = reactive({
    ...fetchDefaults,
    ...fetchOptions,
    cache: typeof opts.cache === "boolean" ? void 0 : opts.cache
  });
  const _asyncDataOptions = {
    server,
    lazy,
    default: defaultFn,
    transform,
    pick,
    immediate,
    getCachedData,
    deep,
    dedupe,
    timeout,
    watch: watchSources === false ? [] : [...watchSources || [], _fetchOptions]
  };
  if (!immediate) {
    let setImmediate = function() {
      _asyncDataOptions.immediate = true;
    };
    watch(key, setImmediate, { flush: "sync", once: true });
    watch([...watchSources || [], _fetchOptions], setImmediate, { flush: "sync", once: true });
  }
  const asyncData = useAsyncData(watchSources === false ? key.value : key, (_, { signal }) => {
    let _$fetch = opts.$fetch || globalThis.$fetch;
    if (!opts.$fetch) {
      const isLocalFetch = typeof _request.value === "string" && _request.value[0] === "/" && (!toValue(opts.baseURL) || toValue(opts.baseURL)[0] === "/");
      if (isLocalFetch) {
        _$fetch = useRequestFetch();
      }
    }
    return _$fetch(_request.value, { signal, ..._fetchOptions });
  }, _asyncDataOptions);
  return asyncData;
}
function generateOptionSegments(opts) {
  var _a;
  const segments = [
    ((_a = toValue(opts.method)) == null ? void 0 : _a.toUpperCase()) || "GET",
    toValue(opts.baseURL)
  ];
  for (const _obj of [opts.query || opts.params]) {
    const obj = toValue(_obj);
    if (!obj) {
      continue;
    }
    const unwrapped = {};
    for (const [key, value] of Object.entries(obj)) {
      unwrapped[toValue(key)] = toValue(value);
    }
    segments.push(unwrapped);
  }
  if (opts.body) {
    const value = toValue(opts.body);
    if (!value) {
      segments.push(hash(value));
    } else if (value instanceof ArrayBuffer) {
      segments.push(hash(Object.fromEntries([...new Uint8Array(value).entries()].map(([k, v]) => [k, v.toString()]))));
    } else if (value instanceof FormData) {
      const obj = {};
      for (const entry of value.entries()) {
        const [key, val] = entry;
        obj[key] = val instanceof File ? val.name : val;
      }
      segments.push(hash(obj));
    } else if (isPlainObject(value)) {
      segments.push(hash(reactive(value)));
    } else {
      try {
        segments.push(hash(value));
      } catch {
        console.warn("[useFetch] Failed to hash body", value);
      }
    }
  }
  return segments;
}
const _sfc_main = {
  __name: "[slug]",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const route = useRoute();
    const { data: post, pending, error } = ([__temp, __restore] = withAsyncContext(() => useFetch(
      `/api/posts/${route.params.slug}`,
      "$NHGKxtZ6Id"
      /* nuxt-injected */
    )), __temp = await __temp, __restore(), __temp);
    if (post.value) {
      useSeoMeta({
        title: post.value.metaTitle || post.value.title,
        description: post.value.metaDesc || post.value.excerpt,
        ogTitle: post.value.metaTitle || post.value.title,
        ogDescription: post.value.metaDesc || post.value.excerpt,
        articlePublishedTime: post.value.createdAt
      });
    }
    const formatContent = (content) => {
      if (!content) return "";
      return content.replace(/\n\n/g, "</p><p>").replace(/^/, "<p>").replace(/$/, "</p>");
    };
    return (_ctx, _push, _parent, _attrs) => {
      var _a;
      const _component_AdUnit = __nuxt_component_1;
      _push(`<div${ssrRenderAttrs(_attrs)} data-v-a37edc6a>`);
      if (unref(pending)) {
        _push(`<div data-v-a37edc6a>Loading article...</div>`);
      } else if (unref(error)) {
        _push(`<div data-v-a37edc6a>Article not found.</div>`);
      } else {
        _push(`<article class="article-content" data-v-a37edc6a><header class="article-header" data-v-a37edc6a><h1 data-v-a37edc6a>${ssrInterpolate(unref(post).title)}</h1><p class="post-meta" data-v-a37edc6a>Published on ${ssrInterpolate(new Date(unref(post).createdAt).toLocaleDateString())}</p></header>`);
        _push(ssrRenderComponent(_component_AdUnit, null, null, _parent));
        _push(`<div class="content body-text" data-v-a37edc6a>${(_a = formatContent(unref(post).content)) != null ? _a : ""}</div>`);
        _push(ssrRenderComponent(_component_AdUnit, null, null, _parent));
        _push(`</article>`);
      }
      _push(`</div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/[slug].vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _slug_ = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-a37edc6a"]]);

export { _slug_ as default };
//# sourceMappingURL=_slug_-Icpi3bNv.mjs.map
