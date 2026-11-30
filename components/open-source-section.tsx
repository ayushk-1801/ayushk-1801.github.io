import Link from "next/link";
import Image from "next/image";
import { getRepositoryPullRequests } from "@/lib/github-pull-requests";
import { RepositoryPullRequestList } from "@/components/repository-pull-request-list";

export async function OpenSourceSection() {
  const repositories = await getRepositoryPullRequests();

  return (
    <section aria-labelledby="open-source-title" className="mt-12 sm:mt-20" id="open-source">
      <h2 className="mb-6 text-lg font-normal" id="open-source-title">
        Open Source
      </h2>
      {repositories.length > 0 ? (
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
      )}
    </section>
  );
}
