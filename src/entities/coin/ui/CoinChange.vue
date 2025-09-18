<template>
    <div class="w-1/5 flex items-center">
      <p :class="change.direction === 'Down' ? 'text-red-500' : 'text-green-500'">
        {{ change.percent }}% ({{ change.amount }})
      </p>
    </div>
  </template>
  
  <script setup lang="ts">
  defineProps<{ change: { direction: string; percent: number; amount: number } }>();
  </script>
  