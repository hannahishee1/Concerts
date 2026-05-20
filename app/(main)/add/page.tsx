import AddConcertForm from "@/components/AddConcertForm";
import PageHeader from "@/components/PageHeader";
import { ui } from "@/lib/ui-classes";

export default async function AddConcertPage({
  searchParams,
}: {
  searchParams: Promise<{ date?: string }>;
}) {
  const { date } = await searchParams;

  return (
    <div className={ui.pageSection}>
      <PageHeader
        title="Add Concert"
        subtitle="Log a show you attended or plan one for the future."
      />
      <AddConcertForm defaultDate={date} />
    </div>
  );
}
