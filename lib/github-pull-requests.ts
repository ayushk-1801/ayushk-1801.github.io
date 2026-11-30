import {
  GITHUB_USERNAME,
  groupPullRequestsByRepository,
  parsePullRequests,
  type PullRequestStatus,
  type RepositoryPullRequests,
} from "@/lib/github-pull-request-data";

async function fetchPullRequests(status: PullRequestStatus) {
  const params = new URLSearchParams({
    q: `author:${GITHUB_USERNAME} type:pr is:${status}`,
    per_page: "100",
    sort: "created",
    order: "desc",
  });
  const response = await fetch(`https://api.github.com/search/issues?${params}`, {
    headers: {
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
    },
    next: { revalidate: 3600 },
  });

  if (!response.ok) {
    throw new Error(`GitHub pull request search failed: ${response.status}`);
  }

  const payload: unknown = await response.json();
  return parsePullRequests(payload, status);
}

export async function getRepositoryPullRequests(): Promise<RepositoryPullRequests[]> {
  try {
    const [openPullRequests, mergedPullRequests] = await Promise.all([
      fetchPullRequests("open"),
      fetchPullRequests("merged"),
    ]);
    return groupPullRequestsByRepository(openPullRequests, mergedPullRequests);
  } catch {
    return [];
  }
}
