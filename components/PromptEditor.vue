<template>
  <Transition
    enter-active-class="transition-all duration-300 ease-out"
    enter-from-class="opacity-0 -translate-y-4"
    enter-to-class="opacity-100 translate-y-0"
    leave-active-class="transition-all duration-200 ease-in"
    leave-from-class="opacity-100 translate-y-0"
    leave-to-class="opacity-0 -translate-y-4"
  >
    <div v-if="show" class="space-y-2">
      <label class="block text-sm font-medium text-gray-700">
        Enhanced Prompt (edit if needed)
      </label>
      <textarea
        v-model="localPrompt"
        rows="5"
        class="w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
      />
    </div>
  </Transition>
</template>

<script setup lang="ts">
const props = defineProps<{
  modelValue: string
  show: boolean
}>()

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const localPrompt = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value),
})
</script>
