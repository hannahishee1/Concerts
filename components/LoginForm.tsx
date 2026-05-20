"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import FeedbackAlert from "@/components/ui/FeedbackAlert";
import { friendlyError } from "@/lib/error-messages";

export default function LoginForm() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: "error" | "success"; text: string } | null>(
    null
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      const supabase = createClient();

      if (mode === "signup") {
        const { error } = await supabase.auth.signUp({ email, password });
        if (error) {
          setMessage({ type: "error", text: friendlyError(error.message) });
          return;
        }
        setMessage({
          type: "success",
          text: "Account created! If email confirmation is turned on, check your inbox. Otherwise, you can log in now.",
        });
        setMode("login");
        return;
      }

      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        setMessage({ type: "error", text: friendlyError(error.message) });
        return;
      }

      router.push("/dashboard");
      router.refresh();
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Something went wrong. Please try again.";
      setMessage({ type: "error", text: friendlyError(msg) });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="tabs tabs-boxed bg-base-200 mb-6">
        <button
          type="button"
          className={`tab tab-lg flex-1 transition-colors ${mode === "login" ? "tab-active" : ""}`}
          onClick={() => {
            setMode("login");
            setMessage(null);
          }}
        >
          Log in
        </button>
        <button
          type="button"
          className={`tab tab-lg flex-1 transition-colors ${mode === "signup" ? "tab-active" : ""}`}
          onClick={() => {
            setMode("signup");
            setMessage(null);
          }}
        >
          Sign up
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-[7rem_1fr] items-center gap-x-3 gap-y-4">
          <label
            className="label py-0 sm:justify-end sm:text-right font-medium"
            htmlFor="email"
          >
            Email
          </label>
          <input
            id="email"
            type="email"
            className="input input-bordered w-full"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="email"
          />

          <label
            className="label py-0 sm:justify-end sm:text-right font-medium"
            htmlFor="password"
          >
            Password
          </label>
          <input
            id="password"
            type="password"
            className="input input-bordered w-full"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
            autoComplete={mode === "signup" ? "new-password" : "current-password"}
          />
        </div>

        {message && (
          <FeedbackAlert
            variant={message.type}
            message={message.text}
            dismissible={message.type === "success"}
          />
        )}

        <button
          type="submit"
          className="btn btn-primary w-full gap-2 transition active:scale-[0.98] hover:brightness-110"
          disabled={loading}
        >
          {loading && <span className="loading loading-spinner loading-sm" />}
          {loading
            ? mode === "signup"
              ? "Creating account…"
              : "Logging in…"
            : mode === "signup"
              ? "Create account"
              : "Log in"}
        </button>
      </form>
    </div>
  );
}
