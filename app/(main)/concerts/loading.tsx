import PageHeader from "@/components/PageHeader";
import SkeletonConcertCard from "@/components/ui/SkeletonConcertCard";
import { ui } from "@/lib/ui-classes";

export default function ConcertsLoading() {
  return (
    <div className={ui.pageSection}>
      <PageHeader title="My Concerts" subtitle="All the shows you have logged." />
      <div className="grid gap-6 md:grid-cols-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <SkeletonConcertCard key={i} />
        ))}
      </div>
    </div>
  );
}
