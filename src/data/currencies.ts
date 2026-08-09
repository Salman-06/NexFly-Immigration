import { CurrencyConfig, CurrencyCode } from "../types";

export const CURRENCIES: Record<CurrencyCode, CurrencyConfig> = {
  USD: {
    code: "USD",
    symbol: "$",
    name: "US Dollar",
    rateToUSD: 1,
    flag: "🇺🇸"
  },
  INR: {
    code: "INR",
    symbol: "₹",
    name: "Indian Rupee",
    rateToUSD: 83.5,
    flag: "🇮🇳"
  },
  EUR: {
    code: "EUR",
    symbol: "€",
    name: "Euro",
    rateToUSD: 0.92,
    flag: "🇪🇺"
  },
  SAR: {
    code: "SAR",
    symbol: "SR ",
    name: "Saudi Riyal",
    rateToUSD: 3.75,
    flag: "🇸🇦"
  },
  AED: {
    code: "AED",
    symbol: "AED ",
    name: "UAE Dirham",
    rateToUSD: 3.67,
    flag: "🇦🇪"
  },
  GBP: {
    code: "GBP",
    symbol: "£",
    name: "British Pound",
    rateToUSD: 0.79,
    flag: "🇬🇧"
  },
  RUB: {
    code: "RUB",
    symbol: "₽",
    name: "Russian Ruble",
    rateToUSD: 91.2,
    flag: "🇷🇺"
  },
  PLN: {
    code: "PLN",
    symbol: "zł ",
    name: "Polish Zloty",
    rateToUSD: 4.02,
    flag: "🇵🇱"
  }
};

export function formatCurrency(amountInUSD: number, currencyCode: CurrencyCode): string {
  const config = CURRENCIES[currencyCode] || CURRENCIES.USD;
  const converted = amountInUSD * config.rateToUSD;

  if (currencyCode === "INR" || currencyCode === "RUB") {
    return `${config.symbol}${Math.round(converted).toLocaleString()}`;
  }

  return `${config.symbol}${converted.toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  })}`;
}
