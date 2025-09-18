<template>
  <main class="container mx-auto px-4 py-6">
    <section class="pt-4">
      <h1 class="text-2xl font-bold mb-6">Market Overview</h1>

      <CoinTable />
    </section>
  </main>
</template>

<script setup lang="ts">
import CoinTable from "@/entities/coin/ui/CoinTable.vue";
</script>
