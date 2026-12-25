const currencyFormatter = new Intl.NumberFormat("ru-RU", {
  style: "currency",
  currency: "RUB",
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

export function formatMoney(
  kopecks: number | null,
): string {
  if (kopecks === null) {
    return "—";
  }

  return currencyFormatter.format(kopecks / 100);
}