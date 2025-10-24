<template>
  <div class="min-h-screen bg-slate-50 text-slate-800">
    <Navbar />
    <main class="max-w-7xl mx-auto px-6 pb-16 pt-8">
      <slot />
    </main>
  </div>
</template>

<script setup lang="ts">
import Navbar from '../components/Navbar.vue'
</script>



