<template>
  <NuxtLink :to="link" class="group block bg-white rounded-xl overflow-hidden shadow-card hover:shadow-lg transition-shadow">
    <div class="relative">
      <img :src="video.thumbnailUrl" :alt="video.title" class="h-48 w-full object-cover" />
      <span v-if="video.status==='live'" class="absolute top-3 left-3 text-xs font-semibold bg-red-500 text-white px-2 py-1 rounded flex items-center gap-1">
        <div class="w-2 h-2 bg-white rounded-full animate-pulse"></div>
        LIVE
      </span>
      <span v-if="video.status==='upcoming' && video.scheduledTime" class="absolute top-3 left-3 text-xs font-medium bg-white/90 text-slate-800 px-2 py-1 rounded">{{ scheduleLabel }}</span>
      
      <!-- Live viewer count -->
      <div v-if="video.status==='live' && liveViewCount > 0" class="absolute top-3 right-3 text-xs font-medium bg-black/50 text-white px-2 py-1 rounded">
        {{ liveViewCount.toLocaleString() }} watching
      </div>
    </div>
    <div class="p-4">
      <h3 class="text-lg font-semibold leading-snug group-hover:text-brand">{{ video.title }}</h3>
      <p class="mt-2 text-sm text-slate-600 line-clamp-2">{{ video.description }}</p>
      <div class="mt-4 flex items-center justify-between">
        <div class="flex items-center gap-3">
          <img :src="video.creator.avatarUrl" :alt="video.creator.name" class="w-8 h-8 rounded-full" />
          <div class="text-sm">
            <p class="font-medium">{{ video.creator.name }}</p>
            <p class="text-slate-500">{{ video.postedDate }}</p>
          </div>
        </div>
        <div v-if="video.status==='past' && video.views" class="text-xs text-slate-500">{{ video.views.toLocaleString() }} views</div>
      </div>
    </div>
  </NuxtLink>
  
</template>

<script setup lang="ts">
import type { Video } from '../../types'
import { useLiveStreams } from '../composables/useLiveStreams'

const props = defineProps<{ video: Video }>()

const { getViewCount } = useLiveStreams()

const link = computed(() => props.video.status === 'upcoming' ? '#' : `/watch/${props.video.id}`)

const scheduleLabel = computed(() => {
  if (!props.video.scheduledTime) return ''
  const dt = new Date(props.video.scheduledTime)
  return dt.toLocaleString()
})

// Get live view count for this video
const liveViewCount = computed(() => {
  if (props.video.status !== 'live') return 0
  return getViewCount(props.video.id).value
})
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>



