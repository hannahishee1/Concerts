"use client";

import { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import type { Concert } from "@/lib/types";
import { formatDate } from "@/lib/concert-metrics";
import { cityKey, displayCity } from "@/lib/cost-analysis";
import PageHeader from "@/components/PageHeader";
import { ui } from "@/lib/ui-classes";

type Filter = "all" | "attended" | "planned";

export type CityMarker = {
  key: string;
  city: string;
  state: string;
  label: string;
  lat: number;
  lng: number;
  concerts: Concert[];
};

function groupByCity(concerts: Concert[]): CityMarker[] {
  const map = new Map<string, CityMarker>();

  for (const c of concerts) {
    if (c.latitude == null || c.longitude == null) continue;
    const key = cityKey(c.city, c.state);
    const existing = map.get(key);
    if (existing) {
      existing.concerts.push(c);
    } else {
      map.set(key, {
        key,
        city: c.city,
        state: c.state,
        label: displayCity(c.city, c.state),
        lat: Number(c.latitude),
        lng: Number(c.longitude),
        concerts: [c],
      });
    }
  }

  return Array.from(map.values());
}

const MapInner = dynamic(() => import("@/components/ConcertMapInner"), {
  ssr: false,
  loading: () => (
    <div className="skeleton w-full h-[400px] md:h-[500px] rounded-2xl" />
  ),
});

export default function ConcertMap({ concerts }: { concerts: Concert[] }) {
  const [filter, setFilter] = useState<Filter>("all");

  const filtered = useMemo(() => {
    if (filter === "all") return concerts;
    return concerts.filter((c) => c.status === filter);
  }, [concerts, filter]);

  const markers = useMemo(() => groupByCity(filtered), [filtered]);
  const missingCoords = filtered.filter(
    (c) => c.latitude == null || c.longitude == null
  ).length;

  return (
    <div className={`${ui.pageSection} animate-fade-in-up`}>
      <PageHeader
        title="Map"
        subtitle="One pin per city — tap to see how many shows you have there."
      />
      <div className="flex flex-wrap gap-2 mb-4">
        {(
          [
            { id: "all" as const, label: "All" },
            { id: "attended" as const, label: "Attended" },
            { id: "planned" as const, label: "Planned" },
          ] as const
        ).map(({ id, label }) => (
          <button
            key={id}
            type="button"
            className={`btn btn-sm ${filter === id ? "btn-primary" : "btn-outline"}`}
            onClick={() => setFilter(id)}
          >
            {label}
          </button>
        ))}
      </div>

      {markers.length === 0 ? (
        <div className="card bg-base-100 border border-base-300/80 rounded-2xl p-8 text-center">
          <p className={ui.body}>
            {filtered.length === 0
              ? "No concerts match this filter."
              : "Add a concert with a city and state to see it on the map. We look up each city automatically when you save."}
          </p>
          {missingCoords > 0 && (
            <p className={`${ui.caption} mt-2`}>
              {missingCoords} concert{missingCoords === 1 ? "" : "s"} could not be placed on
              the map yet.
            </p>
          )}
        </div>
      ) : (
        <>
          <MapInner markers={markers} />
          {missingCoords > 0 && (
            <p className={`${ui.caption} mt-2`}>
              {missingCoords} concert{missingCoords === 1 ? "" : "s"} without map coordinates
              (city lookup may have failed).
            </p>
          )}
          <p className={`${ui.caption} mt-4`}>
            ©{" "}
            <a
              href="https://www.openstreetmap.org/copyright"
              target="_blank"
              rel="noopener noreferrer"
              className="link"
            >
              OpenStreetMap
            </a>{" "}
            contributors
          </p>
        </>
      )}
    </div>
  );
}

export function formatConcertPopup(c: Concert): string {
  return `${c.concert_name} — ${formatDate(c.concert_date)} (${c.status})`;
}
