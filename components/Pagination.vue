<template>
  <nav class="flex items-center justify-center gap-2 mt-12" aria-label="Pagination">
    <button 
      @click="navigate(currentPage - 1)" 
      :disabled="currentPage === 1"
      class="p-2 ml-3 bg-white rounded-md border border-border text-muted hover:text-text disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
    >
      <ChevronLeftIcon class="w-5 h-5" />
    </button>
    
    <div v-for="page in totalPages" :key="page">
      <button 
        @click="navigate(page)"
        :class="[
          'w-10 h-10 rounded-md font-medium text-sm transition-colors',
          currentPage === page 
            ? 'bg-primary text-white' 
            : 'bg-white border border-border text-text hover:bg-neutral'
        ]"
      >
        {{ page }}
      </button>
    </div>

    <button 
      @click="navigate(currentPage + 1)" 
      :disabled="currentPage === totalPages"
      class="p-2 bg-white rounded-md border border-border text-muted hover:text-text disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
    >
      <ChevronRightIcon class="w-5 h-5" />
    </button>
  </nav>
</template>

<script setup lang="ts">
import { ChevronLeft as ChevronLeftIcon, ChevronRight as ChevronRightIcon } from 'lucide-vue-next'

const props = defineProps<{
  currentPage: number
  totalPages: number
  basePath: string
}>()

const emit = defineEmits(['change'])

const navigate = (page: number) => {
  if (page >= 1 && page <= props.totalPages) {
    emit('change', page)
  }
}
</script>
