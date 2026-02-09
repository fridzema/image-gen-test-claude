export const useOpenRouter = () => {
  const enhancePrompt = async (prompt: string) => {
    const loading = ref(true)
    const error = ref<string | null>(null)
    const data = ref<string | null>(null)

    try {
      const response = await $fetch<{ enhancedPrompt: string }>('/api/enhance', {
        method: 'POST',
        body: { prompt },
        timeout: 60000,
      })
      data.value = response.enhancedPrompt
    } catch (e: any) {
      error.value = e.data?.message || e.message || 'Failed to enhance prompt'
    } finally {
      loading.value = false
    }

    return { data, error, loading }
  }

  const generateImage = async (prompt: string, aspectRatio: string) => {
    const loading = ref(true)
    const error = ref<string | null>(null)
    const data = ref<string | null>(null)

    try {
      const response = await $fetch<{ imageUrl: string }>('/api/generate', {
        method: 'POST',
        body: { prompt, aspectRatio },
        timeout: 60000,
      })
      data.value = response.imageUrl
    } catch (e: any) {
      error.value = e.data?.message || e.message || 'Failed to generate image'
    } finally {
      loading.value = false
    }

    return { data, error, loading }
  }

  return {
    enhancePrompt,
    generateImage,
  }
}
