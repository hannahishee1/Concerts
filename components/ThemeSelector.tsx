"use client";

import { useEffect, useState } from "react";
import { Palette } from "lucide-react";

const THEMES = [
  "light",
  "dark",
  "cupcake",
  "synthwave",
  "forest",
  "dracula",
  "retro",
  "night",
] as const;

const STORAGE_KEY = "concert-theme";

export default function ThemeSelector({ className = "" }: { className?: string }) {
  const [theme, setTheme] = useState("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY) || "light";
    setTheme(saved);
    document.documentElement.setAttribute("data-theme", saved);
    setMounted(true);
  }, []);

  const handleChange = (value: string) => {
    setTheme(value);
    localStorage.setItem(STORAGE_KEY, value);
    document.documentElement.setAttribute("data-theme", value);
  };

  if (!mounted) {
    return (
      <label className={`form-control w-full max-w-[10rem] ${className}`}>
        <span className="label-text text-xs">Appearance</span>
        <select className="select select-bordered select-sm w-full" disabled>
          <option>Theme</option>
        </select>
      </label>
    );
  }

  return (
    <label className={`form-control w-full max-w-[10rem] ${className}`}>
      <span className="label-text text-xs flex items-center gap-1">
        <Palette className="size-3.5" aria-hidden />
        Appearance
      </span>
      <select
        className="select select-bordered select-sm w-full"
        value={theme}
        onChange={(e) => handleChange(e.target.value)}
        aria-label="Choose app theme"
      >
        {THEMES.map((t) => (
          <option key={t} value={t}>
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </option>
        ))}
      </select>
    </label>
  );
}
