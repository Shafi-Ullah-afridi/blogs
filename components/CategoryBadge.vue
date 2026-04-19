<template>
  <span :class="['px-3 py-1 text-xs font-semibold rounded-full', colorClass]">
    {{ category }}
  </span>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  category: string
}>()

const colorClass = computed(() => {
  const map: Record<string, string> = {
    'Medical Exams': 'bg-primary/10 text-primary',
    'Careers': 'bg-secondary/10 text-secondary',
    'Finance': 'bg-accent/10 text-accent-opacity', // Adjust as needed
  }
  return map[props.category] || 'bg-neutral text-muted border border-border'
})
</script>
