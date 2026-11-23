import { headers } from "next/headers";

export function getPackageCurrency() {
  return headers().get("x-vercel-ip-country") === "PK" ? "PKR" : "USD";
}

export function formatPackagePrice(amount, currency) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    currencyDisplay: currency === "USD" ? "symbol" : "code",
    maximumFractionDigits: 0,
  }).format(amount);
}
