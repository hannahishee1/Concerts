import PageHeader from "@/components/PageHeader";
import SkeletonStat from "@/components/ui/SkeletonStat";
import { ui } from "@/lib/ui-classes";

export default function DashboardLoading() {
  return (
    <div className={ui.pageSection}>
      <PageHeader
        title="Dashboard"
        subtitle="Your concert spending and fun stats will show up here."
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <SkeletonStat key={i} />
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="rounded-2xl border border-base-300/80 bg-base-100 p-4 shadow-lg"
          >
            <div className="skeleton h-4 w-40 mb-4" />
            <div className="skeleton h-[220px] md:h-[280px] w-full rounded-lg" />
          </div>
        ))}
      </div>
    </div>
  );
}
