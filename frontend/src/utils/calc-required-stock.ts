import {
  toArray,
  type Category,
  type StockDataRecordType,
} from "@team5/params";

// Household composition (clearer naming; groups omitted as it's always 1)
export type FamilyCounts = {
  adults: number;
  minors: number;
  toddlers: number;
  seniors: number;
  dogs: number;
  cats: number;
};

export type CategoryRequirement = {
  category: Category;
  jpCategory: string;
  unit: string;
  need: number;
};

/**
 * Calculate required stock amounts per category for a given family composition.
 * Source coefficients are defined in @team5/params.
 */
export function calculateRequiredStock(
  family: FamilyCounts
): CategoryRequirement[] {
  const rows: readonly StockDataRecordType[] = toArray();
  return rows
    .map((rec) => ({
      category: rec.category,
      jpCategory: rec.jpCategory,
      unit: rec.unit,
      need:
        rec.perAdult * family.adults +
        rec.perMinor * family.minors +
        rec.perToddler * family.toddlers +
        rec.perSenior * family.seniors +
        rec.perDog * family.dogs +
        rec.perCat * family.cats +
        // groups is always 1
        rec.perGroup * 1,
    }))
    .filter((r) => r.need > 0);
}

export function formatPaddedRatio(
  current: number,
  need: number,
  unit: string,
  curDigits?: number,
  needDigits?: number
): string {
  const nd = needDigits ?? Math.max(String(need).length, 1);
  const cd = curDigits ?? Math.max(String(current).length, 1);
  const pad = (n: number, d: number) => String(n).padStart(d, "0");
  return `${pad(current, cd)}/${pad(need, nd)}${unit}`;
}

export type StockLevel = "good" | "warn" | "bad";
export function getStockLevel(current: number, need: number): StockLevel {
  if (need <= 0) return "good";
  if (current >= need) return "good";
  if (current < need * 0.5) return "bad";
  return "warn";
}
