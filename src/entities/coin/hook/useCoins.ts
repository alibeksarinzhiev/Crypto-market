import { useQuery } from "@tanstack/vue-query";
import { computed } from "vue";
import { fetchCoinMeta, fetchCoinMarket } from "@/shared/api/coin.api";
import type { CoinMarket, CoinMeta } from "../model/coin.types";

/**
 * Custom composable to fetch and combine coin data:
 * - meta: static coin information
 * - market: dynamic market data (with polling)
 * Returns a computed array of coins with both meta and market fields,
 * along with loading and error states.
 */
export function useCoins() {
  // Fetch static coin metadata once (never stale)
  const metaQuery = useQuery<CoinMeta[]>({
    queryKey: ["coinMeta"],
    queryFn: fetchCoinMeta,
    staleTime: Infinity,
  });

  // Fetch dynamic market data with polling every 5 seconds
  const marketQuery = useQuery<CoinMarket[]>({
    queryKey: ["coinMarket"],
    queryFn: fetchCoinMarket,
    refetchInterval: 5000, // 🔄 polling every 5 sec
  });

  // Combine meta and market data into a single array
  const coins = computed(() => {
    if (!metaQuery.data.value || !marketQuery.data.value) return [];

    return metaQuery.data.value
      .map((m) => ({
        ...m,
        market: marketQuery.data.value?.find(
          (mk) => mk.pair.primary.toLowerCase() === m.code.toLowerCase()
        ),
      }))
      .filter((c) => c.market); // remove coins without market data
  });

  return {
    coins, // combined array of coins with meta + market
    isLoading: computed(
      () => metaQuery.isLoading.value || marketQuery.isLoading.value
    ),
    isError: computed(
      () => metaQuery.isError.value || marketQuery.isError.value
    ),
  };
}
