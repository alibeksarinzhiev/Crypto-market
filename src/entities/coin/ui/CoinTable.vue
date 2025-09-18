<template>
    <div class="w-full bg-white text-black py-2 px-4">
      <!-- Search input for filtering coins -->
      <SearchInput
        v-model="search"
        placeholder="Search coin..."
        class="border rounded px-2 py-2 mb-4 w-full"
      />
  
      <!-- Table header with sortable columns -->
      <CoinTableHeader
        :sortField="coinStore.sortField"
        :sortOrder="coinStore.sortOrder"
        @sort="coinStore.setSort"
      />
  
      <!-- Loading and error states -->
      <div v-if="isLoading" class="text-gray-500 py-4">Loading...</div>
      <div v-else-if="isError" class="text-red-500 py-4">Failed to load data</div>
  
      <!-- Coins list -->
      <div v-else>
        <CoinRow v-for="coin in displayedCoins" :key="coin.code" :coin="coin" />
      </div>
    </div>
  </template>
  
  <script setup lang="ts">
  import { ref, watch, computed } from "vue";
  import { useCoins } from "@/entities/coin/hook/useCoins";
  import { useCoinStore } from "@/entities/coin/model/coin.store";
  import CoinTableHeader from "./CoinTableHeader.vue";
  import CoinRow from "./CoinRow.vue";
  import { SearchInput } from "@/shared/ui/SearchInput";
  
  /**
   * Fetch and combine coin data using the composable.
   * coins: computed array of coins with meta + market
   * isLoading / isError: query states
   */
  const { coins, isLoading, isError } = useCoins();
  
  /**
   * Pinia store for sorting and filtering coins.
   * Holds current search query, sort field, and sort order.
   */
  const coinStore = useCoinStore();
  
  // Local search ref bound to the store
  const search = ref(coinStore.search);
  watch(search, (val) => coinStore.setSearch(val));
  
  /**
   * Computed array of coins to display after applying
   * store-based search filter and sorting.
   */
  const displayedCoins = computed(() =>
    coinStore.sortAndFilterCoins(coins.value)
  );
  </script>
  