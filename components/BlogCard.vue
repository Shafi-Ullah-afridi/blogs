<template>
  <article class="bg-white border border-border p-6 shadow-sm">

    <!-- Title -->
    <NuxtLink :to="articlePath" class="underline text-primary hover:text-primary/80 transition-colors">
      <h2 class="font-serif font-bold text-xl sm:text-2xl leading-snug mb-1">
        {{ article.title }}
      </h2>
    </NuxtLink>

    <!-- Date · by Author -->
    <p class="text-xs text-muted mb-4">
      {{ formattedDate }}
      <template v-if="author"> · by <span class="text-text">{{ author }}</span></template>
      <template v-if="article.category">
        · in
        <NuxtLink :to="`/category/${article.category.toLowerCase().replace(/\s+/g, '-')}`" class="text-primary underline hover:text-primary/80 transition-colors">
          {{ article.category }}
        </NuxtLink>
      </template>
    </p>

    <!-- Excerpt + inline Read more -->
    <p class="text-sm text-text leading-relaxed mb-3">
      {{ excerpt }}
      <template v-if="excerpt"> … </template>
      <NuxtLink :to="articlePath" class="text-primary underline font-medium hover:text-primary/80 transition-colors">Read more</NuxtLink>
    </p>

    <!-- Admin Curated Related Links inside the card -->
    <div v-if="relatedLinks.length > 0" class="mb-4 pl-3 border-l-2 border-primary/20">
      <span class="text-xs font-semibold text-muted uppercase tracking-wider block mb-1.5">Related</span>
      <ul class="space-y-1">
        <li v-for="link in relatedLinks" :key="link.slug" class="flex items-start gap-1.5">
          <span class="text-primary mt-0.5 shrink-0 text-xs text-primary/70">›</span>
          <NuxtLink :to="`/blog/${link.slug}`" class="text-primary underline text-sm leading-tight font-medium hover:text-primary/80 transition-colors">
            {{ link.title }}
          </NuxtLink>
        </li>
      </ul>
    </div>

    <!-- Tags row -->
    <div v-if="allTags.length > 0" class="flex items-start gap-2 flex-wrap text-xs">
      <span class="text-muted">Tags:</span>
      <template v-for="(tag, i) in visibleTags" :key="tag">
        <NuxtLink :to="`/tag/${tag}`" class="text-primary underline hover:text-primary/80 transition-colors">{{ tag }}</NuxtLink>
        <span class="text-muted" v-if="i < visibleTags.length - 1 || extraTagCount > 0">,</span>
      </template>
      <span v-if="extraTagCount > 0" class="text-muted">+{{ extraTagCount }} more</span>
    </div>

  </article>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  article: any
}>()

const MAX_TAGS = 5

const articlePath = computed(() => {
  const path = props.article._path
  if (path) {
    const slug = path.split('/').pop()
    return `/blog/${slug}`
  }
  return `/blog/${props.article.slug}`
})

const excerpt = computed(
  () => props.article.description || props.article.excerpt || ''
)

const author = computed(() => props.article.author || '')

const formattedDate = computed(() => {
  if (!props.article.date) return ''
  return new Date(props.article.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
})

const allTags = computed<string[]>(() => {
  const t = props.article.tags
  if (!t) return []
  return Array.isArray(t) ? t : String(t).split(',').map((s: string) => s.trim()).filter(Boolean)
})

const visibleTags = computed(() => allTags.value.slice(0, MAX_TAGS))
const extraTagCount = computed(() => Math.max(0, allTags.value.length - MAX_TAGS))

const relatedLinks = computed(() => {
  const manualSlugs = props.article.relatedSlugs
  if (!manualSlugs) return []
  const slugArray = Array.isArray(manualSlugs) ? manualSlugs : String(manualSlugs).split(',').map((s: string) => s.trim()).filter(Boolean)
  
  return slugArray.map(slug => {
    // Format slug into a decent title: 'managing-stress-in-medical-residency' -> 'Managing Stress In Medical Residency'
    const title = slug
      .split('-')
      .map((word: string) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ')
    return { slug, title }
  })
})
</script>
