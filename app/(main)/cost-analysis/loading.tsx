import PageHeader from "@/components/PageHeader";
import { ui } from "@/lib/ui-classes";

export default function CostAnalysisLoading() {
  return (
    <div className={ui.pageSection}>
      <PageHeader title="Cost analysis" subtitle="Crunching your numbers…" />
      <div className="skeleton h-24 w-full rounded-2xl mb-6" />
      <div className="grid gap-4 sm:grid-cols-2 mb-8">
        <div className="skeleton h-24 rounded-2xl" />
        <div className="skeleton h-24 rounded-2xl" />
      </div>
      <div className="skeleton h-72 w-full rounded-2xl" />
    </div>
  );
}
