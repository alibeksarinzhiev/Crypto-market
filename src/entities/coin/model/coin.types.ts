export interface CoinMeta {
  code: string;
  ticker: string;
  sort_order: number;
  type: string;
  decimals_places: number;
  icon: string;
}

export interface CoinMarket {
  pair:{
    primary:string;
    secondary:string;
  };
  price: {
    last: string;
    bestBid: string;
    bestOffer: string;
    change: {
      direction: "Up" | "Down";
      percent: string;
      amount: string;
    };
  };
  volume: {
    primary: string;
    secondary: string;
  };
  priceHistory: string[];
}

export interface Coin extends CoinMeta, CoinMarket {}
