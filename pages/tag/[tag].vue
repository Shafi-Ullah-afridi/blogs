<template>
  <div>
    <BreadcrumbNav title="Tag Archive" />

    <!-- Hero Banner -->
    <div class="mb-10 relative bg-white rounded-2xl border border-border overflow-hidden shadow-sm">
      <div class="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 pointer-events-none" />
      <div class="relative px-8 py-10 text-center">
        <div
          class="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-4"
        >
          <TagIcon class="w-7 h-7 text-primary" />
        </div>
        <h1 class="font-serif font-bold text-3xl sm:text-4xl text-text mb-2">
          #<span class="text-primary">{{ displayTag }}</span>
        </h1>
        <p class="text-muted text-sm">
          <span class="font-semibold text-text">{{ articles?.length ?? 0 }}</span>
          {{ (articles?.length ?? 0) !== 1 ? ' articles' : ' article' }} tagged with this topic
        </p>
      </div>
    </div>

    <!-- Results Grid -->
    <div v-if="articles && articles.length > 0" class="flex flex-col gap-6">
      <BlogCard v-for="article in articles" :key="article._path" :article="article" />
    </div>

    <!-- Empty State -->
    <div v-else class="text-center py-20 bg-white rounded-2xl border border-border shadow-sm">
      <div class="w-16 h-16 rounded-2xl bg-neutral flex items-center justify-center mx-auto mb-4">
        <TagIcon class="w-8 h-8 text-muted/50" />
      </div>
      <h2 class="font-serif font-bold text-xl text-text mb-2">No articles found</h2>
      <p class="text-muted text-sm mb-6">
        There are no published articles tagged <strong>#{{ displayTag }}</strong> yet.
      </p>
      <NuxtLink
        to="/"
        class="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors"
      >
        Browse all articles
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { Tag as TagIcon } from 'lucide-vue-next'

const route = useRoute()
const tag = route.params.tag as string

// Display-friendly version (replace hyphens with spaces, capitalize words)
const displayTag = computed(() =>
  tag.replace(/-/g, ' ')
)

const { data: articles } = await useAsyncData(`tag-${tag}`, () =>
  queryContent('articles')
    .where({ tags: { $contains: tag } })
    .sort({ date: -1 })
    .find()
)

useSeoMeta({
  title: `Articles tagged "${displayTag.value}" | MediGuide`,
  description: `Browse all MediGuide articles tagged with "${displayTag.value}". Explore expert insights on medical careers, exams, and global healthcare.`,
  ogTitle: `Tag: #${displayTag.value} | MediGuide`,
  ogDescription: `Explore all articles about ${displayTag.value} on MediGuide.`,
})
</script>
