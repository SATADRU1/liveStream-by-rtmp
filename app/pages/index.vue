<template>
  <section>
    <h1 class="text-4xl font-bold">Live Streams</h1>
    <p class="mt-2 text-slate-600">Watch past, present, and future streams from our creators.</p>

    <div class="mt-10 space-y-12">
      <div>
        <h2 class="text-2xl font-semibold flex items-center gap-2">Present <span class="text-brand text-base">(Live)</span></h2>
        <div class="mt-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <VideoCard v-for="v in liveVideos" :key="v.id" :video="v" />
        </div>
      </div>

      <div>
        <h2 class="text-2xl font-semibold">Past (VOD)</h2>
        <div class="mt-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <VideoCard v-for="v in pastVideos" :key="v.id" :video="v" />
        </div>
      </div>

      <div>
        <h2 class="text-2xl font-semibold">Future (Coming Soon)</h2>
        <div class="mt-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <VideoCard v-for="v in upcomingVideos" :key="v.id" :video="v" />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { Video } from '../../types'
import { useLiveStreams } from '../composables/useLiveStreams'

// Fetch videos and live streams
const { data } = await useFetch<Video[]>('/api/videos')
const videos = computed(() => data.value ?? [])

// Use live streams composable for real-time updates
const { connectSSE, liveStreams, fetchStreams } = useLiveStreams()

// Connect to real-time updates
onMounted(() => {
  connectSSE()
  fetchStreams()
})

const liveVideos = computed(() => videos.value.filter(v => v.status === 'live'))
const pastVideos = computed(() => videos.value.filter(v => v.status === 'past'))
const upcomingVideos = computed(() => videos.value.filter(v => v.status === 'upcoming'))
</script>



