<template>
  <div class="w-full bg-black rounded-xl overflow-hidden">
    <div class="relative">
      <video ref="videoEl" :src="src" class="w-full" @timeupdate="onTimeUpdate" @loadedmetadata="onLoaded" />
      <div class="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/60 to-transparent">
        <input type="range" min="0" :max="duration" step="0.1" v-model.number="currentTime" @input="onSeek" class="w-full accent-brand" />
        <div class="mt-2 flex items-center gap-3 text-white">
          <button @click="toggle" class="px-3 py-1 rounded bg-white/10 hover:bg-white/20">{{ playing ? 'Pause' : 'Play' }}</button>
          <button @click="toggleMute" class="px-3 py-1 rounded bg-white/10 hover:bg-white/20">{{ muted ? 'Unmute' : 'Mute' }}</button>
          <input type="range" min="0" max="1" step="0.01" v-model.number="volume" @input="onVolume" />
          <select v-model.number="playbackRate" @change="onRate" class="ml-auto bg-white/10 text-white rounded px-2 py-1">
            <option :value="0.5">0.5x</option>
            <option :value="1">1x</option>
            <option :value="1.5">1.5x</option>
            <option :value="2">2x</option>
          </select>
          <button @click="toggleFullscreen" class="px-3 py-1 rounded bg-white/10 hover:bg-white/20">Fullscreen</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{ src: string }>()

const videoEl = ref<HTMLVideoElement | null>(null)
const playing = ref(false)
const muted = ref(false)
const duration = ref(0)
const currentTime = ref(0)
const volume = ref(1)
const playbackRate = ref(1)

function onLoaded() {
  if (videoEl.value) {
    duration.value = videoEl.value.duration || 0
  }
}

function onTimeUpdate() {
  if (videoEl.value) {
    currentTime.value = videoEl.value.currentTime
  }
}

function toggle() {
  const v = videoEl.value
  if (!v) return
  if (v.paused) { v.play(); playing.value = true } else { v.pause(); playing.value = false }
}

function onSeek() {
  if (videoEl.value) videoEl.value.currentTime = currentTime.value
}

function toggleMute() {
  const v = videoEl.value
  if (!v) return
  v.muted = !v.muted
  muted.value = v.muted
}

function onVolume() {
  if (videoEl.value) videoEl.value.volume = volume.value
}

function onRate() {
  if (videoEl.value) videoEl.value.playbackRate = playbackRate.value
}

function toggleFullscreen() {
  const v = videoEl.value
  if (!v) return
  if (document.fullscreenElement) document.exitFullscreen(); else v.requestFullscreen()
}
</script>



