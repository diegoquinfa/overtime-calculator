export function resolveCountryCode(country: string): string {
  return country === "custom" ? "CO" : country;
}
