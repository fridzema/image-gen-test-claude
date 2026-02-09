<template>
  <div v-if="history.length > 0" class="space-y-3">
    <h2 class="text-lg font-semibold text-gray-800">History</h2>
    <div class="flex gap-3 overflow-x-auto pb-2">
      <button
        v-for="item in history"
        :key="item.id"
        @click="emit('select', item)"
        class="flex-shrink-0 w-24 h-24 rounded-lg overflow-hidden border-2 border-gray-200 hover:border-blue-500 transition-colors cursor-pointer"
        :title="item.prompt"
      >
        <img
          :src="item.imageUrl"
          :alt="item.prompt"
          class="w-full h-full object-cover"
        />
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { GeneratedImage } from '~/stores/imageStore'

defineProps<{
  history: GeneratedImage[]
}>()

const emit = defineEmits<{
  'select': [image: GeneratedImage]
}>()
</script>
