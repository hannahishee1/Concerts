"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { Concert } from "@/lib/types";
import {
  averageSpendByCity,
  formatProjection,
  overallAverageSpend,
  plannedWithProjections,
} from "@/lib/cost-analysis";
import { formatCurrency } from "@/lib/concert-metrics";
import EmptyState from "@/components/EmptyState";
import PageHeader from "@/components/PageHeader";
import AppCard from "@/components/ui/AppCard";
import { ui } from "@/lib/ui-classes";

export default function CostAnalysisView({ concerts }: { concerts: Concert[] }) {
  const cityStats = averageSpendByCity(concerts);
  const overallAvg = overallAverageSpend(concerts);
  const planned = plannedWithProjections(concerts);

  if (concerts.length === 0) {
    return (
      <div className={ui.pageSection}>
        <PageHeader
          title="Cost analysis"
          subtitle="Compare spending by city and estimate upcoming show budgets."
        />
        <EmptyState />
      </div>
    );
  }

  const chartData = cityStats.map((s) => ({
    name: s.label.length > 20 ? `${s.label.slice(0, 18)}…` : s.label,
    fullName: s.label,
    average: Math.round(s.averageSpend * 100) / 100,
    count: s.concertCount,
  }));

  return (
    <div className={`${ui.pageSection} animate-fade-in-up space-y-8`}>
      <PageHeader
        title="Cost analysis"
        subtitle="Compare spending by city and estimate upcoming show budgets."
      />
      <AppCard>
        <p className={ui.body}>
          Projections are based on what you have spent before at shows, not ticket prices from
          the internet. If you have been to a city before, we use your average there. Otherwise
          we use your overall average.
        </p>
      </AppCard>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="stat bg-base-100 rounded-2xl shadow-lg border border-base-300/80 p-4">
          <div className="stat-title text-xs">Your average per attended show</div>
          <div className="stat-value text-2xl text-primary">
            {overallAvg != null ? formatCurrency(overallAvg) : "—"}
          </div>
        </div>
        <div className="stat bg-base-100 rounded-2xl shadow-lg border border-base-300/80 p-4">
          <div className="stat-title text-xs">Cities with attended shows</div>
          <div className="stat-value text-2xl">{cityStats.length}</div>
        </div>
      </div>

      {cityStats.length > 0 && (
        <AppCard>
          <h3 className={`${ui.sectionTitle} mb-4`}>Average spend by city</h3>
          <div className="overflow-x-auto">
            <ResponsiveContainer width="100%" height={280} minWidth={300}>
              <BarChart data={chartData} margin={{ bottom: 60 }}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                <XAxis dataKey="name" angle={-35} textAnchor="end" height={70} tick={{ fontSize: 11 }} />
                <YAxis tickFormatter={(v) => `$${v}`} />
                <Tooltip
                  formatter={(v: number) => formatCurrency(v)}
                  labelFormatter={(_, payload) =>
                    String(payload?.[0]?.payload?.fullName ?? "")
                  }
                />
                <Bar
                  dataKey="average"
                  name="Average spend"
                  fill="oklch(var(--p))"
                  radius={[4, 4, 0, 0]}
                  animationDuration={800}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="overflow-x-auto mt-4">
            <table className="table table-sm">
              <thead>
                <tr>
                  <th>City</th>
                  <th>Shows</th>
                  <th>Average spent</th>
                </tr>
              </thead>
              <tbody>
                {cityStats.map((s) => (
                  <tr key={`${s.city}-${s.state}`}>
                    <td>{s.label}</td>
                    <td>{s.concertCount}</td>
                    <td>{formatCurrency(s.averageSpend)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </AppCard>
      )}

      {planned.length > 0 && (
        <AppCard>
          <h3 className={`${ui.sectionTitle} mb-2`}>Upcoming planned shows — budget estimates</h3>
          <p className={`${ui.caption} mb-4`}>
            Estimated cost if you go based on your history.
          </p>
          <div className="overflow-x-auto">
            <table className="table">
              <thead>
                <tr>
                  <th>Concert</th>
                  <th>City</th>
                  <th>Date</th>
                  <th>Projected cost</th>
                  <th>How we estimated</th>
                </tr>
              </thead>
              <tbody>
                {planned.map(({ concert, projected, label }) => (
                  <tr key={concert.id}>
                    <td className="font-medium">{concert.concert_name}</td>
                    <td>
                      {concert.city}, {concert.state}
                    </td>
                    <td>{concert.concert_date}</td>
                    <td>{formatProjection(projected)}</td>
                    <td className="text-xs max-w-xs">{label}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </AppCard>
      )}

      {cityStats.length === 0 && overallAvg == null && (
        <p className={ui.caption}>
          Log at least one attended concert with costs to see city averages. Planned shows
          alone use your overall average when available.
        </p>
      )}
    </div>
  );
}
