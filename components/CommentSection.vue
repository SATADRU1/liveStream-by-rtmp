<template>
  <section class="mt-8">
    <h3 class="text-lg font-semibold">Comments</h3>
    <form @submit.prevent="addComment" class="mt-4 flex items-start gap-3">
      <img src="https://i.pravatar.cc/50" alt="me" class="w-10 h-10 rounded-full" />
      <div class="flex-1">
        <input v-model="text" placeholder="Add a public comment..." class="w-full border border-slate-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand bg-white" />
        <div class="mt-2 flex gap-2 justify-end">
          <button type="button" @click="text=''" class="px-3 py-1 rounded-md border">Cancel</button>
          <button type="submit" :disabled="!text.trim()" class="px-3 py-1 rounded-md bg-brand text-white disabled:opacity-50">Comment</button>
        </div>
      </div>
    </form>
    <ul class="mt-6 space-y-4">
      <li v-for="c in comments" :key="c.id" class="flex gap-3">
        <img :src="c.avatar" :alt="c.author" class="w-10 h-10 rounded-full" />
        <div>
          <p class="text-sm"><span class="font-semibold">{{ c.author }}</span> <span class="text-slate-500">• {{ c.date }}</span></p>
          <p class="mt-1">{{ c.text }}</p>
        </div>
      </li>
    </ul>
  </section>
</template>

<script setup lang="ts">
interface CommentItem {
  id: string
  author: string
  avatar: string
  date: string
  text: string
}

const props = defineProps<{ initial?: CommentItem[] }>()
const comments = ref<CommentItem[]>(props.initial ?? [
  { id: '1', author: 'Alex', avatar: 'https://i.pravatar.cc/100?img=14', date: 'Today', text: 'Great stream!' },
  { id: '2', author: 'Jordan', avatar: 'https://i.pravatar.cc/100?img=25', date: 'Yesterday', text: 'Loved the insights.' }
])

const text = ref('')
function addComment() {
  if (!text.value.trim()) return
  comments.value.unshift({ id: Math.random().toString(36).slice(2), author: 'You', avatar: 'https://i.pravatar.cc/100?img=49', date: 'Now', text: text.value })
  text.value = ''
}
</script>



