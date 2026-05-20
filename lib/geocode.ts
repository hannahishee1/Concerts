export type GeocodeResult = {
  latitude: number;
  longitude: number;
};

/** Geocode city + state via Nominatim (server-side only). */
export async function geocodeCityState(
  city: string,
  state: string
): Promise<GeocodeResult | null> {
  const query = encodeURIComponent(`${city.trim()}, ${state.trim()}, USA`);
  const url = `https://nominatim.openstreetmap.org/search?q=${query}&format=json&limit=1`;

  const res = await fetch(url, {
    headers: {
      "User-Agent": "ConcertCostTracker/1.0 (local student app)",
    },
    next: { revalidate: 86400 },
  });

  if (!res.ok) return null;

  const data = (await res.json()) as { lat: string; lon: string }[];
  if (!data?.length) return null;

  const lat = parseFloat(data[0].lat);
  const lon = parseFloat(data[0].lon);
  if (Number.isNaN(lat) || Number.isNaN(lon)) return null;

  return { latitude: lat, longitude: lon };
}
