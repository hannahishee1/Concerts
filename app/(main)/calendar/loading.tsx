import PageHeader from "@/components/PageHeader";
import { ui } from "@/lib/ui-classes";

export default function CalendarLoading() {
  return (
    <div className={ui.pageSection}>
      <PageHeader title="Calendar" subtitle="Loading your schedule…" />
      <div className="grid gap-8 lg:grid-cols-[auto_1fr]">
        <div className="skeleton h-[340px] w-full max-w-sm rounded-2xl" />
        <div className="skeleton h-64 w-full rounded-2xl" />
      </div>
    </div>
  );
}
