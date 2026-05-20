import type { Concert } from "./types";

export const COST_FIELDS = [
  { key: "ticket_cost" as const, label: "Tickets", group: "tickets" },
  { key: "ticket_fees" as const, label: "Ticket fees", group: "tickets" },
  { key: "parking_cost" as const, label: "Parking", group: "parking" },
  { key: "food_drink_cost" as const, label: "Food & drink", group: "food" },
  { key: "merchandise_cost" as const, label: "Merchandise", group: "merch" },
  { key: "lodging_cost" as const, label: "Hotel / lodging", group: "lodging" },
  { key: "travel_cost" as const, label: "Travel / gas", group: "travel" },
  { key: "other_cost" as const, label: "Other", group: "other" },
];

export function getCostValue(concert: Concert, key: (typeof COST_FIELDS)[number]["key"]): number {
  return Number(concert[key]) || 0;
}

export function totalCost(concert: Concert): number {
  return COST_FIELDS.reduce((sum, { key }) => sum + getCostValue(concert, key), 0);
}

export function costPerHour(concert: Concert): number | null {
  const hours = Number(concert.hours_at_event);
  if (!hours || hours <= 0) return null;
  return totalCost(concert) / hours;
}

export function funPointsPer100(concert: Concert): number | null {
  const total = totalCost(concert);
  if (!total || total <= 0 || concert.fun_rating == null) return null;
  return (concert.fun_rating / total) * 100;
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
}

export function formatDate(dateStr: string): string {
  const [year, month, day] = dateStr.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function getTopCostCategories(concert: Concert, limit = 4): { label: string; amount: number }[] {
  return COST_FIELDS.map(({ key, label }) => ({
    label,
    amount: getCostValue(concert, key),
  }))
    .filter((c) => c.amount > 0)
    .sort((a, b) => b.amount - a.amount)
    .slice(0, limit);
}

export type CategorySpending = {
  name: string;
  amount: number;
};

export function aggregateCategorySpending(concerts: Concert[]): CategorySpending[] {
  const categories: Record<string, number> = {
    Tickets: 0,
    Parking: 0,
    "Food & drink": 0,
    Merchandise: 0,
    "Hotel / lodging": 0,
    "Travel / gas": 0,
    Other: 0,
  };

  for (const concert of concerts.filter((c) => c.status === "attended")) {
    categories.Tickets += getCostValue(concert, "ticket_cost") + getCostValue(concert, "ticket_fees");
    categories.Parking += getCostValue(concert, "parking_cost");
    categories["Food & drink"] += getCostValue(concert, "food_drink_cost");
    categories.Merchandise += getCostValue(concert, "merchandise_cost");
    categories["Hotel / lodging"] += getCostValue(concert, "lodging_cost");
    categories["Travel / gas"] += getCostValue(concert, "travel_cost");
    categories.Other += getCostValue(concert, "other_cost");
  }

  return Object.entries(categories)
    .map(([name, amount]) => ({ name, amount }))
    .filter((c) => c.amount > 0);
}

export function dashboardStats(concerts: Concert[]) {
  const attended = concerts.filter((c) => c.status === "attended");
  if (attended.length === 0) {
    return null;
  }

  const totals = attended.map(totalCost);
  const totalSpent = totals.reduce((a, b) => a + b, 0);
  const funRatings = attended
    .map((c) => c.fun_rating)
    .filter((r): r is number => r != null);
  const costPerHours = attended
    .map(costPerHour)
    .filter((v): v is number => v !== null);
  const funPer100 = attended
    .map(funPointsPer100)
    .filter((v): v is number => v !== null);

  const bestValue = [...attended].sort((a, b) => {
    const fa = funPointsPer100(a) ?? -1;
    const fb = funPointsPer100(b) ?? -1;
    return fb - fa;
  })[0];

  const mostExpensive = [...attended].sort(
    (a, b) => totalCost(b) - totalCost(a)
  )[0];

  const highestFun = [...attended]
    .filter((c) => c.fun_rating != null)
    .sort((a, b) => (b.fun_rating ?? 0) - (a.fun_rating ?? 0))[0];

  return {
    totalConcerts: attended.length,
    totalSpent,
    avgCostPerConcert: totalSpent / attended.length,
    avgFun:
      funRatings.length > 0
        ? funRatings.reduce((a, b) => a + b, 0) / funRatings.length
        : 0,
    avgCostPerHour:
      costPerHours.length > 0
        ? costPerHours.reduce((a, b) => a + b, 0) / costPerHours.length
        : null,
    bestValue,
    mostExpensive,
    highestFun,
    funPer100Avg:
      funPer100.length > 0
        ? funPer100.reduce((a, b) => a + b, 0) / funPer100.length
        : null,
  };
}
