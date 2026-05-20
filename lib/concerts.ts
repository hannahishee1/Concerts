import { createClient } from "@/lib/supabase/server";
import type { Concert } from "@/lib/types";

export async function getConcerts(): Promise<Concert[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("concerts")
    .select("*")
    .order("concert_date", { ascending: false });

  if (error) {
    console.error("Failed to fetch concerts:", error.message);
    return [];
  }

  return (data ?? []) as Concert[];
}

export async function getUserEmail(): Promise<string | null> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.getUser();
    if (error) {
      console.error("Failed to get user:", error.message);
      return null;
    }
    return data.user?.email ?? null;
  } catch (err) {
    console.error("Auth request failed:", err);
    return null;
  }
}
