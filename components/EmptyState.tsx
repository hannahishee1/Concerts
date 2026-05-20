import Link from "next/link";
import { Ticket } from "lucide-react";
import AppCard from "@/components/ui/AppCard";
import { ui } from "@/lib/ui-classes";

type EmptyStateProps = {
  message?: string;
  showDashboardLink?: boolean;
};

export default function EmptyState({
  message = "No concerts logged yet. Add your first concert to start seeing your dashboard.",
  showDashboardLink = false,
}: EmptyStateProps) {
  return (
    <AppCard className="animate-fade-in-up">
      <div className="flex flex-col items-center text-center py-8 md:py-12">
        <div className="rounded-full bg-primary/10 p-5 mb-4">
          <Ticket className="size-12 text-primary" aria-hidden />
        </div>
        <h3 className={`${ui.sectionTitle} mb-2`}>No concerts yet</h3>
        <p className={`${ui.caption} max-w-md mb-6`}>{message}</p>
        <div className="flex flex-col sm:flex-row gap-3">
          <Link href="/add" className="btn btn-primary gap-2 transition active:scale-[0.98]">
            Add your first concert
          </Link>
          {showDashboardLink && (
            <Link href="/dashboard" className="btn btn-outline">
              See dashboard
            </Link>
          )}
        </div>
      </div>
    </AppCard>
  );
}
