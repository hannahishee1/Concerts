import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export default async function HomePage() {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.getUser();
    if (!error && data.user) {
      redirect("/dashboard");
    }
  } catch {
    // Offline or Supabase unreachable — send to login
  }

  redirect("/login");
}
