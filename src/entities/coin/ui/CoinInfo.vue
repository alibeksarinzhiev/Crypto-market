<template>
    <div class="w-1/5 flex items-center gap-2">
      <img
        :src="`data:image/svg+xml;base64,${coin.icon}`"
        alt="coin icon"
        class="w-9 h-9"
      />
      <div>
        <h3 class="font-medium">{{ coin.ticker }}</h3>
        <p class="text-gray-500 text-sm">{{ coin.code }}</p>
      </div>
    </div>
  </template>
  
  <script setup lang="ts">
  defineProps<{ coin: any }>();
  </script>
  