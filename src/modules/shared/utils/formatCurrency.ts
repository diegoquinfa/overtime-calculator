const CURRENCY_TO_LOCALE: Record<string, string> = {
  // America
  COP: "es-CO",
  MXN: "es-MX",
  ARS: "es-AR",
  CLP: "es-CL",
  PEN: "es-PE",
  BRL: "pt-BR",
  UYU: "es-UY",
  PYG: "es-PY",
  GTQ: "es-GT",
  CRC: "es-CR",
  HNL: "es-HN",
  NIO: "es-NI",
  PAB: "es-PA",
  CUP: "es-CU",
  USD: "en-US",
  // Europa
  EUR: "de-DE",
  GBP: "en-GB",
  CHF: "de-CH",
  // Asia
  JPY: "ja-JP",
  CNY: "zh-CN",
  INR: "en-IN",
  SGD: "en-SG",
  THB: "th-TH",
  IDR: "id-ID",
  MYR: "ms-MY",
  HKD: "en-HK",
  SAR: "ar-SA",
};

export function formatCurrency(amount: number, currency: string): string {
  const locale = CURRENCY_TO_LOCALE[currency] ?? "en-US";
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}
