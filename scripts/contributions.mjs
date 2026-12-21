import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";

const ORG = "versatile-sh";
const LOGIN = "javabetatester";
const FILE = new URL("../app/content/contributions.json", import.meta.url);

function graphql(query, variables) {
  const args = Object.entries(variables).flatMap(([key, value]) => (value === undefined ? [] : ["-f", `${key}=${value}`]));
  return JSON.parse(execFileSync("gh", ["api", "graphql", "-f", `query=${query}`, ...args], { maxBuffer: 1 << 26 })).data;
}

function* pages(query, variables, pick) {
  for (let after; ; ) {
    const page = pick(graphql(query, { ...variables, after }));
    if (!page) return;
    yield* page.nodes;
    if (!page.pageInfo.hasNextPage) return;
    after = page.pageInfo.endCursor;
  }
}

const info = "pageInfo{hasNextPage endCursor}";
const { user } = graphql("query($login:String!){user(login:$login){id}}", { login: LOGIN });
const repos = [...pages(`query($org:String!,$after:String){organization(login:$org){repositories(first:100,after:$after,privacy:PUBLIC,isFork:false){nodes{name} ${info}}}}`, { org: ORG }, (data) => data.organization.repositories)];

const days = {};
const count = (date, kind) => ((days[date.slice(0, 10)] ??= [0, 0, 0])[kind] += 1);
const scope = { org: ORG };
for (const { name } of repos) {
  const history = `query($org:String!,$name:String!,$id:ID!,$after:String){repository(owner:$org,name:$name){defaultBranchRef{target{... on Commit{history(first:100,after:$after,author:{id:$id}){nodes{authoredDate} ${info}}}}}}}`;
  for (const node of pages(history, { ...scope, name, id: user.id }, (data) => data.repository.defaultBranchRef?.target.history)) count(node.authoredDate, 0);
  for (const [field, kind] of [["pullRequests", 1], ["issues", 2]]) {
    const query = `query($org:String!,$name:String!,$after:String){repository(owner:$org,name:$name){${field}(first:100,after:$after){nodes{createdAt author{login}} ${info}}}}`;
    for (const node of pages(query, { ...scope, name }, (data) => data.repository[field])) if (node.author?.login === LOGIN) count(node.createdAt, kind);
  }
}

const sorted = Object.fromEntries(Object.entries(days).sort(([a], [b]) => a.localeCompare(b)));
writeFileSync(FILE, `${JSON.stringify({ org: ORG, login: LOGIN, repos: repos.length, updated: new Date().toISOString().slice(0, 10), days: sorted })}\n`);
const total = Object.values(days).reduce((sum, day) => sum.map((value, i) => value + day[i]), [0, 0, 0]);
console.log(`contributions: ${repos.length} repositories, commits ${total[0]}, pull requests ${total[1]}, issues ${total[2]}, ${Object.keys(days).length} days`);
