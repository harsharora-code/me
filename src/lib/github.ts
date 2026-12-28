import "server-only";

export type MergedPullRequest = {
  number: number;
  title: string;
};

type SearchResult = {
  total_count: number;
  incomplete_results: boolean;
  items: Array<MergedPullRequest & { pull_request: { merged_at: string | null } }>;
};

export async function getMergedPullRequests(repository: string, author: string) {
  
  const query = encodeURIComponent(
    `repo:${repository} is:pr is:merged is:public author:${author}`
  );
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
  };

  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  const response = await fetch(
    `https://api.github.com/search/issues?q=${query}&sort=created&order=desc&per_page=100`,
    {
      headers,
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(10000),
    }
  );

  if (!response.ok) {
    throw new Error(`GitHub contribution request failed (${response.status})`);
  }

  const data: SearchResult = await response.json();
  if (
    data.incomplete_results !== false ||
    !Number.isInteger(data.total_count) ||
    data.total_count < 0 ||
    !Array.isArray(data.items) ||
    data.items.some(
      (item) =>
        !item ||
        !Number.isInteger(item.number) ||
        item.number <= 0 ||
        typeof item.title !== "string" ||
        typeof item.pull_request?.merged_at !== "string"
    )
  ) {
    throw new Error("GitHub returned incomplete or invalid contribution data");
  }

  return {
    totalCount: data.total_count,
    pullRequests: data.items.map(({ number, title }) => ({ number, title })),
  };
}
