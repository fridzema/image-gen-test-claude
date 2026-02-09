<template>
  <div class="space-y-2">
    <h2 class="text-lg font-semibold text-gray-800">Preview</h2>
    <div
      class="relative rounded-lg overflow-hidden bg-gray-50 flex items-center justify-center"
      :class="containerClass"
    >
      <!-- Loading state -->
      <div v-if="loading" class="absolute inset-0 flex flex-col items-center justify-center">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        <p class="mt-4 text-gray-600">Generating...</p>
      </div>

      <!-- Empty state -->
      <div v-else-if="!imageUrl" class="border-2 border-dashed border-gray-300 rounded-lg w-full h-full flex items-center justify-center">
        <p class="text-gray-400 text-center px-4">Your image will appear here</p>
      </div>

      <!-- Image -->
      <img
        v-else
        :src="imageUrl"
        alt="Generated image"
        class="w-full h-full object-contain shadow-lg"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  imageUrl: string | null
  loading: boolean
  aspectRatio: string
}>()

const containerClass = computed(() => {
  const baseClass = 'w-full'

  switch (props.aspectRatio) {
    case '16:9':
      return `${baseClass} aspect-[16/9]`
    case '9:16':
      return `${baseClass} aspect-[9/16] max-w-md mx-auto`
    case '1:1':
    default:
      return `${baseClass} aspect-square max-w-2xl mx-auto`
  }
})
</script>
