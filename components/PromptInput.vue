<template>
  <div class="space-y-3">
    <div>
      <textarea
        v-model="localPrompt"
        rows="3"
        class="w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
        placeholder="Enter your image idea... (e.g., 'a cat in space')"
        :disabled="loading"
      />
      <p v-if="showValidation && localPrompt.trim().length < 3" class="mt-1 text-sm text-red-600">
        Please enter at least 3 characters
      </p>
    </div>
    <div class="flex justify-end">
      <button
        @click="handleEnhance"
        :disabled="isDisabled"
        class="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
      >
        {{ loading ? 'Enhancing...' : 'Enhance Prompt' }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  modelValue: string
  loading: boolean
}>()

const emit = defineEmits<{
  'update:modelValue': [value: string]
  'enhance': []
}>()

const localPrompt = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value),
})

const showValidation = ref(false)

const isDisabled = computed(() => {
  return props.loading || localPrompt.value.trim().length < 3
})

const handleEnhance = () => {
  showValidation.value = true
  if (localPrompt.value.trim().length >= 3) {
    emit('enhance')
  }
}
</script>
