import { http } from "./http";
import type { CoinMeta, CoinMarket } from "@/entities/coin/model/coin.types";

export async function fetchCoinMeta(): Promise<CoinMeta[]> {
  const { data } = await http.get("/currency", {
    params: { username: "user26614" },
  });
  console.log(data);
  return data;
}

export async function fetchCoinMarket(): Promise<CoinMarket[]> {
  const { data } = await http.get("/market", {
    params: { username: "user26614" },
  });
  console.log(data);
  return data;
}
