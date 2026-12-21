import { readFileSync, writeFileSync } from "node:fs";

const FILE = new URL("../app/content/repo-stats.json", import.meta.url);
const graph = readFileSync(new URL("../app/content/graph.ts", import.meta.url), "utf8");
const repos = [...graph.matchAll(/repo: gh\("([^"/]+\/[^"]+)"\)/g)].map((match) => match[1]);
const token = process.env.GITHUB_TOKEN;
const headers = { accept: "application/vnd.github+json", ...(token && { authorization: `Bearer ${token}` }) };

const stats = JSON.parse(readFileSync(FILE, "utf8"));
for (const repo of repos) {
  const response = await fetch(`https://api.github.com/repos/${repo}/commits?per_page=1`, { headers }).catch(() => undefined);
  if (!response?.ok) {
    console.warn(`repo-stats: ${repo} kept as it was (${response?.status ?? "no answer"})`);
    continue;
  }
  const [head] = await response.json();
  const pages = /[?&]page=(\d+)>; rel="last"/.exec(response.headers.get("link") ?? "");
  stats[repo] = { commits: pages ? Number(pages[1]) : 1, last: head.commit.committer.date.slice(0, 10) };
}
writeFileSync(FILE, `${JSON.stringify(stats, null, 2)}\n`);
console.log(`repo-stats: ${repos.length} repositories`);
