"use client";

import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export default function LogoutButton() {
  const router = useRouter();

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  };

  return (
    <button
      type="button"
      className="btn btn-outline btn-sm gap-2 transition active:scale-[0.98] hover:brightness-110"
      onClick={handleLogout}
    >
      <LogOut className="size-4" aria-hidden />
      Log out
    </button>
  );
}
