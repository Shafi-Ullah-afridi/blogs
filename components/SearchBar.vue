<template>
  <div class="relative w-full">
    <div class="relative">
      <SearchIcon class="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
      <input 
        v-model="searchQuery" 
        @keydown.enter="submitSearch"
        type="text" 
        placeholder="Search for medical exams, jobs..."
        class="w-full pl-12 pr-4 py-4 rounded-full border border-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary shadow-sm text-text bg-white text-lg"
      />
      <button @click="submitSearch" class="absolute right-3 top-1/2 -translate-y-1/2 bg-primary text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-primary/90 transition-colors">
        Search
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { Search as SearchIcon } from 'lucide-vue-next'

const searchQuery = ref('')
const router = useRouter()

const submitSearch = () => {
  if (searchQuery.value.trim()) {
    router.push({ path: '/search', query: { q: searchQuery.value.trim() } })
  }
}
</script>
