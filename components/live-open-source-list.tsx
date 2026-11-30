"use client";

import { useEffect, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import portfolio from "@/data/portfolio.json";
import { RepositoryPullRequestList } from "@/components/repository-pull-request-list";
import {
  GITHUB_USERNAME,
  groupPullRequestsByRepository,
  parsePullRequests,
  type PullRequestStatus,
  type RepositoryPullRequests,
} from "@/lib/github-pull-request-data";

const CACHE_KEY = "portfolio:github-pull-requests:v1";
const CACHE_TTL_MS = 60 * 60 * 1000;

type PullRequest = RepositoryPullRequests["pullRequests"][number];

type CachedPullRequests = {
  fetchedAt: number;
  repositories: RepositoryPullRequests[];
};

let cachedStorageValue: string | null | undefined;
let cachedStorageEntry: CachedPullRequests | null = null;
let liveRequest: Promise<RepositoryPullRequests[]> | undefined;
const cacheListeners = new Set<() => void>();

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function parseCachedRepositories(value: unknown): RepositoryPullRequests[] | null {
  if (!Array.isArray(value)) {
    return null;
  }

  const allowedRepositories = new Set(portfolio.openSource.repositories);
  const repositories: RepositoryPullRequests[] = [];

  for (const item of value) {
    if (
      !isRecord(item) ||
      typeof item.repository !== "string" ||
      !allowedRepositories.has(item.repository) ||
      typeof item.latestDate !== "string" ||
      !Array.isArray(item.pullRequests)
    ) {
      return null;
    }

    const pullRequests: PullRequest[] = [];
    for (const pullRequest of item.pullRequests) {
      if (
        !isRecord(pullRequest) ||
        typeof pullRequest.number !== "number" ||
        typeof pullRequest.title !== "string" ||
        typeof pullRequest.url !== "string" ||
        !pullRequest.url.startsWith("https://github.com/") ||
        typeof pullRequest.createdAt !== "string" ||
        pullRequest.repository !== item.repository ||
        (pullRequest.status !== "open" && pullRequest.status !== "merged")
      ) {
        return null;
      }

      pullRequests.push({
        number: pullRequest.number,
        title: pullRequest.title,
        url: pullRequest.url,
        createdAt: pullRequest.createdAt,
        repository: item.repository,
        status: pullRequest.status,
      });
    }

    repositories.push({
      repository: item.repository,
      latestDate: item.latestDate,
      pullRequests,
    });
  }

  return repositories;
}

function readCachedPullRequests(): {
  repositories: RepositoryPullRequests[];
  isFresh: boolean;
} | null {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    const serialized = localStorage.getItem(CACHE_KEY);
    if (serialized === cachedStorageValue) {
      return getCacheState(cachedStorageEntry);
    }

    cachedStorageValue = serialized;
    if (!serialized) {
      cachedStorageEntry = null;
      return null;
    }

    const cached: unknown = JSON.parse(serialized);
    if (!isRecord(cached) || typeof cached.fetchedAt !== "number") {
      cachedStorageEntry = null;
      return null;
    }

    const repositories = parseCachedRepositories(cached.repositories);
    if (!repositories) {
      cachedStorageEntry = null;
      return null;
    }

    cachedStorageEntry = {
      fetchedAt: cached.fetchedAt,
      repositories,
    };
    return getCacheState(cachedStorageEntry);
  } catch {
    cachedStorageEntry = null;
    return null;
  }
}

function getCacheState(cached: CachedPullRequests | null) {
  if (!cached) {
    return null;
  }

  const age = Date.now() - cached.fetchedAt;
  return {
    repositories: cached.repositories,
    isFresh: age >= 0 && age < CACHE_TTL_MS,
  };
}

function writeCachedPullRequests(cached: CachedPullRequests) {
  const serialized = JSON.stringify(cached);
  try {
    localStorage.setItem(CACHE_KEY, serialized);
  } catch {
    // Live data still works when browser storage is unavailable.
  }

  cachedStorageValue = serialized;
  cachedStorageEntry = cached;
  for (const listener of cacheListeners) {
    listener();
  }
}

