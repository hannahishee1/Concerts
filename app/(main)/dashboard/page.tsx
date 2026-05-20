import { getConcerts } from "@/lib/concerts";
import DashboardView from "@/components/DashboardView";

export default async function DashboardPage() {
  const concerts = await getConcerts();
  return <DashboardView concerts={concerts} />;
}
