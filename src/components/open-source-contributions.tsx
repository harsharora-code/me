import { Icons } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { DATA } from "@/data/resume";
import { getMergedPullRequests } from "@/lib/github";
import { GitMerge } from "lucide-react";

export async function OpenSourceContributions() {
  const contributions = await Promise.all(
    DATA.openSource.map(async (contribution) => {
      try {
        const merged = await getMergedPullRequests(
          contribution.repository,
          contribution.author
        );
        return { ...contribution, ...merged };
      } catch {
        console.warn(`Using saved contributions for ${contribution.repository}`);
        return {
          ...contribution,
          totalCount: contribution.pullRequests.length,
        };
      }
    })
  );

  return (
    <div aria-label="Open source contributions" className="pt-6">
      {contributions.map((contribution) => (
        <article
          key={contribution.href}
          className="relative ml-5 border-l pb-2 pl-9 sm:pl-14"
        >
          <div className="absolute -left-5 top-0 flex size-10 items-center justify-center rounded-full border-2 bg-background">
            <img
              src={contribution.logoUrl}
              alt="Google"
              width={24}
              height={24}
              className="size-6"
            />
          </div>
          <p className="mb-1 text-sm text-muted-foreground">
            {contribution.totalCount} Merged PRs
          </p>
          <h3 className="text-base font-semibold tracking-tight sm:text-lg">
            <a
              href={contribution.href}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-sm hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {contribution.name}
            </a>
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            {contribution.description}
          </p>
          {contribution.totalCount === 0 && (
            <p className="my-5 text-sm text-muted-foreground">No merged PRs yet.</p>
          )}
          {contribution.totalCount > contribution.pullRequests.length && (
            <p className="mt-4 text-sm text-muted-foreground">
              Showing the {contribution.pullRequests.length} most recently opened merged PRs.
            </p>
          )}
          <ul className="my-5 space-y-3">
            {contribution.pullRequests.map((pullRequest) => (
              <li key={pullRequest.number}>
                <a
                  href={`${contribution.href}/pull/${pullRequest.number}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-wrap items-start gap-x-2 gap-y-1 rounded-sm text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:flex-nowrap"
                >
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-purple-600/25 bg-purple-500/10 px-2 py-0.5 text-sm font-medium leading-5 text-purple-700 dark:border-purple-400/25 dark:text-purple-400">
                    <GitMerge className="size-3.5" aria-hidden="true" />
                    Merged
                  </span>
                  <span className="min-w-0 flex-1 basis-full pt-0.5 leading-5 sm:basis-auto">
                    <span className="mr-2 font-mono text-purple-700 dark:text-purple-400">
                      #{pullRequest.number}
                    </span>
                    <span className="transition-colors group-hover:text-purple-700 group-hover:underline dark:group-hover:text-purple-400">
                      {pullRequest.title}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <Button asChild className="h-auto gap-2 whitespace-normal px-3 py-1.5">
            <a
              href={contribution.pullRequestsHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icons.github className="size-4 shrink-0" aria-hidden="true" />
              View all {contribution.totalCount} PRs on GitHub
            </a>
          </Button>
        </article>
      ))}
    </div>
  );
}
