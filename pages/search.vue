<template>
  <div class="max-w-4xl mx-auto w-full pt-8">
    <div class="mb-10 text-center">
      <h1 class="font-serif font-bold text-4xl text-text mb-6">Search Articles</h1>
      <div class="relative max-w-2xl mx-auto">
        <SearchIcon class="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
        <input 
          v-model="searchQuery" 
          type="text" 
          placeholder="Search topics, exams, jobs..."
          class="w-full pl-12 pr-4 py-4 rounded-full border-2 border-border focus:outline-none focus:border-primary shadow-sm text-text bg-white text-lg transition-colors"
        />
      </div>
    </div>

    <div v-if="pending" class="text-center py-12 text-muted animate-pulse">
      Searching...
    </div>
    
    <div v-else-if="filteredArticles && filteredArticles.length > 0">
      <p class="text-muted mb-6 text-center">Found {{ filteredArticles.length }} results for "{{ searchQuery }}"</p>
      <div class="flex flex-col gap-6">
        <BlogCard v-for="article in filteredArticles" :key="article._path" :article="article" />
      </div>
    </div>
    
    <div v-else-if="searchQuery && !pending" class="text-center py-16 bg-white rounded-2xl border border-border">
      <h3 class="font-bold text-xl text-text mb-2">No results found</h3>
      <p class="text-muted mb-6">We couldn't find any articles matching "{{ searchQuery }}". Try different keywords.</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, computed } from 'vue'
import { useRoute } from 'vue-router'
import { Search as SearchIcon } from 'lucide-vue-next'

definePageMeta({
  layout: 'default' // Render cleanly without sidebar 
})

const route = useRoute()
const searchQuery = ref(route.query.q as string || '')

const { data: allArticles, pending } = await useAsyncData('all-search-articles', () => queryContent('articles').find())

const filteredArticles = computed(() => {
  if (!searchQuery.value || !allArticles.value) return []
  const q = searchQuery.value.toLowerCase()
  return allArticles.value.filter(article => {
    return (article.title && article.title.toLowerCase().includes(q)) || 
           (article.description && article.description.toLowerCase().includes(q)) ||
           (article.excerpt && article.excerpt.toLowerCase().includes(q)) ||
           (article.tags && article.tags.some((t: string) => t.toLowerCase().includes(q)))
  })
})

useSeoMeta({
  title: 'Search | MediGuide'
})
</script>
