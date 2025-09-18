import { defineStore } from "pinia"
import type { CoinMeta, CoinMarket } from "@/entities/coin/model/coin.types"

interface CoinWithMarket extends CoinMeta {
  market?: CoinMarket
}

export const useCoinStore = defineStore("coin", {
  state: () => ({
    sortField: null as "price" | "change" | "volume" | null,
    sortOrder: "asc" as "asc" | "desc",
    search: "" as string,
  }),

  actions: {
    setSort(field: "price" | "change" | "volume") {
      if (this.sortField === field) {
        this.sortOrder = this.sortOrder === "asc" ? "desc" : "asc"
      } else {
        this.sortField = field
        this.sortOrder = "desc" // дефолт — от большего к меньшему
      }
    },

    setSearch(query: string) {
      this.search = query
    },

    sortAndFilterCoins(coins: CoinWithMarket[]) {
      let result = [...coins]

      // поиск
      if (this.search) {
        const q = this.search.toLowerCase()
        result = result.filter(
          (c) =>
            c.ticker.toLowerCase().includes(q) ||
            c.code.toLowerCase().includes(q)
        )
      }

      // сортировка
      if (this.sortField) {
        result.sort((a, b) => {
          let aVal = 0
          let bVal = 0

          switch (this.sortField) {
            case "price":
              aVal = Number(a.market?.price?.last)
              bVal = Number(b.market?.price?.last)
              break

            case "change": {
              const aPercent = Number(a.market?.price?.change?.percent) || 0
              const bPercent = Number(b.market?.price?.change?.percent) || 0
              const aDir = a.market?.price?.change?.direction
              const bDir = b.market?.price?.change?.direction
              aVal = aDir === "Down" ? -aPercent : aPercent
              bVal = bDir === "Down" ? -bPercent : bPercent
              break
            }

            case "volume":
              aVal = Number(a.market?.volume?.secondary)
              bVal = Number(b.market?.volume?.secondary)
              break
          }

          return this.sortOrder === "asc" ? aVal - bVal : bVal - aVal
        })
      }

      return result
    },
  },
})
