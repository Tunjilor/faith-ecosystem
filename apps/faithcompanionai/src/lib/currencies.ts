// src/lib/currencies.ts
// Currencies offered on the Spanish tithe calculator, with the number format
// people use in each country and round monthly incomes for the examples table.
//
// The example amounts start near each country's 2026 minimum wage. They are
// illustrations, not wage data, so they stay round and need no yearly update.

export type Currency = {
  code: string;
  /** Name shown in the picker. */
  name: string;
  /** Intl locale for number formatting. */
  locale: string;
  /** Decimals shown; 0 where cents are not used day to day. */
  decimals: 0 | 2;
  /** Browser-language regions that preselect this currency ("es-MX" -> MX). */
  regions: readonly string[];
  /** Monthly incomes for the examples table. */
  examples: readonly number[];
};

export const USD: Currency = {
  code: "USD",
  name: "Dólar estadounidense",
  locale: "es-US",
  decimals: 2,
  regions: ["US", "PR", "EC", "SV", "PA"],
  examples: [500, 1_000, 2_000, 3_000],
};

export const CURRENCIES: readonly Currency[] = [
  USD,
  { code: "MXN", name: "Peso mexicano", locale: "es-MX", decimals: 2, regions: ["MX"], examples: [10_000, 15_000, 20_000, 30_000] },
  { code: "COP", name: "Peso colombiano", locale: "es-CO", decimals: 0, regions: ["CO"], examples: [2_000_000, 3_000_000, 5_000_000, 8_000_000] },
  { code: "ARS", name: "Peso argentino", locale: "es-AR", decimals: 0, regions: ["AR"], examples: [400_000, 800_000, 1_200_000, 2_000_000] },
  { code: "CLP", name: "Peso chileno", locale: "es-CL", decimals: 0, regions: ["CL"], examples: [550_000, 800_000, 1_200_000, 2_000_000] },
  { code: "DOP", name: "Peso dominicano", locale: "es-DO", decimals: 2, regions: ["DO"], examples: [20_000, 30_000, 45_000, 70_000] },
  { code: "UYU", name: "Peso uruguayo", locale: "es-UY", decimals: 0, regions: ["UY"], examples: [25_000, 40_000, 60_000, 90_000] },
  { code: "PEN", name: "Sol peruano", locale: "es-PE", decimals: 2, regions: ["PE"], examples: [1_200, 2_000, 3_000, 5_000] },
  { code: "GTQ", name: "Quetzal guatemalteco", locale: "es-GT", decimals: 2, regions: ["GT"], examples: [4_000, 6_000, 8_000, 12_000] },
  { code: "HNL", name: "Lempira hondureño", locale: "es-HN", decimals: 2, regions: ["HN"], examples: [15_000, 20_000, 25_000, 40_000] },
  { code: "NIO", name: "Córdoba nicaragüense", locale: "es-NI", decimals: 2, regions: ["NI"], examples: [10_000, 15_000, 20_000, 30_000] },
  { code: "CRC", name: "Colón costarricense", locale: "es-CR", decimals: 0, regions: ["CR"], examples: [400_000, 600_000, 900_000, 1_500_000] },
  { code: "BOB", name: "Boliviano", locale: "es-BO", decimals: 2, regions: ["BO"], examples: [3_500, 5_000, 7_000, 10_000] },
  { code: "PYG", name: "Guaraní paraguayo", locale: "es-PY", decimals: 0, regions: ["PY"], examples: [3_000_000, 4_500_000, 6_000_000, 10_000_000] },
  { code: "EUR", name: "Euro", locale: "es-ES", decimals: 2, regions: ["ES"], examples: [1_200, 1_800, 2_500, 3_500] },
];

export function findCurrency(code: string | null | undefined) {
  return CURRENCIES.find((c) => c.code === code);
}

/** Currency for the first browser language that names a listed region. */
export function currencyFromLanguages(languages: readonly string[]) {
  for (const language of languages) {
    if (!language.toLowerCase().startsWith("es")) continue;
    const region = language.split("-").pop()?.toUpperCase() ?? "";
    const match = CURRENCIES.find((c) => c.regions.includes(region) && language.includes("-"));
    if (match) return match;
  }
  return USD;
}

export function formatMoney(value: number, currency: Currency) {
  return value.toLocaleString(currency.locale, {
    style: "currency",
    currency: currency.code,
    currencyDisplay: "narrowSymbol",
    minimumFractionDigits: currency.decimals,
    maximumFractionDigits: currency.decimals,
  });
}

/**
 * Read an amount typed with either separator style: "2.000.000", "2,000,000",
 * "1,500.50" and "1.500,50" all work. A lone separator followed by exactly
 * three digits is read as thousands ("1.500" is 1500), which is what someone
 * typing an income means. Returns 0 for anything that is not a number.
 */
export function parseAmount(input: string) {
  const text = input.replace(/[\s\u00a0']/g, "");
  if (!/^\d[\d.,]*$|^[.,]\d+$/.test(text)) return 0;
  const separators = text.match(/[.,]/g) ?? [];
  const last = separators[separators.length - 1];
  if (!last) return Number(text);
  const at = text.lastIndexOf(last);
  const whole = text.slice(0, at);
  const tail = text.slice(at + 1);
  const mixed = separators.some((s) => s !== last);
  const repeated = separators.filter((s) => s === last).length > 1;
  const isThousands = repeated || (!mixed && tail.length === 3 && whole !== "" && !/^0/.test(whole));
  const digits = (s: string) => s.replace(/[.,]/g, "");
  return Number(isThousands ? digits(text) : `${digits(whole) || "0"}.${tail || "0"}`);
}
