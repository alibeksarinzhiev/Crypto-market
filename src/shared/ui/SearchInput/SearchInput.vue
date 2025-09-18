<template>
    <input
      type="text"
      :value="modelValue"
      @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
      :placeholder="placeholder"
      :class="class"
    />
  </template>
  
  <script setup lang="ts">
  defineProps<{
    modelValue: string
    placeholder?: string
    class?: string
  }>()
  
  defineEmits<{
    (e: "update:modelValue", value: string): void
  }>()
  </script>
  