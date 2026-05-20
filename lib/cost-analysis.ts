import type { Concert } from "@/lib/types";
import { formatCurrency, totalCost } from "@/lib/concert-metrics";

export function cityKey(city: string, state: string): string {
  return `${city.trim().toLowerCase()}, ${state.trim().toUpperCase()}`;
}

export function displayCity(city: string, state: string): string {
  return `${city}, ${state}`;
}

export function attendedConcerts(concerts: Concert[]): Concert[] {
  return concerts.filter((c) => c.status === "attended");
}

export function plannedConcerts(concerts: Concert[]): Concert[] {
  return concerts.filter((c) => c.status === "planned");
}

export function overallAverageSpend(concerts: Concert[]): number | null {
  const attended = attendedConcerts(concerts);
  if (attended.length === 0) return null;
  const sum = attended.reduce((acc, c) => acc + totalCost(c), 0);
  return sum / attended.length;
}

export type CitySpendStats = {
  city: string;
  state: string;
  label: string;
  concertCount: number;
  averageSpend: number;
};

export function averageSpendByCity(concerts: Concert[]): CitySpendStats[] {
  const attended = attendedConcerts(concerts);
  const byCity = new Map<string, { city: string; state: string; costs: number[] }>();

  for (const c of attended) {
    const key = cityKey(c.city, c.state);
    const entry = byCity.get(key) ?? { city: c.city, state: c.state, costs: [] };
    entry.costs.push(totalCost(c));
    byCity.set(key, entry);
  }

  return Array.from(byCity.values())
    .map(({ city, state, costs }) => ({
      city,
      state,
      label: displayCity(city, state),
      concertCount: costs.length,
      averageSpend: costs.reduce((a, b) => a + b, 0) / costs.length,
    }))
    .sort((a, b) => b.averageSpend - a.averageSpend);
}

export function projectedCostForCity(
  concerts: Concert[],
  city: string,
  state: string
): { amount: number; source: "city_history" | "overall_average" } {
  const overall = overallAverageSpend(concerts);
  const cityStats = averageSpendByCity(concerts);
  const key = cityKey(city, state);
  const match = cityStats.find((s) => cityKey(s.city, s.state) === key);

  if (match) {
    return { amount: match.averageSpend, source: "city_history" };
  }

  return {
    amount: overall ?? 0,
    source: "overall_average",
  };
}

export type PlannedProjectionRow = {
  concert: Concert;
  projected: number;
  source: "city_history" | "overall_average";
  label: string;
};

export function plannedWithProjections(concerts: Concert[]): PlannedProjectionRow[] {
  const planned = plannedConcerts(concerts)
    .filter((c) => new Date(c.concert_date) >= new Date(new Date().toDateString()))
    .sort((a, b) => a.concert_date.localeCompare(b.concert_date));

  return planned.map((concert) => {
    const { amount, source } = projectedCostForCity(concerts, concert.city, concert.state);
    return {
      concert,
      projected: amount,
      source,
      label:
        source === "city_history"
          ? `Based on your past shows in ${displayCity(concert.city, concert.state)}`
          : "Estimate — no past shows in this city yet",
    };
  });
}

export function formatProjection(amount: number): string {
  return formatCurrency(amount);
}
