"use client";

import { Clock, DollarSign, Music, Sparkles, TrendingUp } from "lucide-react";
import type { Concert } from "@/lib/types";
import {
  aggregateCategorySpending,
  dashboardStats,
  formatCurrency,
  funPointsPer100,
  totalCost,
} from "@/lib/concert-metrics";
import EmptyState from "@/components/EmptyState";
import PageHeader from "@/components/PageHeader";
import ChartsClient from "@/components/ChartsClient";
import { ui } from "@/lib/ui-classes";

export default function DashboardView({ concerts }: { concerts: Concert[] }) {
  const stats = dashboardStats(concerts);

  if (concerts.length === 0) {
    return (
      <div className={ui.pageSection}>
        <PageHeader
          title="Dashboard"
          subtitle="Your concert spending and fun stats will show up here."
        />
        <EmptyState />
      </div>
    );
  }

  if (!stats) {
    return (
      <div className={ui.pageSection}>
        <PageHeader
          title="Dashboard"
          subtitle="Stats are based on attended shows. Log a past concert to see spending and fun metrics."
        />
        <div className="alert alert-info">
          <span>
            You have planned concerts but no attended shows yet. After you attend a show and
            log costs, your dashboard will fill in.
          </span>
        </div>
      </div>
    );
  }

  const attended = concerts.filter((c) => c.status === "attended");
  const categoryData = aggregateCategorySpending(attended);
  const concertChartData = attended.map((c) => {
    const name =
      c.concert_name.length > 18 ? `${c.concert_name.slice(0, 16)}…` : c.concert_name;
    return {
      name,
      fullName: c.concert_name,
      totalCost: totalCost(c),
      funRating: c.fun_rating ?? 0,
      funPer100: funPointsPer100(c) ?? 0,
    };
  });

  return (
    <div className={`${ui.pageSection} animate-fade-in-up`}>
      <PageHeader
        title="Dashboard"
        subtitle="See how much you have spent and which concerts were the best value."
      />

      <section>
        <h3 className={`${ui.caption} font-semibold uppercase tracking-wide mb-3`}>
          Overview
        </h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard icon={Music} title="Total concerts" value={String(stats.totalConcerts)} />
          <StatCard icon={DollarSign} title="Total spent" value={formatCurrency(stats.totalSpent)} />
          <StatCard
            icon={TrendingUp}
            title="Avg cost per concert"
            value={formatCurrency(stats.avgCostPerConcert)}
          />
          <StatCard icon={Sparkles} title="Avg fun rating" value={stats.avgFun.toFixed(1)} />
        </div>
      </section>

      <section>
        <h3 className={`${ui.caption} font-semibold uppercase tracking-wide mb-3`}>
          Highlights
        </h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            icon={Clock}
            title="Avg cost per hour"
            value={
              stats.avgCostPerHour !== null ? formatCurrency(stats.avgCostPerHour) : "—"
            }
          />
          <StatCard
            icon={Sparkles}
            title="Best value concert"
            value={stats.bestValue.concert_name}
            highlight
            desc={
              funPointsPer100(stats.bestValue) !== null
                ? `${funPointsPer100(stats.bestValue)!.toFixed(2)} Fun Points per $100`
                : undefined
            }
          />
          <StatCard
            icon={DollarSign}
            title="Most expensive"
            value={stats.mostExpensive.concert_name}
            highlight
            desc={formatCurrency(totalCost(stats.mostExpensive))}
          />
          {stats.highestFun && (
            <StatCard
              icon={Music}
              title="Highest fun rating"
              value={stats.highestFun.concert_name}
              highlight
              desc={`${stats.highestFun.fun_rating}/10`}
            />
          )}
        </div>
      </section>

      <ChartsClient categoryData={categoryData} concertChartData={concertChartData} />
    </div>
  );
}

function StatCard({
  icon: Icon,
  title,
  value,
  desc,
  highlight = false,
}: {
  icon: typeof Music;
  title: string;
  value: string;
  desc?: string;
  highlight?: boolean;
}) {
  return (
    <div className="stat bg-base-100 rounded-2xl shadow-lg border border-base-300/80 min-h-[6rem]">
      <div className="stat-figure text-primary opacity-80">
        <Icon className="size-6" aria-hidden />
      </div>
      <div className="stat-title text-xs">{title}</div>
      <div
        className={`stat-value ${highlight ? "text-base line-clamp-2" : "text-lg md:text-xl"} leading-snug`}
        title={highlight ? value : undefined}
      >
        {value}
      </div>
      {desc && <div className="stat-desc text-xs">{desc}</div>}
    </div>
  );
}
