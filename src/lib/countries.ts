// Minimal country list for v1. Each country maps to one of the five
// regions in the brief. Africa and the Middle East are an open decision;
// when Chris calls it, add entries here (and a new enum value in the DB).

export type RegionEnum =
  | "north_america"
  | "south_america"
  | "europe"
  | "asia"
  | "oceania";

export type Country = {
  code: string; // ISO 3166-1 alpha-2
  name: string;
  region: RegionEnum;
};

export const COUNTRIES: Country[] = [
  // Oceania
  { code: "AU", name: "Australia", region: "oceania" },
  { code: "NZ", name: "New Zealand", region: "oceania" },
  // N. America
  { code: "US", name: "United States", region: "north_america" },
  { code: "CA", name: "Canada", region: "north_america" },
  { code: "MX", name: "Mexico", region: "north_america" },
  // S. America
  { code: "BR", name: "Brazil", region: "south_america" },
  { code: "AR", name: "Argentina", region: "south_america" },
  { code: "CL", name: "Chile", region: "south_america" },
  { code: "CO", name: "Colombia", region: "south_america" },
  // Europe
  { code: "GB", name: "United Kingdom", region: "europe" },
  { code: "IE", name: "Ireland", region: "europe" },
  { code: "DE", name: "Germany", region: "europe" },
  { code: "FR", name: "France", region: "europe" },
  { code: "ES", name: "Spain", region: "europe" },
  { code: "IT", name: "Italy", region: "europe" },
  { code: "NL", name: "Netherlands", region: "europe" },
  { code: "SE", name: "Sweden", region: "europe" },
  { code: "NO", name: "Norway", region: "europe" },
  { code: "PL", name: "Poland", region: "europe" },
  // Asia
  { code: "JP", name: "Japan", region: "asia" },
  { code: "KR", name: "South Korea", region: "asia" },
  { code: "CN", name: "China", region: "asia" },
  { code: "IN", name: "India", region: "asia" },
  { code: "SG", name: "Singapore", region: "asia" },
  { code: "ID", name: "Indonesia", region: "asia" },
  { code: "PH", name: "Philippines", region: "asia" },
  { code: "TH", name: "Thailand", region: "asia" },
  { code: "VN", name: "Vietnam", region: "asia" },
];

export function countryByCode(code: string): Country | undefined {
  const upper = code.toUpperCase();
  return COUNTRIES.find((c) => c.code === upper);
}

const REGION_NAMES: Record<RegionEnum, string> = {
  north_america: "N. America",
  south_america: "S. America",
  europe: "Europe",
  asia: "Asia",
  oceania: "Oceania",
};

export function regionName(region: RegionEnum): string {
  return REGION_NAMES[region];
}
