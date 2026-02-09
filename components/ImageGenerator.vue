<template>
  <div class="space-y-4">
    <div>
      <label class="block text-sm font-medium text-gray-700 mb-2">
        Aspect Ratio
      </label>
      <select
        v-model="localAspectRatio"
        class="w-full sm:w-auto rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
        :disabled="loading"
      >
        <option value="1:1">Square (1:1)</option>
        <option value="16:9">Landscape (16:9)</option>
        <option value="9:16">Portrait (9:16)</option>
      </select>
    </div>
    <button
      @click="emit('generate')"
      :disabled="disabled || loading"
      class="w-full sm:w-auto px-8 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors font-medium"
    >
      {{ loading ? 'Generating...' : 'Generate Image' }}
    </button>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  modelValue: string
  disabled: boolean
  loading: boolean
}>()

const emit = defineEmits<{
  'update:modelValue': [value: string]
  'generate': []
}>()

const localAspectRatio = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value),
})
</script>
