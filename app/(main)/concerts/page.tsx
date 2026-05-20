import { getConcerts } from "@/lib/concerts";
import ConcertList from "@/components/ConcertList";

export default async function ConcertsPage() {
  const concerts = await getConcerts();
  return <ConcertList concerts={concerts} />;
}
