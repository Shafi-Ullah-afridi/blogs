<template>
  <div>
    <div v-if="pending">Loading article...</div>
    <div v-else-if="error">Article not found.</div>
    <article v-else class="article-content">
      <header class="article-header">
        <h1>{{ post.title }}</h1>
        <p class="post-meta">Published on {{ new Date(post.createdAt).toLocaleDateString() }}</p>
      </header>
      
      <AdUnit />

      <div class="content body-text" v-html="formatContent(post.content)"></div>

      <AdUnit />
    </article>
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'

const route = useRoute()
const { data: post, pending, error } = await useFetch(`/api/posts/${route.params.slug}`)

if (post.value) {
  useSeoMeta({
    title: post.value.metaTitle || post.value.title,
    description: post.value.metaDesc || post.value.excerpt,
    ogTitle: post.value.metaTitle || post.value.title,
    ogDescription: post.value.metaDesc || post.value.excerpt,
    articlePublishedTime: post.value.createdAt
  })
}

const formatContent = (content) => {
  if (!content) return ''
  // Basic markdown to P tags
  return content.replace(/\n\n/g, '</p><p>').replace(/^/, '<p>').replace(/$/, '</p>')
}
</script>

<style scoped>
.article-header {
  margin-bottom: 2rem;
  padding-bottom: 2rem;
  border-bottom: 1px solid var(--border-color);
  text-align: center;
}
.article-header h1 {
  font-size: 2.5rem;
  margin-bottom: 1rem;
}
.post-meta {
  color: var(--secondary-color);
  font-size: 0.875rem;
}
.content {
  font-size: 1.125rem;
  line-height: 1.8;
}
.content :deep(p) {
  margin-bottom: 1.5rem;
}
</style>
