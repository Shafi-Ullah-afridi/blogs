<template>
  <header class="bg-white border-b border-border sticky top-0 z-50">
    <div class="max-w-[1100px] mx-auto px-4 sm:px-6">
      <div class="flex justify-between items-center h-14">

        <!-- Site Name / Logo -->
        <NuxtLink to="/" class="group">
          <span class="font-serif font-bold text-xl text-text tracking-tight group-hover:text-primary transition-colors">
            MediGuide
          </span>
          <span class="hidden sm:inline text-xs text-muted ml-2 font-normal">Medical Careers &amp; Exams</span>
        </NuxtLink>

        <!-- Desktop Nav -->
        <nav class="hidden md:flex items-center gap-6 text-sm">
          <NuxtLink to="/" class="text-text hover:text-primary transition-colors">Home</NuxtLink>
          <NuxtLink to="/privacy-policy" class="text-text hover:text-primary transition-colors">Privacy Policy</NuxtLink>
          <NuxtLink to="/search" class="text-text hover:text-primary transition-colors flex items-center gap-1">
            🔍 Search
          </NuxtLink>
        </nav>

        <!-- Mobile Menu Button -->
        <button @click="isMobileMenuOpen = !isMobileMenuOpen" class="md:hidden text-text hover:text-primary" aria-label="Toggle Menu">
          <span class="text-xl">{{ isMobileMenuOpen ? '✕' : '☰' }}</span>
        </button>
      </div>
    </div>

    <!-- Mobile Nav -->
    <div v-show="isMobileMenuOpen" class="md:hidden border-t border-border bg-white">
      <nav class="flex flex-col px-4 py-3 gap-3 text-sm">
        <NuxtLink to="/" @click="isMobileMenuOpen = false" class="text-text hover:text-primary">Home</NuxtLink>
        <NuxtLink to="/privacy-policy" @click="isMobileMenuOpen = false" class="text-text hover:text-primary">Privacy Policy</NuxtLink>
        <NuxtLink to="/search" @click="isMobileMenuOpen = false" class="text-text hover:text-primary">🔍 Search</NuxtLink>
      </nav>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref } from 'vue'
const isMobileMenuOpen = ref(false)
</script>
