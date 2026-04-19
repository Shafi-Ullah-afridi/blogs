<template>
  <div class="min-h-screen bg-neutral flex flex-col">
    <AppHeader />
    <main class="flex-grow max-w-[1100px] mx-auto px-4 sm:px-6 py-6 w-full flex flex-col lg:flex-row gap-10">
      <!-- Main content: 65% -->
      <div class="w-full lg:w-[65%] min-w-0">
        <slot />
      </div>
      <!-- Sidebar: 35% -->
      <div class="w-full lg:w-[35%] shrink-0">
        <Sidebar />
      </div>
    </main>
    <AppFooter />
  </div>
</template>
