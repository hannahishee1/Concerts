import { getConcerts } from "@/lib/concerts";
import ConcertMap from "@/components/ConcertMap";

export default async function MapPage() {
  const concerts = await getConcerts();
  return <ConcertMap concerts={concerts} />;
}
