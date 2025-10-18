<template>
  <header class="bg-white/70 backdrop-blur border-b border-slate-200">
    <div class="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
      <NuxtLink to="/" class="flex items-center gap-2">
        <div class="w-8 h-8 rounded-md bg-brand"></div>
        <span class="font-semibold text-xl">RedCat_Live</span>
      </NuxtLink>
      <nav class="hidden sm:flex items-center gap-6">
        <NuxtLink class="hover:text-brand" to="#">Store</NuxtLink>
        <NuxtLink class="hover:text-brand" to="#">About</NuxtLink>
        <NuxtLink to="/login" class="px-3 py-1.5 rounded-md bg-brand text-white shadow-sm hover:bg-brand-dark">
          Login
        </NuxtLink>
      </nav>
    </div>
  </header>
</template>

<script setup lang="ts">
</script>



