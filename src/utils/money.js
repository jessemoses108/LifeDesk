// Money is stored as whole "minor units" (cents / kobo): $19.99 is saved as 1999.
// Decimals in JavaScript go wrong (0.1 + 0.2 = 0.30000000000000004), integers don't.

// To support another currency later, add one line here (and a rate in DEFAULT_RATES).
export const CURRENCIES = [
  { code: 'USD', label: 'US Dollar', locale: 'en-US' },
  { code: 'NGN', label: 'Nigerian Naira', locale: 'en-NG' },
]

export const BASE_CURRENCY = 'USD'

// How many units of each currency equal 1 unit of the base currency.
// PLACEHOLDER values: the user sets the real rates in the app ("Edit rates").
export const DEFAULT_RATES = { USD: 1, NGN: 1500 }

// 1999, 'USD' -> "$19.99"      150000, 'NGN' -> "₦1,500.00"
export function formatMoney(amountMinor, currencyCode) {
  const currency = CURRENCIES.find((c) => c.code === currencyCode)
  return new Intl.NumberFormat(currency.locale, {
    style: 'currency',
    currency: currencyCode,
  }).format(amountMinor / 100)
}

// 150000000, 'NGN' -> "₦1.5M"     1200000, 'USD' -> "$12K"
// For tight spaces like chart axes.
export function formatCompactMoney(amountMinor, currencyCode) {
  const currency = CURRENCIES.find((c) => c.code === currencyCode)
  return new Intl.NumberFormat(currency.locale, {
    style: 'currency',
    currency: currencyCode,
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(amountMinor / 100)
}

// What the user types ("19.99") -> what we store (1999).
// Math.round matters: 19.99 * 100 is 1998.9999999999998 in JavaScript.
export function toMinorUnits(value) {
  return Math.round(Number(value) * 100)
}

// What we stored (1999) -> what the edit form shows ("19.99").
export function fromMinorUnits(amountMinor) {
  return (amountMinor / 100).toFixed(2)
}

// Convert an amount in minor units from one currency to another.
export function convertMinor(amountMinor, fromCode, toCode, rates) {
  if (fromCode === toCode) return amountMinor // no rounding needed
  // Go "via the base": amount / rate(from) is the base value, times rate(to) is the target.
  // Math.round keeps the result a whole number of cents/kobo.
  return Math.round((amountMinor / rates[fromCode]) * rates[toCode])
}
