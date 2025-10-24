<template>
  <div class="w-full bg-black rounded-xl overflow-hidden">
    <div class="relative">
      <video 
        ref="videoEl" 
        :src="hlsUrl" 
        class="w-full h-auto"
        controls
        autoplay
        muted
        @loadstart="onLoadStart"
        @canplay="onCanPlay"
        @error="onError"
      />
      
      <!-- Live indicator -->
      <div class="absolute top-4 left-4 flex items-center gap-2">
        <div class="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
        <span class="text-white text-sm font-semibold bg-black/50 px-2 py-1 rounded">
          LIVE
        </span>
        <span v-if="viewerCount && viewerCount > 0" class="text-white text-sm bg-black/50 px-2 py-1 rounded">
          {{ viewerCount.toLocaleString() }} viewers
        </span>
      </div>

      <!-- Loading overlay -->
      <div v-if="isLoading" class="absolute inset-0 bg-black/50 flex items-center justify-center">
        <div class="text-white text-center">
          <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
          <p>Loading stream...</p>
        </div>
      </div>

      <!-- Error overlay -->
      <div v-if="hasError" class="absolute inset-0 bg-black/50 flex items-center justify-center">
        <div class="text-white text-center">
          <p class="text-red-400 mb-4">Failed to load stream</p>
          <button 
            @click="retry" 
            class="px-4 py-2 bg-red-500 hover:bg-red-600 rounded"
          >
            Retry
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  hlsUrl: string
  viewerCount?: number
}

const props = defineProps<Props>()

const videoEl = ref<HTMLVideoElement | null>(null)
const isLoading = ref(true)
const hasError = ref(false)
let hls: any = null

const onLoadStart = () => {
  isLoading.value = true
  hasError.value = false
}

const onCanPlay = () => {
  isLoading.value = false
  hasError.value = false
}

const onError = (event: Event) => {
  console.error('Video error:', event)
  isLoading.value = false
  hasError.value = true
}

const retry = () => {
  if (videoEl.value) {
    videoEl.value.load()
  }
}

// Initialize HLS.js for better compatibility
const initHLS = async () => {
  if (!videoEl.value) return

  try {
    // Dynamic import of HLS.js
    const Hls = (await import('hls.js')).default

    if (Hls.isSupported()) {
      hls = new Hls({
        enableWorker: true,
        lowLatencyMode: true,
        backBufferLength: 90
      })

      hls.loadSource(props.hlsUrl)
      hls.attachMedia(videoEl.value)

      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        console.log('HLS manifest parsed')
        isLoading.value = false
      })

      hls.on(Hls.Events.ERROR, (event: any, data: any) => {
        console.error('HLS error:', data)
        if (data.fatal) {
          hasError.value = true
          isLoading.value = false
        }
      })
    } else if (videoEl.value.canPlayType('application/vnd.apple.mpegurl')) {
      // Native HLS support (Safari)
      videoEl.value.src = props.hlsUrl
    } else {
      throw new Error('HLS not supported')
    }
  } catch (error) {
    console.error('Failed to initialize HLS:', error)
    hasError.value = true
    isLoading.value = false
  }
}

// Initialize HLS when component mounts
onMounted(() => {
  if (videoEl.value) {
    initHLS()
  }
})

// Clean up HLS instance
onUnmounted(() => {
  if (hls) {
    hls.destroy()
  }
})

// Auto-retry on error
watch(hasError, (error) => {
  if (error) {
    setTimeout(() => {
      retry()
    }, 3000)
  }
})
</script>
