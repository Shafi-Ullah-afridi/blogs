<template>
  <div>
    <!-- Top Ad Banner -->
    <div class="mb-6">
      <AdUnit ad-format="horizontal" />
    </div>

    <!-- Article listing -->
    <div class="flex flex-col gap-6">
      <BlogCard v-for="article in paginatedArticles" :key="article._path" :article="article" />
    </div>

    <div v-if="allArticles && allArticles.length === 0" class="text-center py-12 text-muted text-sm">
      No articles found. Check back soon!
    </div>

    <!-- Ad Unit between articles and pagination -->
    <div v-if="totalPages > 1 || paginatedArticles.length > 0" class="my-8">
      <AdUnit ad-format="horizontal" />
    </div>

    <!-- Pagination -->
    <div v-if="totalPages > 1" class="flex justify-between items-center bg-white border border-border p-4 shadow-sm mb-6">
      <div class="w-24">
        <NuxtLink
          v-if="currentPage > 1"
          :to="{ query: { page: currentPage - 1 } }"
          class="text-primary hover:text-primary/80 transition-colors text-sm font-medium flex items-center gap-1"
        >
          &larr; Newer
        </NuxtLink>
      </div>
      
      <span class="text-xs text-muted font-medium uppercase tracking-widest">
        Page {{ currentPage }} of {{ totalPages }}
      </span>

      <div class="w-24 text-right">
        <NuxtLink
          v-if="currentPage < totalPages"
          :to="{ query: { page: currentPage + 1 } }"
          class="text-primary hover:text-primary/80 transition-colors text-sm font-medium flex items-center justify-end gap-1"
        >
          Older &rarr;
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

useSeoMeta({
  title: 'MediGuide - Medical Careers, Exams & Global Healthcare',
  description: 'Your definitive guide for medical exams, healthcare careers, international placements, and financial aid specifically tailored for aspiring and practicing doctors globally.',
  ogTitle: 'MediGuide - Medical Careers, Exams & Global Healthcare',
  ogDescription: 'Your definitive guide for medical exams, healthcare careers, international placements, and financial aid specifically tailored for aspiring and practicing doctors globally.',
})

const route = useRoute()

const { data: articles } = await useAsyncData('home-articles', () => queryContent('articles').sort({ date: -1 }).find())

const allArticles = computed(() => articles.value || [])
const itemsPerPage = 5

// Determine current page from query string
const currentPage = computed(() => {
  const pageStr = route.query.page
  const pageNum = Number(pageStr)
  if (!isNaN(pageNum) && pageNum > 0) {
    return pageNum
  }
  return 1
})

const totalPages = computed(() => Math.ceil(allArticles.value.length / itemsPerPage))

// Slice articles array for the current page
const paginatedArticles = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  const end = start + itemsPerPage
  return allArticles.value.slice(start, end)
})
</script>
