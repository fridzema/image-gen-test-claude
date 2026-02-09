<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 py-8 px-4">
    <div class="max-w-4xl mx-auto space-y-8">
      <!-- Header -->
      <div class="text-center">
        <h1 class="text-4xl font-bold text-gray-900 mb-2">AI Image Generator</h1>
        <p class="text-gray-600">Transform your ideas into stunning images</p>
      </div>

      <!-- Error Alert -->
      <div
        v-if="errorMessage"
        class="fixed top-4 right-4 max-w-md bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg shadow-lg z-50 animate-slide-in"
      >
        <div class="flex items-start">
          <div class="flex-shrink-0">
            <svg class="h-5 w-5 text-red-400" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd" />
            </svg>
          </div>
          <div class="ml-3 flex-1">
            <p class="text-sm">{{ errorMessage }}</p>
          </div>
          <button @click="errorMessage = null" class="ml-3 flex-shrink-0">
            <span class="sr-only">Close</span>
            <svg class="h-5 w-5 text-red-400 hover:text-red-600" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd" />
            </svg>
          </button>
        </div>
      </div>

      <!-- Main Card -->
      <div class="bg-white rounded-xl shadow-xl p-6 space-y-6">
        <!-- Prompt Input -->
        <PromptInput
          v-model="originalPrompt"
          :loading="enhanceLoading"
          @enhance="handleEnhance"
        />

        <!-- Enhanced Prompt Editor -->
        <PromptEditor
          v-model="enhancedPrompt"
          :show="!!enhancedPrompt"
        />

        <!-- Image Generator Controls -->
        <ImageGenerator
          v-model="aspectRatio"
          :disabled="!enhancedPrompt"
          :loading="generateLoading"
          @generate="handleGenerate"
        />

        <!-- Image Preview -->
        <ImagePreview
          :image-url="currentImage"
          :loading="generateLoading"
          :aspect-ratio="aspectRatio"
        />

        <!-- Image History -->
        <ImageHistory
          :history="imageStore.history"
          @select="handleSelectFromHistory"
        />
      </div>

      <!-- Footer -->
      <div class="text-center text-sm text-gray-500">
        <p>Powered by OpenRouter • Gemini 2.0 Flash & Gemini 2.5 Flash Image</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useImageStore } from '~/stores/imageStore'
import type { GeneratedImage } from '~/stores/imageStore'

const imageStore = useImageStore()
const { enhancePrompt, generateImage } = useOpenRouter()

// State
const originalPrompt = ref('')
const enhancedPrompt = ref('')
const aspectRatio = ref('1:1')
const currentImage = ref<string | null>(null)
const enhanceLoading = ref(false)
const generateLoading = ref(false)
const errorMessage = ref<string | null>(null)

// Check for API key on mount
onMounted(async () => {
  try {
    // Try a simple fetch to check if API key is configured
    const response = await $fetch('/api/enhance', {
      method: 'POST',
      body: { prompt: 'test' },
    }).catch((e) => {
      if (e.data?.message?.includes('not configured')) {
        throw new Error('OpenRouter API key not configured. Please add NUXT_OPENROUTER_API_KEY to your .env file.')
      }
      // Other errors are fine for this check
    })
  } catch (e: any) {
    if (e.message?.includes('not configured')) {
      showError(e.message)
    }
  }
})

// Show error with auto-dismiss
const showError = (message: string) => {
  errorMessage.value = message
  setTimeout(() => {
    errorMessage.value = null
  }, 5000)
}

// Handle prompt enhancement
const handleEnhance = async () => {
  enhanceLoading.value = true

  try {
    const result = await enhancePrompt(originalPrompt.value)

    if (result.error.value) {
      showError(result.error.value)
      // Allow user to proceed with original prompt
      enhancedPrompt.value = originalPrompt.value
    } else if (result.data.value) {
      enhancedPrompt.value = result.data.value
    }
  } catch (e: any) {
    showError(e.message || 'Failed to enhance prompt')
    enhancedPrompt.value = originalPrompt.value
  } finally {
    enhanceLoading.value = false
  }
}

// Handle image generation
const handleGenerate = async () => {
  generateLoading.value = true

  try {
    const result = await generateImage(enhancedPrompt.value, aspectRatio.value)

    if (result.error.value) {
      showError(result.error.value)
    } else if (result.data.value) {
      currentImage.value = result.data.value

      // Add to history
      imageStore.addImage({
        prompt: enhancedPrompt.value,
        imageUrl: result.data.value,
        aspectRatio: aspectRatio.value,
      })
    }
  } catch (e: any) {
    showError(e.message || 'Failed to generate image')
  } finally {
    generateLoading.value = false
  }
}

// Handle selecting from history
const handleSelectFromHistory = (image: GeneratedImage) => {
  enhancedPrompt.value = image.prompt
  aspectRatio.value = image.aspectRatio
  currentImage.value = image.imageUrl
}
</script>

<style>
@keyframes slide-in {
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}

.animate-slide-in {
  animation: slide-in 0.3s ease-out;
}
</style>
