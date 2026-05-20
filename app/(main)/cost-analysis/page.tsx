import { getConcerts } from "@/lib/concerts";
import CostAnalysisView from "@/components/CostAnalysisView";

export default async function CostAnalysisPage() {
  const concerts = await getConcerts();
  return <CostAnalysisView concerts={concerts} />;
}
