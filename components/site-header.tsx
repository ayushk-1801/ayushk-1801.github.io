import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";
import portfolio from "@/data/portfolio.json";

export function SiteHeader() {
  return (
    <header>
      <nav
        aria-label="Main navigation"
        className="mx-auto flex min-h-16 w-full max-w-3xl items-center justify-between gap-4 px-4 pt-4 sm:min-h-24 sm:px-6 sm:pt-6"
      >
        <Link
          className="shrink-0 font-heading text-base font-semibold tracking-tight"
          href="/"
        >
          {portfolio.profile.name}
        </Link>

        <div className="flex items-center">
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
