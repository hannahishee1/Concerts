import type { SupabaseClient } from "@supabase/supabase-js";

export async function geocodeAndUpdateConcert(
  supabase: SupabaseClient,
  concertId: string,
  city: string,
  state: string
): Promise<void> {
  try {
    const res = await fetch("/api/geocode", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ city, state }),
    });
    if (!res.ok) return;

    const { latitude, longitude } = (await res.json()) as {
      latitude: number;
      longitude: number;
    };

    await supabase
      .from("concerts")
      .update({ latitude, longitude })
      .eq("id", concertId);
  } catch {
    // Geocoding is best-effort; concert is already saved
  }
}
