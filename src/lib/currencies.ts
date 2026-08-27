export type Currency = "USD" | "GBP" | "AED" | "SAR";

export interface CurrencyConfig {
  code: Currency;
  symbol: string;
  name: string;
  rate: number; // relative to USD
}

export const currencies: Record<Currency, CurrencyConfig> = {
  USD: { code: "USD", symbol: "$", name: "US Dollar", rate: 1 },
  GBP: { code: "GBP", symbol: "£", name: "British Pound", rate: 0.79 },
  AED: { code: "AED", symbol: "د.إ", name: "UAE Dirham", rate: 3.67 },
  SAR: { code: "SAR", symbol: "﷼", name: "Saudi Riyal", rate: 3.75 },
};

export function convertPrice(priceUSD: number, currency: Currency): number {
  return Math.round(priceUSD * currencies[currency].rate * 100) / 100;
}

export function formatPrice(amount: number, currency: Currency): string {
  const config = currencies[currency];
  if (currency === "AED" || currency === "SAR") {
    return `${config.symbol} ${amount.toFixed(2)}`;
  }
  return `${config.symbol}${amount.toFixed(2)}`;
}
