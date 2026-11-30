import { LiveOpenSourceList } from "@/components/live-open-source-list";
import { getRepositoryPullRequests } from "@/lib/github-pull-requests";

export async function OpenSourceSection() {
  const repositories = await getRepositoryPullRequests();

  return (
    <section aria-labelledby="open-source-title" className="mt-12 sm:mt-20" id="open-source">
      <h2 className="mb-6 text-lg font-normal" id="open-source-title">
        Open Source
      </h2>
      <LiveOpenSourceList initialRepositories={repositories} />
    </section>
  );
}
