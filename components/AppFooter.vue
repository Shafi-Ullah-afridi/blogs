<template>
  <footer class="bg-white border-t border-border mt-12">
    <div class="max-w-[1100px] mx-auto px-4 sm:px-6 py-5">
      <div class="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted">
        <p>© {{ new Date().getFullYear() }} MediGuide. All rights reserved.</p>
        <nav class="flex items-center gap-4">
          <NuxtLink to="/" class="hover:text-primary transition-colors">Home</NuxtLink>
          <NuxtLink to="/privacy-policy" class="hover:text-primary transition-colors">Privacy Policy</NuxtLink>
          <NuxtLink to="/search" class="hover:text-primary transition-colors">Search</NuxtLink>
          <NuxtLink to="/admin" class="hover:text-primary transition-colors text-muted/70 hover:text-primary/70 ml-2">Admin</NuxtLink>
        </nav>
      </div>
    </div>
  </footer>
</template>
