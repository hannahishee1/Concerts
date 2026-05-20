import ThemeSelector from "@/components/ThemeSelector";
import LoginCard from "@/components/LoginCard";

export default function LoginPage() {
  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-primary/20 via-base-200 to-secondary/20">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        aria-hidden
        style={{
          backgroundImage: `
            radial-gradient(circle at 20% 20%, oklch(var(--p) / 0.15) 0%, transparent 50%),
            radial-gradient(circle at 80% 80%, oklch(var(--s) / 0.12) 0%, transparent 45%)
          `,
        }}
      />

      <div className="absolute top-4 right-4 left-4 flex justify-end z-10">
        <ThemeSelector />
      </div>

      <div className="hero min-h-screen">
        <div className="hero-content flex-col w-full max-w-lg px-4 py-10 md:py-16 text-center">
          <div className="mb-8 animate-fade-in-up">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Concert Cost Tracker
            </h1>
            <p className="mt-4 text-lg text-base-content/80">
              Remember every show, track what you spent, and see which concerts were worth it.
            </p>
          </div>

          <LoginCard />
        </div>
      </div>
    </div>
  );
}
