import { defineStore } from 'pinia'

export interface GeneratedImage {
  id: string
  prompt: string
  imageUrl: string
  aspectRatio: string
  createdAt: number
}

export const useImageStore = defineStore('images', {
  state: () => ({
    history: [] as GeneratedImage[],
  }),

  actions: {
    addImage(image: Omit<GeneratedImage, 'id' | 'createdAt'>) {
      const newImage: GeneratedImage = {
        ...image,
        id: Date.now().toString(),
        createdAt: Date.now(),
      }

      // Add to beginning of array
      this.history.unshift(newImage)

      // Keep only the last 5 images
      if (this.history.length > 5) {
        this.history = this.history.slice(0, 5)
      }
    },

    clearHistory() {
      this.history = []
    },
  },
})
