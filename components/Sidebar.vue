<template>
  <aside class="space-y-6">

    <!-- Search Widget -->
    <div class="bg-white border border-border p-5">
      <h3 class="font-bold text-sm uppercase tracking-wider text-text mb-3 border-b border-border pb-2">Search</h3>
      <form @submit.prevent="goSearch" class="flex gap-2">
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Search articles..."
          class="flex-1 text-sm px-3 py-2 border border-border focus:outline-none focus:border-primary text-text bg-white"
        />
        <button type="submit" class="bg-primary text-white text-xs px-3 py-2 hover:bg-primary/90 transition-colors">
          Go
        </button>
      </form>
    </div>

    <!-- Recent Posts -->
    <div class="bg-white border border-border p-5">
      <h3 class="font-bold text-sm uppercase tracking-wider text-text mb-3 border-b border-border pb-2">Recent Posts</h3>
      <div v-if="pending" class="text-xs text-muted animate-pulse">Loading...</div>
      <ul v-else class="space-y-2.5">
        <li v-for="article in recentArticles" :key="article._path" class="text-sm">
          <NuxtLink
            :to="`/blog/${article._path.split('/').pop()}`"
            class="text-primary underline leading-snug hover:text-primary/80 transition-colors"
          >
            {{ article.title }}
          </NuxtLink>
          <p v-if="article.date" class="text-xs text-muted mt-0.5">
            {{ new Date(article.date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }) }}
          </p>
        </li>
      </ul>
    </div>

    <!-- Popular Tags -->
    <div v-if="popularTags.length > 0" class="bg-white border border-border p-5">
      <h3 class="font-bold text-sm uppercase tracking-wider text-text mb-3 border-b border-border pb-2">Tags</h3>
      <div class="flex flex-wrap gap-2">
        <NuxtLink
          v-for="{ tag, count } in popularTags"
          :key="tag"
          :to="`/tag/${tag}`"
          class="text-xs text-primary underline border border-border px-2 py-1 bg-neutral hover:bg-white hover:text-primary/80 transition-colors"
        >
          {{ tag }} ({{ count }})
        </NuxtLink>
      </div>
    </div>

    <!-- Ad unit -->
    <AdUnit />

  </aside>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const searchQuery = ref('')
const goSearch = () => {
  if (searchQuery.value.trim()) {
    router.push({ path: '/search', query: { q: searchQuery.value.trim() } })
  }
}

const { data: allArticles, pending } = await useAsyncData('sidebar-all-articles', () =>
  queryContent('articles')
    .only(['title', 'date', '_path', 'tags'])
    .sort({ date: -1 })
    .where({ _extension: 'md' })
    .find()
)

const recentArticles = computed(() => allArticles.value?.slice(0, 8) || [])

// Popular tags (top 15)
const popularTags = computed<{ tag: string; count: number }[]>(() => {
  if (!allArticles.value?.length) return []
  const counts: Record<string, number> = {}
  for (const article of allArticles.value) {
    const tags: string[] = Array.isArray(article.tags)
      ? article.tags
      : String(article.tags || '').split(',').map((s: string) => s.trim()).filter(Boolean)
    for (const tag of tags) {
      if (tag) counts[tag] = (counts[tag] || 0) + 1
    }
  }
  return Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 15)
    .map(([tag, count]) => ({ tag, count }))
})
</script>
