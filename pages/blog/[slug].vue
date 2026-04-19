<template>
  <div v-if="article">
    
    <!-- Top Ad Banner (like homepage) -->
    <div class="mb-4">
      <AdUnit ad-format="horizontal" />
    </div>

    <BreadcrumbNav :category="article.category?.toLowerCase().replace(/\s+/g, '-')" :title="article.title" />

    <!-- Article -->
    <article class="bg-white border border-border p-5 sm:p-8">

      <!-- Header -->
      <header class="mb-6 border-b border-border pb-5">
        <h1 class="font-serif font-bold text-2xl sm:text-3xl text-text leading-snug mb-2">{{ article.title }}</h1>
        <p class="text-xs text-muted">
          {{ article.date ? new Date(article.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : '' }}
          <template v-if="article.author"> · by <strong class="text-text">{{ article.author }}</strong></template>
          <template v-if="article.category">
            · in
            <NuxtLink :to="`/category/${article.category.toLowerCase().replace(/\s+/g, '-')}`" class="text-primary underline hover:text-primary/80 transition-colors">
              {{ article.category }}
            </NuxtLink>
          </template>
          <template v-if="article.readTime"> · {{ article.readTime }}</template>
        </p>
      </header>

      <!-- Ad Unit (where image used to be) -->
      <div class="mb-6">
        <AdUnit ad-format="horizontal" />
      </div>

      <!-- Content -->
      <div class="prose prose-sm sm:prose max-w-none prose-headings:font-serif prose-a:text-primary prose-a:no-underline hover:prose-a:underline">
        <ContentRenderer :value="article">
          <template #empty><p>Content is empty.</p></template>
        </ContentRenderer>
      </div>

      <!-- Admin Curated Related Links inside the article -->
      <div v-if="manuallyRelatedArticles.length > 0" class="mt-8 mb-4 pl-3 border-l-2 border-primary/20">
        <span class="text-xs font-semibold text-muted uppercase tracking-wider block mb-1.5">Related</span>
        <ul class="space-y-1">
          <li v-for="link in manuallyRelatedArticles" :key="link.slug" class="flex items-start gap-1.5">
            <span class="text-primary mt-0.5 shrink-0 text-xs text-primary/70">›</span>
            <NuxtLink :to="`/blog/${link.slug}`" class="text-primary underline text-sm leading-tight font-medium hover:text-primary/80 transition-colors">
              {{ link.title }}
            </NuxtLink>
          </li>
        </ul>
      </div>

      <!-- Footer: Tags -->
      <footer v-if="articleTags.length > 0" class="mt-8 pt-5 border-t border-border">
        <div class="flex items-start gap-2 flex-wrap text-sm">
          <span class="text-muted">Tags:</span>
          <template v-for="(tag, i) in articleTags" :key="tag">
            <NuxtLink :to="`/tag/${tag}`" class="text-primary underline hover:text-primary/80 transition-colors">{{ tag }}</NuxtLink>
            <span class="text-muted" v-if="i < articleTags.length - 1">,</span>
          </template>
        </div>
      </footer>
    </article>

    <!-- More Articles list (after article) -->
    <div v-if="otherArticles.length > 0" class="mt-6 bg-white border border-border p-5">
      <h3 class="font-serif font-bold text-lg text-text mb-3 border-b border-border pb-2">More Articles</h3>
      <ul class="space-y-2.5">
        <li v-for="a in otherArticles" :key="a._path" class="flex items-start gap-2">
          <span class="text-primary mt-0.5 shrink-0 text-sm">›</span>
          <NuxtLink
            :to="`/blog/${a._path.split('/').pop()}`"
            class="text-primary underline text-sm leading-snug hover:text-primary/80 transition-colors"
          >
            {{ a.title }}
          </NuxtLink>
        </li>
      </ul>
    </div>

    <!-- Related Articles -->
    <div class="mt-8" v-if="relatedArticles.length > 0">
      <h3 class="font-serif font-bold text-xl text-text mb-4 border-b-2 border-text pb-2">Related Articles</h3>
      <div class="flex flex-col gap-6">
        <BlogCard v-for="related in relatedArticles" :key="related._path" :article="related" />
      </div>
    </div>

  </div>

  <div v-else class="bg-white border border-border p-8 text-center text-muted text-sm">
    Article not found.
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const slug = route.params.slug as string

const { data: article } = await useAsyncData(`article-${slug}`, () =>
  queryContent('articles').where({ _path: `/articles/${slug}` }).findOne()
)

if (article.value) {
  useSeoMeta({
    title: `${article.value.title} | MediGuide`,
    description: article.value.description || article.value.excerpt,
    ogTitle: article.value.title,
    ogDescription: article.value.description || article.value.excerpt,
    ogImage: article.value.image,
    twitterCard: 'summary_large_image',
    articlePublishedTime: article.value.date
  })
}

const articleTags = computed<string[]>(() => {
  const t = article.value?.tags
  if (!t) return []
  return Array.isArray(t) ? t : String(t).split(',').map((s: string) => s.trim()).filter(Boolean)
})

const { data: candidateArticles } = await useAsyncData(`related-candidates-${slug}`, () => {
  return queryContent('articles')
    .where({ _path: { $ne: `/articles/${slug}` } })
    .only(['title', 'slug', '_path', 'description', 'excerpt', 'date', 'author', 'category', 'tags', 'readTime'])
    .sort({ date: -1 })
    .limit(50)
    .find()
})

// Admin-selected Related Links
const manuallyRelatedArticles = computed(() => {
  const manualSlugs = article.value?.relatedSlugs
  if (!manualSlugs) return []
  const slugArray = Array.isArray(manualSlugs) ? manualSlugs : String(manualSlugs).split(',').map((s: string) => s.trim()).filter(Boolean)
  if (!slugArray.length) return []
  
  return candidateArticles.value?.filter((a: any) => {
    const aSlug = a.slug || a._path.split('/').pop()
    return slugArray.includes(aSlug)
  }) || []
})

// "More Articles" mapping — falls back to recent 10.
const otherArticles = computed(() => candidateArticles.value?.slice(0, 10) || [])

// Related — tag-matched, sorted by overlap, max 4
const relatedArticles = computed(() => {
  if (!articleTags.value.length || !candidateArticles.value?.length) return []
  return candidateArticles.value
    .map((a: any) => {
      const aTags: string[] = Array.isArray(a.tags)
        ? a.tags
        : String(a.tags || '').split(',').map((s: string) => s.trim()).filter(Boolean)
      const overlap = aTags.filter((t: string) => articleTags.value.includes(t)).length
      return { ...a, _overlap: overlap }
    })
    .filter((a: any) => a._overlap > 0)
    .sort((a: any, b: any) => b._overlap - a._overlap)
    .slice(0, 4)
})
</script>