function subscribeToCache(listener: () => void) {
  cacheListeners.add(listener);
  const handleStorage = () => {
    cachedStorageValue = undefined;
    listener();
  };
  window.addEventListener("storage", handleStorage);

  return () => {
    cacheListeners.delete(listener);
    window.removeEventListener("storage", handleStorage);
  };
}

function getRepositoriesSnapshot(initialRepositories: RepositoryPullRequests[]) {
  return readCachedPullRequests()?.repositories ?? initialRepositories;
}

async function fetchPullRequests(status: PullRequestStatus): Promise<PullRequest[]> {
  const params = new URLSearchParams({
    q: `author:${GITHUB_USERNAME} type:pr is:${status}`,
    per_page: "100",
    sort: "created",
    order: "desc",
  });
  const response = await fetch(`https://api.github.com/search/issues?${params}`, {
    cache: "no-store",
    headers: {
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
    },
  });

  if (!response.ok) {
    throw new Error(`GitHub pull request search failed: ${response.status}`);
  }

  const payload: unknown = await response.json();
  return parsePullRequests(payload, status);
}

async function fetchRepositoryPullRequests(): Promise<RepositoryPullRequests[]> {
  const [openPullRequests, mergedPullRequests] = await Promise.all([
    fetchPullRequests("open"),
    fetchPullRequests("merged"),
  ]);
  return groupPullRequestsByRepository(openPullRequests, mergedPullRequests);
}

function refreshRepositoryPullRequests() {
  liveRequest ??= fetchRepositoryPullRequests().finally(() => {
    liveRequest = undefined;
  });
  return liveRequest;
}

export function LiveOpenSourceList({
  initialRepositories,
}: {
  initialRepositories: RepositoryPullRequests[];
}) {
  const repositories = useSyncExternalStore(
    subscribeToCache,
    () => getRepositoriesSnapshot(initialRepositories),
    () => initialRepositories,
  );

  useEffect(() => {
    const cached = readCachedPullRequests();
    if (cached?.isFresh) {
      return;
    }

    void refreshRepositoryPullRequests()
      .then((updatedRepositories) => {
        writeCachedPullRequests({
          fetchedAt: Date.now(),
          repositories: updatedRepositories,
        });
      })
      .catch(() => {
        // Keep the build-time or cached data when GitHub is unavailable.
      });
  }, []);

  return repositories.length > 0 ? (
    <ul className="flex flex-col divide-y divide-border border-b border-border">
      {repositories.map(({ repository, pullRequests }, index) => (
        <li className={`${index === 0 ? "pb-5 pt-0" : "py-5"}`} key={repository}>
          <div className="flex items-center justify-between gap-4">
            <Link
              className="flex min-w-0 items-center gap-2 text-base font-semibold underline decoration-foreground/40 underline-offset-4 hover:decoration-foreground"
              href={`https://github.com/${repository}`}
              rel="noreferrer"
              target="_blank"
            >
              <Image
                alt=""
                className="size-5 shrink-0 rounded-full border border-border object-cover"
                height={64}
                src={`https://github.com/${repository.split("/")[0]}.png?size=64`}
                width={64}
              />
              <span className="truncate">{repository}</span>
            </Link>
            <span className="shrink-0 text-sm text-muted-foreground">
              {pullRequests.length} {pullRequests.length === 1 ? "PR" : "PRs"}
            </span>
          </div>
          <div className="mt-4">
            <RepositoryPullRequestList pullRequests={pullRequests} />
          </div>
        </li>
      ))}
    </ul>
  ) : (
    <p className="text-sm leading-5 text-muted-foreground">
      Contributions are temporarily unavailable. Visit my{" "}
      <Link
        className="underline decoration-foreground/40 underline-offset-4 hover:decoration-foreground"
        href="https://github.com/ayushk-1801"
        rel="noreferrer"
        target="_blank"
      >
        GitHub profile
      </Link>
      .
    </p>
  );
}
