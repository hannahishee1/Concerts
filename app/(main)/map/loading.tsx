import PageHeader from "@/components/PageHeader";
import { ui } from "@/lib/ui-classes";

export default function MapLoading() {
  return (
    <div className={ui.pageSection}>
      <PageHeader title="Map" subtitle="Loading concert locations…" />
      <div className="skeleton h-[400px] md:h-[500px] w-full rounded-2xl" />
    </div>
  );
}
