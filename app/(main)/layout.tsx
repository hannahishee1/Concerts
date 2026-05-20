import MainLayoutClient from "@/components/MainLayoutClient";
import { getUserEmail } from "@/lib/concerts";

export const dynamic = "force-dynamic";

export default async function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const email = await getUserEmail();

  return <MainLayoutClient email={email}>{children}</MainLayoutClient>;
}
