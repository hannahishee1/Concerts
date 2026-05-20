"use client";

import { useEffect, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { CategorySpending } from "@/lib/concert-metrics";
import AppCard from "@/components/ui/AppCard";
import { ui } from "@/lib/ui-classes";

const CHART_COLORS = [
  "oklch(var(--p))",
  "oklch(var(--s))",
  "oklch(var(--a))",
  "oklch(var(--in))",
  "oklch(var(--su))",
  "oklch(var(--wa))",
  "oklch(var(--er))",
];

const CHART_HEIGHT = 240;
const BAR_ANIMATION = { duration: 800, easing: "ease-out" as const };

export type ConcertChartRow = {
  name: string;
  fullName: string;
  totalCost: number;
  funRating: number;
  funPer100: number;
};

type ChartsClientProps = {
  categoryData: CategorySpending[];
  concertChartData: ConcertChartRow[];
};

export default function ChartsClient({
  categoryData,
  concertChartData,
}: ChartsClientProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="grid gap-6 lg:grid-cols-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="rounded-2xl border border-base-300/80 bg-base-100 p-4 shadow-lg"
          >
            <div className="skeleton h-4 w-40 mb-4" />
            <div className="skeleton h-[240px] w-full rounded-lg" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <ChartCard title="Spending by cost category">
        <ResponsiveContainer width="100%" height={CHART_HEIGHT}>
          <PieChart>
            <Pie
              data={categoryData}
              dataKey="amount"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={80}
              animationDuration={BAR_ANIMATION.duration}
              animationEasing={BAR_ANIMATION.easing}
              label={renderPieLabel}
            >
              {categoryData.map((_, i) => (
                <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(v: number) => formatCurrency(v)} />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard title="Total cost by concert">
        <ChartScroll>
          <BarChart data={concertChartData} margin={{ bottom: 60 }}>
            <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
            <XAxis
              dataKey="name"
              angle={-35}
              textAnchor="end"
              height={70}
              tick={{ fontSize: 11 }}
            />
            <YAxis tickFormatter={(v) => `$${v}`} />
            <Tooltip
              formatter={(v: number) => formatCurrency(v)}
              labelFormatter={(_, payload) =>
                String(payload?.[0]?.payload?.fullName ?? "")
              }
            />
            <Bar
              dataKey="totalCost"
              fill="oklch(var(--p))"
              name="Total cost"
              radius={[4, 4, 0, 0]}
              animationDuration={BAR_ANIMATION.duration}
              animationEasing={BAR_ANIMATION.easing}
            />
          </BarChart>
        </ChartScroll>
      </ChartCard>

      <ChartCard title="Fun rating by concert">
        <ChartScroll>
          <BarChart data={concertChartData} margin={{ bottom: 60 }}>
            <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
            <XAxis
              dataKey="name"
              angle={-35}
              textAnchor="end"
              height={70}
              tick={{ fontSize: 11 }}
            />
            <YAxis domain={[0, 10]} />
            <Tooltip
              labelFormatter={(_, payload) =>
                String(payload?.[0]?.payload?.fullName ?? "")
              }
            />
            <Bar
              dataKey="funRating"
              fill="oklch(var(--s))"
              name="Fun rating"
              radius={[4, 4, 0, 0]}
              animationDuration={BAR_ANIMATION.duration}
              animationEasing={BAR_ANIMATION.easing}
            />
          </BarChart>
        </ChartScroll>
      </ChartCard>

      <ChartCard title="Fun Points per $100 by concert">
        <ChartScroll>
          <BarChart data={concertChartData} margin={{ bottom: 60 }}>
            <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
            <XAxis
              dataKey="name"
              angle={-35}
              textAnchor="end"
              height={70}
              tick={{ fontSize: 11 }}
            />
            <YAxis />
            <Tooltip
              formatter={(v: number) => v.toFixed(2)}
              labelFormatter={(_, payload) =>
                String(payload?.[0]?.payload?.fullName ?? "")
              }
            />
            <Bar
              dataKey="funPer100"
              fill="oklch(var(--a))"
              name="Fun Points per $100"
              radius={[4, 4, 0, 0]}
              animationDuration={BAR_ANIMATION.duration}
              animationEasing={BAR_ANIMATION.easing}
            />
          </BarChart>
        </ChartScroll>
      </ChartCard>
    </div>
  );
}

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
}

function renderPieLabel(props: {
  name?: string;
  percent?: number;
}): string {
  const name = props.name ?? "";
  const percent = props.percent ?? 0;
  return `${name} ${(percent * 100).toFixed(0)}%`;
}

function ChartCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <AppCard>
      <h3 className={`${ui.sectionTitle} mb-4`}>{title}</h3>
      {children}
    </AppCard>
  );
}

function ChartScroll({ children }: { children: React.ReactElement }) {
  return (
    <div className="overflow-x-auto -mx-1 px-1">
      <ResponsiveContainer width="100%" height={CHART_HEIGHT} minWidth={300}>
        {children}
      </ResponsiveContainer>
    </div>
  );
}
