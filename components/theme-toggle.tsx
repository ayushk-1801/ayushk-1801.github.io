"use client";

import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  const { resolvedTheme, systemTheme, setTheme } = useTheme();

  function toggleTheme() {
    const nextTheme = resolvedTheme === "dark" ? "light" : "dark";
    setTheme(nextTheme === systemTheme ? "system" : nextTheme);
  }

  return (
    <Button
      aria-label="Toggle mode"
      className="relative touch-manipulation border-none text-muted-foreground"
      onClick={toggleTheme}
      size="icon-sm"
      variant="ghost"
    >
      <DarkSideIcon className="size-3.5" />
    </Button>
  );
}

// Adapted from https://github.com/ncdai/chanhdai.com/blob/main/src/components/theme-toggle.tsx
function DarkSideIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
      <path
        d="M16 .5C7.4.5.5 7.4.5 16S7.4 31.5 16 31.5 31.5 24.6 31.5 16 24.6.5 16 .5zm0 28.1V3.4C23 3.4 28.6 9 28.6 16S23 28.6 16 28.6z"
        className="origin-center motion-safe:transition-transform! motion-safe:duration-500 motion-safe:ease-[ease] dark:rotate-180"
      />
    </svg>
  );
}
