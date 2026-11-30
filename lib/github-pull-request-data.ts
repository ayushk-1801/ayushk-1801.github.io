import portfolio from "@/data/portfolio.json";

export const GITHUB_USERNAME = "ayushk-1801";

export type PullRequestStatus = "open" | "merged";

export type PullRequest = {
  number: number;
  title: string;
  url: string;
  createdAt: string;
  repository: string;
  status: PullRequestStatus;
};

export type RepositoryPullRequests = {
  repository: string;
  pullRequests: PullRequest[];
  latestDate: string;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export function parsePullRequests(
  payload: unknown,
  status: PullRequestStatus,
): PullRequest[] {
  if (!isRecord(payload) || !Array.isArray(payload.items)) {
    return [];
  }

  return payload.items.flatMap((item): PullRequest[] => {
    if (!isRecord(item)) {
      return [];
    }

    const repositoryUrl = item.repository_url;
    const repository =
      typeof repositoryUrl === "string"
        ? repositoryUrl.match(/^https:\/\/api\.github\.com\/repos\/([^/]+\/[^/]+)$/)?.[1]
        : undefined;

    if (
      !repository ||
      typeof item.number !== "number" ||
      typeof item.title !== "string" ||
      typeof item.html_url !== "string" ||
      !item.html_url.startsWith("https://github.com/") ||
      typeof item.created_at !== "string"
    ) {
      return [];
    }

    return [
      {
        number: item.number,
        title: item.title,
        url: item.html_url,
        createdAt: item.created_at,
        repository,
        status,
      },
    ];
  });
}

export function groupPullRequestsByRepository(
  openPullRequests: PullRequest[],
  mergedPullRequests: PullRequest[],
): RepositoryPullRequests[] {
  const allowedRepositories = new Set(portfolio.openSource.repositories);
  const repositories = new Map<string, RepositoryPullRequests>();

  for (const pullRequest of [...openPullRequests, ...mergedPullRequests]) {
    if (!allowedRepositories.has(pullRequest.repository)) {
      continue;
    }

    const repository = repositories.get(pullRequest.repository) ?? {
      repository: pullRequest.repository,
      pullRequests: [],
      latestDate: pullRequest.createdAt,
    };

    repository.pullRequests.push(pullRequest);
    if (pullRequest.createdAt > repository.latestDate) {
      repository.latestDate = pullRequest.createdAt;
    }
    repositories.set(pullRequest.repository, repository);
  }

  return [...repositories.values()]
    .map((repository) => ({
      ...repository,
      pullRequests: repository.pullRequests.sort((left, right) =>
        right.createdAt.localeCompare(left.createdAt),
      ),
    }))
    .sort((left, right) => right.latestDate.localeCompare(left.latestDate));
}
