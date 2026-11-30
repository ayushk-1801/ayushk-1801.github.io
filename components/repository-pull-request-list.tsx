"use client";

import { useState } from "react";
import Link from "next/link";
import { GitMerge, GitPullRequest } from "lucide-react";
import type { RepositoryPullRequests } from "@/lib/github-pull-request-data";

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

type RepositoryPullRequestListProps = Pick<
  RepositoryPullRequests,
  "pullRequests"
>;

export function RepositoryPullRequestList({
  pullRequests,
}: RepositoryPullRequestListProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const visiblePullRequests = isExpanded ? pullRequests : pullRequests.slice(0, 4);

  return (
    <>
      <ul className="flex flex-col gap-3 pl-3 sm:pl-4">
        {visiblePullRequests.map(({ number, title, url, createdAt, status }) => (
          <li className="flex items-start justify-between gap-4" key={number}>
            <div className="flex min-w-0 items-start gap-2">
              {status === "open" ? (
                <GitPullRequest
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                  strokeWidth={1.8}
                />
              ) : (
                <GitMerge
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 text-violet-600 dark:text-violet-400"
                  strokeWidth={1.8}
                />
              )}
              <span className="sr-only">
                {status === "open" ? "Open" : "Merged"} pull request
              </span>
              <Link
                className="min-w-0 text-base leading-6 underline decoration-foreground/40 underline-offset-4 hover:decoration-foreground"
                href={url}
                rel="noreferrer"
                target="_blank"
              >
                {title} <span className="text-sm leading-5 text-muted-foreground">#{number}</span>
              </Link>
            </div>
            <time
              className="hidden shrink-0 text-sm leading-5 text-muted-foreground tabular-nums sm:block"
              dateTime={createdAt}
            >
              {dateFormatter.format(new Date(createdAt))}
            </time>
          </li>
        ))}
      </ul>
      {pullRequests.length > 4 && (
        <button
          aria-expanded={isExpanded}
          className="mx-auto mt-3 block cursor-pointer text-sm text-muted-foreground hover:text-foreground"
          onClick={() => setIsExpanded((expanded) => !expanded)}
          type="button"
        >
          {isExpanded ? "Less" : "More"}
        </button>
      )}
    </>
  );
}
