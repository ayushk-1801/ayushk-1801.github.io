import portfolio from "@/data/portfolio.json";

type PullRequestStatus = "open" | "merged";

type PullRequest = {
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

function parsePullRequests(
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

async function fetchPullRequests(status: PullRequestStatus): Promise<PullRequest[]> {
  const token = process.env.GITHUB_TOKEN;
  const params = new URLSearchParams({
    q: `author:ayushk-1801 type:pr is:${status}`,
    per_page: "100",
    sort: "created",
    order: "desc",
  });
  const response = await fetch(`https://api.github.com/search/issues?${params}`, {
    headers: {
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });

  if (!response.ok) {
    throw new Error(`GitHub pull request search failed: ${response.status}`);
  }

  const payload: unknown = await response.json();
  if (!isRecord(payload) || !Array.isArray(payload.items)) {
    throw new Error("GitHub returned an invalid pull request response");
  }
  return parsePullRequests(payload, status);
}

export async function getRepositoryPullRequests(): Promise<RepositoryPullRequests[]> {
  const allowedRepositories = new Set(portfolio.openSource.repositories);

  try {
    const [openPullRequests, mergedPullRequests] = await Promise.all([
      fetchPullRequests("open"),
      fetchPullRequests("merged"),
    ]);
    const repositories = new Map<string, RepositoryPullRequests>();

    for (const pullRequest of [...openPullRequests, ...mergedPullRequests]) {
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
      .filter(({ repository }) => allowedRepositories.has(repository))
      .map((repository) => ({
        ...repository,
        pullRequests: repository.pullRequests.sort((left, right) =>
          right.createdAt.localeCompare(left.createdAt),
        ),
      }))
      .sort((left, right) => right.latestDate.localeCompare(left.latestDate));
  } catch {
    return [];
  }
}
