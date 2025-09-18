<template>
  <div class="w-1/5 flex items-center">
    $ {{ formatNumber(Number(volume), 2) }}
  </div>
</template>

<script setup lang="ts">
import { formatNumber } from "@/shared/lib/helpers/formatNumber";

defineProps<{ volume: string | number }>();
</script>
