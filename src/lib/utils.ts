export function cn(...classes: (string | undefined | false | null)[]): string {
  return classes.filter(Boolean).join(" ");
}

export function getAlternateUrl(
  locale: "fr" | "en",
  hash?: string
): string {
  const base = locale === "fr" ? "/" : "/en";
  return hash ? `${base}${hash}` : base;
}
