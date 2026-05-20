import { getConcerts } from "@/lib/concerts";
import CalendarView from "@/components/CalendarView";

export default async function CalendarPage() {
  const concerts = await getConcerts();
  return <CalendarView concerts={concerts} />;
}
