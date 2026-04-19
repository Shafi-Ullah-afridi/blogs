<template>
  <nav aria-label="Breadcrumb" class="mb-6">
    <ol class="flex items-center space-x-2 text-sm text-muted">
      <li>
        <NuxtLink to="/" class="hover:text-primary transition-colors flex items-center gap-1">
          <HomeIcon class="w-4 h-4" />
          <span>Home</span>
        </NuxtLink>
      </li>
      <li><ChevronRightIcon class="w-4 h-4" /></li>
      <li v-if="category">
        <NuxtLink :to="`/category/${category}`" class="hover:text-primary transition-colors capitalize">
          {{ category.replace(/-/g, ' ') }}
        </NuxtLink>
      </li>
      <li v-if="category && title"><ChevronRightIcon class="w-4 h-4" /></li>
      <li v-if="title" class="text-text font-medium truncate max-w-[200px] sm:max-w-md" aria-current="page">
        {{ title }}
      </li>
    </ol>
  </nav>
</template>

<script setup lang="ts">
import { Home as HomeIcon, ChevronRight as ChevronRightIcon } from 'lucide-vue-next'

defineProps<{
  category?: string
  title?: string
}>()
</script>
