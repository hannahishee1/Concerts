import Link from "next/link";
import type { Concert } from "@/lib/types";
import ConcertCard from "@/components/ConcertCard";
import EmptyState from "@/components/EmptyState";
import PageHeader from "@/components/PageHeader";
import { ui } from "@/lib/ui-classes";

export default function ConcertList({ concerts }: { concerts: Concert[] }) {
  if (concerts.length === 0) {
    return (
      <div className={ui.pageSection}>
        <PageHeader
          title="My Concerts"
          subtitle="All the shows you have logged."
        />
        <EmptyState showDashboardLink />
      </div>
    );
  }

  return (
    <div className={ui.pageSection}>
      <PageHeader
        title="My Concerts"
        subtitle={`You have logged ${concerts.length} concert${concerts.length === 1 ? "" : "s"}.`}
        action={
          <Link href="/add" className="btn btn-primary btn-sm gap-2">
            Add another
          </Link>
        }
      />
      <div className="grid gap-6 md:grid-cols-2">
        {concerts.map((concert, index) => (
          <ConcertCard key={concert.id} concert={concert} index={index} />
        ))}
      </div>
    </div>
  );
}
