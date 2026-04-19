<template>
  <article class="bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-200 border border-border overflow-hidden p-5 sm:p-6">
    <NuxtLink :to="article._path" class="group">
      <h2 class="font-serif font-bold text-lg sm:text-xl text-text mb-3 group-hover:text-primary transition-colors">
        {{ article.title }}
      </h2>
    </NuxtLink>
    <p class="text-muted text-sm leading-relaxed line-clamp-4 mb-3">
      {{ article.description || article.excerpt }}
    </p>
    <div class="flex items-center gap-3 text-xs text-muted">
      <span class="font-medium text-text">{{ article.author || 'Editorial Team' }}</span>
      <span>&bull;</span>
      <span>{{ article.date ? new Date(article.date).toLocaleDateString() : '' }}</span>
      <span>&bull;</span>
      <NuxtLink :to="article._path" class="text-primary hover:underline font-medium">Read more →</NuxtLink>
    </div>
  </article>
</template>

<script setup lang="ts">
defineProps<{
  article: any
}>()
</script>
