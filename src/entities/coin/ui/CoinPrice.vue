<template>
  <div class="w-1/5 flex items-center">
   $ {{ formatNumber(Number(price), decimals_places) }}
  </div>
</template>

<script setup lang="ts">
import { formatNumber } from "@/shared/lib/helpers/formatNumber";
defineProps<{ price: string | number; decimals_places: number  }>();
</script>
