"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { DayPicker } from "react-day-picker";
import type { Concert } from "@/lib/types";
import { formatDate } from "@/lib/concert-metrics";
import PageHeader from "@/components/PageHeader";
import { ui } from "@/lib/ui-classes";
import "react-day-picker/style.css";

function toDateKey(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export default function CalendarView({ concerts }: { concerts: Concert[] }) {
  const [selected, setSelected] = useState<Date | undefined>(new Date());

  const byDate = useMemo(() => {
    const map = new Map<string, Concert[]>();
    for (const c of concerts) {
      const list = map.get(c.concert_date) ?? [];
      list.push(c);
      map.set(c.concert_date, list);
    }
    return map;
  }, [concerts]);

  const attendedDates = useMemo(
    () =>
      concerts
        .filter((c) => c.status === "attended")
        .map((c) => new Date(c.concert_date + "T12:00:00")),
    [concerts]
  );

  const plannedDates = useMemo(
    () =>
      concerts
        .filter((c) => c.status === "planned")
        .map((c) => new Date(c.concert_date + "T12:00:00")),
    [concerts]
  );

  const selectedKey = selected ? toDateKey(selected) : null;
  const dayConcerts = selectedKey ? (byDate.get(selectedKey) ?? []) : [];

  return (
    <div className={`${ui.pageSection} animate-fade-in-up`}>
      <PageHeader
        title="Calendar"
        subtitle="Attended and planned concerts on your schedule."
      />
      <div className="flex flex-wrap gap-4 text-sm mb-4">
        <span className="flex items-center gap-2">
          <span className="size-3 rounded-full bg-primary" />
          Attended
        </span>
        <span className="flex items-center gap-2">
          <span className="size-3 rounded-full border-2 border-warning bg-warning/30" />
          Planned
        </span>
      </div>

      <div className="grid gap-8 lg:grid-cols-[auto_1fr]">
        <div className="card bg-base-100 shadow-lg border border-base-300/80 rounded-2xl p-4 mx-auto lg:mx-0">
          <DayPicker
            mode="single"
            selected={selected}
            onSelect={setSelected}
            modifiers={{
              attended: attendedDates,
              planned: plannedDates,
            }}
            modifiersClassNames={{
              attended: "rdp-day_attended",
              planned: "rdp-day_planned",
            }}
          />
        </div>

        <div className="card bg-base-100 shadow-lg border border-base-300/80 rounded-2xl p-4 md:p-6">
          <h3 className={ui.sectionTitle}>
            {selected
              ? selected.toLocaleDateString("en-US", {
                  weekday: "long",
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })
              : "Pick a day"}
          </h3>

          {dayConcerts.length === 0 ? (
            <p className={`${ui.caption} mt-3`}>
              No concerts on this day.{" "}
              {selectedKey && (
                <Link href={`/add?date=${selectedKey}`} className="link link-primary">
                  Add a concert
                </Link>
              )}
            </p>
          ) : (
            <ul className="space-y-3 mt-4">
              {dayConcerts.map((c) => (
                <li
                  key={c.id}
                  className="p-3 rounded-xl bg-base-200/60 border border-base-300/50"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-semibold">{c.concert_name}</p>
                      <p className="text-sm text-base-content/70">{c.artist}</p>
                      <p className="text-xs text-base-content/60 mt-1">
                        {c.venue} · {c.city}, {c.state}
                      </p>
                    </div>
                    <span
                      className={`badge badge-sm shrink-0 ${
                        c.status === "planned" ? "badge-warning" : "badge-primary"
                      }`}
                    >
                      {c.status === "planned" ? "Planned" : "Attended"}
                    </span>
                  </div>
                  <p className="text-xs text-base-content/50 mt-2">
                    {formatDate(c.concert_date)}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
