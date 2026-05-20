import { NextResponse } from "next/server";
import { geocodeCityState } from "@/lib/geocode";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const city = typeof body.city === "string" ? body.city : "";
    const state = typeof body.state === "string" ? body.state : "";

    if (!city.trim() || !state.trim()) {
      return NextResponse.json({ error: "City and state are required." }, { status: 400 });
    }

    const result = await geocodeCityState(city, state);
    if (!result) {
      return NextResponse.json({ error: "Location not found." }, { status: 404 });
    }

    return NextResponse.json(result);
  } catch {
    return NextResponse.json({ error: "Geocoding failed." }, { status: 500 });
  }
}
