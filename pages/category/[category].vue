<template>
  <div>
    <BreadcrumbNav :category="route.params.category" />
    <div class="mb-10 border-b border-border pb-6">
      <h1 class="font-serif font-bold text-4xl text-primary mb-2 capitalize">Category: {{ formattedCategory }}</h1>
      <p class="text-muted text-lg">{{ articles.length }} post{{ articles.length !== 1 ? 's' : '' }} published in this category.</p>
    </div>

    <div class="flex flex-col gap-6">
      <BlogCard v-for="article in articles" :key="article._path" :article="article" />
    </div>
    
    <div v-if="articles && articles.length === 0" class="text-center py-12 text-muted">
      No articles found in this category.
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'
import { computed } from 'vue'

const route = useRoute()
const formattedCategory = computed(() => (route.params.category as string).replace(/-/g, ' '))

const catMap: Record<string, string> = {
  'medical-exams': 'Medical Exams',
  'careers': 'Careers',
  'finance': 'Finance'
}

const targetCategory = catMap[route.params.category as string] || formattedCategory.value

const { data: articles } = await useAsyncData(`cat-${route.params.category}`, () => {
    return queryContent('articles')
      .where({ category: targetCategory })
      .sort({ date: -1 })
      .find()
})

useSeoMeta({
  title: `${targetCategory} | MediGuide Categories`,
})
</script>
