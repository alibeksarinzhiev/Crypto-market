<template>
  <div
    class="flex flex-row text-xs md:text-sm lg:text-base sm:flex-row sm:items-center justify-between py-4 border-b"
  >
    <!-- Coin info -->
    <CoinInfo :coin="coin" />

    <!-- Price -->
    <CoinPrice
      :price="coin.market?.price.last"
      :decimals_places="coin.decimals_places"
      class="mt-2 sm:mt-0"
    />

    <!-- 24h Change -->
    <CoinChange :change="coin.market?.price.change" class="mt-2 sm:mt-0" />

    <!-- 24h Volume -->
    <CoinVolume :volume="coin.market?.volume.secondary" class="mt-2 sm:mt-0" />

    <!-- Chart + Buttons wrapper -->
    <div class="flex items-center justify-end space-x-4 mt-2 sm:mt-0 flex-1">
      <!-- Chart visible only on md+ screens -->
      <div class="hidden md:flex flex-1 max-w-[150px]">
        <CoinChart :prices="coin.market?.priceHistory || []" />
      </div>

      <!-- Buttons -->
      <div class="hidden sm:flex space-x-2">
        <DefaultButton variant="buy" />
        <DefaultButton variant="sell" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import CoinInfo from "./CoinInfo.vue";
import CoinPrice from "./CoinPrice.vue";
import CoinChange from "./CoinChange.vue";
import CoinVolume from "./CoinVolume.vue";
import CoinChart from "./CoinChart.vue";
import { DefaultButton } from "@/shared/ui/DefaultButton";

defineProps<{ coin: any }>();
</script>
