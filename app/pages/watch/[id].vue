<template>
  <section class="grid lg:grid-cols-12 gap-8">
    <div class="lg:col-span-8">
      <!-- Live Stream Player for live videos -->
      <LiveStreamPlayer 
        v-if="video && video.status === 'live'" 
        :hls-url="video.videoUrl" 
        :viewer-count="liveViewCount"
      />
      <!-- Regular Video Player for past/upcoming videos -->
      <VideoPlayer 
        v-else-if="video" 
        :src="video.videoUrl" 
      />
      
      <div class="mt-4">
        <h1 class="text-2xl font-semibold">{{ video?.title }}</h1>
        <div class="mt-2 flex items-center gap-4 text-slate-600">
          <!-- Live viewer count -->
          <span v-if="video?.status === 'live' && liveViewCount > 0" class="flex items-center gap-1 text-red-600 font-medium">
            <div class="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
            {{ liveViewCount.toLocaleString() }} watching now
          </span>
          <!-- Past video views -->
          <span v-else-if="video?.views">{{ video?.views?.toLocaleString() }} views</span>
          <span>{{ video?.postedDate }}</span>
          <NuxtLink to="#" class="ml-auto px-3 py-1.5 rounded-md bg-brand text-white">Subscribe</NuxtLink>
        </div>
        <details class="mt-4 bg-white rounded-md border p-4">
          <summary class="cursor-pointer font-medium">Description</summary>
          <p class="mt-2 text-slate-700">{{ video?.description }}</p>
        </details>
      </div>

      <CommentSection class="mt-6" />
    </div>
    <aside class="lg:col-span-4 space-y-4">
      <h3 class="text-lg font-semibold">More videos</h3>
      <VideoCard v-for="item in others" :key="item.id" :video="item" />
    </aside>
  </section>
</template>

<script setup lang="ts">
import type { Video } from '../../../types'
import VideoPlayer from '../../components/VideoPlayer.vue'
import LiveStreamPlayer from '../../components/LiveStreamPlayer.vue'
import CommentSection from '../../components/CommentSection.vue'
import VideoCard from '../../components/VideoCard.vue'
import { useLiveStreams } from '../../composables/useLiveStreams'

const route = useRoute()
const id = route.params.id as string
const { data } = await useFetch<Video[]>('/api/videos')
const all = computed(() => data.value ?? [])
const video = computed(() => all.value.find(v => v.id === id))
const others = computed(() => all.value.filter(v => v.id !== id && v.status !== 'upcoming').slice(0, 5))

// Get live view count for this video
const { getViewCount, connectSSE } = useLiveStreams()

// Connect to real-time updates
onMounted(() => {
  connectSSE()
})

const liveViewCount = computed(() => {
  if (!video.value || video.value.status !== 'live') return 0
  return getViewCount(video.value.id).value
})
</script>



