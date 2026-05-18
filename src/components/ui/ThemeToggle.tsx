"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/providers/ThemeProvider";

export function ThemeToggle({ label }: { label: string }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={label}
      onClick={toggleTheme}
      className="relative inline-flex h-5 w-8 shrink-0 cursor-pointer items-center"
    >
      {/* Track: slim pill centered vertically, thumb overhangs it */}
      <span
        aria-hidden
        className={`block h-3.5 w-full rounded-full transition-colors ${
          isDark ? "bg-accent/40" : "bg-text-muted/30"
        }`}
      />

      {/* Thumb: 20px circle sliding from left to right */}
      <span
        aria-hidden
        className={`absolute top-1/2 inline-flex h-5 w-5 -translate-y-1/2 items-center justify-center rounded-full shadow-md transition-all duration-300 ease-out ${
          isDark
            ? "left-3 bg-accent text-white"
            : "left-0 bg-surface-elevated text-text-muted ring-1 ring-border"
        }`}
      >
        {isDark ? (
          <Moon size={11} aria-hidden />
        ) : (
          <Sun size={11} aria-hidden />
        )}
      </span>
    </button>
  );
}
