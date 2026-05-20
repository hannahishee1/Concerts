"use client";

import { usePathname } from "next/navigation";
import AppShell from "@/components/AppShell";

export default function MainLayoutClient({
  children,
  email,
}: {
  children: React.ReactNode;
  email: string | null;
}) {
  const pathname = usePathname();

  return (
    <AppShell email={email} activePath={pathname}>
      <div key={pathname} className="animate-fade-in-up">
        {children}
      </div>
    </AppShell>
  );
}
