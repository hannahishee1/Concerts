"use client";

import { Calendar, Clock, DollarSign, MapPin, Sparkles, Star } from "lucide-react";
import type { Concert } from "@/lib/types";
import {
  costPerHour,
  formatCurrency,
  formatDate,
  funPointsPer100,
  getTopCostCategories,
  totalCost,
} from "@/lib/concert-metrics";
import AppCard from "@/components/ui/AppCard";
import { ui } from "@/lib/ui-classes";

export default function ConcertCard({
  concert,
  index = 0,
}: {
  concert: Concert;
  index?: number;
}) {
  const total = totalCost(concert);
  const perHour = costPerHour(concert);
  const funPer100 = funPointsPer100(concert);
  const categories = getTopCostCategories(concert);
  const isPlanned = concert.status === "planned";
  const funRating = concert.fun_rating;

  return (
    <div
      className="animate-fade-in-up"
      style={{ animationDelay: `${Math.min(index * 0.05, 0.3)}s` }}
    >
      <AppCard hover bodyClassName="!p-4 md:!p-6">
        <div className="flex flex-col gap-1">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-xl font-bold leading-tight">{concert.concert_name}</h3>
            <span
              className={`badge badge-sm shrink-0 ${
                isPlanned ? "badge-warning" : "badge-primary"
              }`}
            >
              {isPlanned ? "Planned" : "Attended"}
            </span>
          </div>
          <p className="text-base-content/80 font-medium">{concert.artist}</p>
          <p className={`${ui.caption} flex items-center gap-1 flex-wrap`}>
            <MapPin className="size-3.5 shrink-0" aria-hidden />
            {concert.venue} · {concert.city}, {concert.state}
            <span className="opacity-50">·</span>
            <Calendar className="size-3.5 shrink-0" aria-hidden />
            {formatDate(concert.concert_date)}
          </p>
        </div>

        {!isPlanned && funRating != null && (
          <div className="flex items-center gap-2 mt-3">
            <span className="badge badge-primary badge-lg">{funRating}/10 fun</span>
            <div className="rating rating-sm rating-half pointer-events-none" aria-hidden>
              {Array.from({ length: 10 }).map((_, i) => (
                <div
                  key={i}
                  className={`mask mask-star-2 ${i < funRating ? "bg-primary" : "bg-base-300"}`}
                />
              ))}
            </div>
          </div>
        )}

        <div className={`grid gap-3 mt-4 ${isPlanned ? "grid-cols-1" : "grid-cols-2"}`}>
          <MetricBox
            icon={DollarSign}
            label={isPlanned ? "Costs entered" : "Total cost"}
            value={
              total > 0 ? formatCurrency(total) : isPlanned ? "Not set yet" : formatCurrency(0)
            }
          />
          {!isPlanned && funRating != null && (
            <>
              <MetricBox
                icon={Sparkles}
                label="Fun per $100"
                value={funPer100 !== null ? funPer100.toFixed(2) : "—"}
              />
              <MetricBox
                icon={Clock}
                label="Cost per hour"
                value={perHour !== null ? formatCurrency(perHour) : "—"}
              />
              <MetricBox icon={Star} label="Fun rating" value={`${funRating}/10`} />
            </>
          )}
        </div>

        {categories.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-4 pt-3 border-t border-base-300/60">
            {categories.map((c) => (
              <span key={c.label} className="badge badge-outline badge-sm">
                {c.label}: {formatCurrency(c.amount)}
              </span>
            ))}
          </div>
        )}

        {concert.notes && (
          <p className={`${ui.caption} mt-3 pt-3 border-t border-base-300/60 italic`}>
            {concert.notes}
          </p>
        )}
      </AppCard>
    </div>
  );
}

function MetricBox({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof DollarSign;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl bg-base-200/60 p-3">
      <div className="flex items-center gap-1.5 text-base-content/60 text-xs mb-1">
        <Icon className="size-3.5" aria-hidden />
        {label}
      </div>
      <div className="font-semibold text-sm">{value}</div>
    </div>
  );
}
