<template>
  <div class="min-h-screen bg-neutral flex flex-col">
    <!-- Admin Header -->
    <header class="bg-white border-b border-border sticky top-0 z-50 shadow-sm">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-16">
          <div class="flex items-center gap-3">
            <div class="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <ShieldIcon class="w-5 h-5 text-white" />
            </div>
            <div>
              <span class="font-serif font-bold text-lg text-text">MediGuide</span>
              <span class="ml-2 text-xs font-semibold text-white bg-primary px-2 py-0.5 rounded-full">Admin</span>
            </div>
          </div>
          <div class="flex items-center gap-4">
            <NuxtLink to="/" class="text-sm text-muted hover:text-primary flex items-center gap-1.5 transition-colors" target="_blank">
              <ExternalLinkIcon class="w-4 h-4" />
              View Site
            </NuxtLink>
            <NuxtLink to="/admin" class="text-sm text-muted hover:text-primary flex items-center gap-1.5 transition-colors">
              <LayoutDashboardIcon class="w-4 h-4" />
              Dashboard
            </NuxtLink>
            <NuxtLink to="/admin/editor" class="bg-primary hover:bg-primary/90 text-white text-sm font-medium px-4 py-2 rounded-lg flex items-center gap-2 transition-colors">
              <PlusIcon class="w-4 h-4" />
              New Article
            </NuxtLink>
            <button @click="logout" title="Logout" class="text-sm text-red-500 hover:text-red-700 bg-red-50 hover:bg-red-100 px-3 py-2 rounded-lg flex items-center gap-1.5 transition-colors">
              <LogOutIcon class="w-4 h-4" />
              <span class="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </div>
    </header>

    <main class="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
      <slot />
    </main>

    <footer class="border-t border-border bg-white py-4 text-center text-xs text-muted">
      MediGuide Admin Panel &mdash; Changes are written directly to your content files.
    </footer>
  </div>
</template>

<script setup lang="ts">
import {
  Shield as ShieldIcon,
  ExternalLink as ExternalLinkIcon,
  LayoutDashboard as LayoutDashboardIcon,
  Plus as PlusIcon,
  LogOut as LogOutIcon
} from 'lucide-vue-next'

const logout = () => {
  if (process.client) {
    localStorage.removeItem('mg_admin_token')
    window.location.href = '/admin'
  }
}
</script>
