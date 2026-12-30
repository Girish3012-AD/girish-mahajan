import { writeFileSync } from "node:fs";
import { resolve } from "node:path";

const USERNAME = process.env.GITHUB_USERNAME || "Girish3012-AD";
const TOKEN = process.env.GITHUB_TOKEN || "";
const OUT_PATH = resolve(process.cwd(), "src/data/github-stats.json");

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const YEARS = ["2026", "2025", "2024"];

function headers() {
  const h = {
    Accept: "application/vnd.github+json",
    "User-Agent": "Girish3012-AD-portfolio-sync",
  };
  if (TOKEN) h.Authorization = `Bearer ${TOKEN}`;
  return h;
}

async function fetchJson(url) {
  const res = await fetch(url, { headers: headers() });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} for ${url}`);
  }
  return res.json();
}

async function main() {
  const nowIso = new Date().toISOString();
  const payload = {
    username: USERNAME,
    status: "awaiting_sync",
    lastUpdated: nowIso,
    currentlyBuilding: "AureoleBI (synthetic manufacturing BI platform) & Data Analyst portfolio",
    publicRepos: null,
    mergedPRs: null,
    followers: null,
    activityByYear: {
      "2026": [],
      "2025": [],
      "2024": [],
    },
    note: "Fetched automatically during scheduled GitHub Actions build.",
  };

  try {
    const profile = await fetchJson(`https://api.github.com/users/${USERNAME}`);
    payload.publicRepos = typeof profile.public_repos === "number" ? profile.public_repos : null;
    payload.followers = typeof profile.followers === "number" ? profile.followers : null;
    payload.status = "synced";

    // Optional: fetch GraphQL contribution calendar when GITHUB_TOKEN is provided in CI
    if (TOKEN) {
      for (const year of YEARS) {
        const from = `${year}-01-01T00:00:00Z`;
        const to = `${year}-12-31T23:59:59Z`;
        const query = `query($login:String!,$from:DateTime!,$to:DateTime!){
          user(login:$login){
            contributionsCollection(from:$from,to:$to){
              contributionCalendar{
                weeks{
                  contributionDays{ date contributionCount }
                }
              }
            }
          }
        }`;
        const gqlRes = await fetch("https://api.github.com/graphql", {
          method: "POST",
          headers: {
            ...headers(),
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ query, variables: { login: USERNAME, from, to } }),
        });
        if (gqlRes.ok) {
          const body = await gqlRes.json();
          const weeks = body?.data?.user?.contributionsCollection?.contributionCalendar?.weeks ?? [];
          const monthly = MONTHS.map((m) => ({ month: m, count: 0 }));
          for (const w of weeks) {
            for (const day of w.contributionDays ?? []) {
              const monthIdx = Number(day.date?.slice(5, 7)) - 1;
              if (monthIdx >= 0 && monthIdx < 12) {
                monthly[monthIdx].count += Number(day.contributionCount ?? 0);
              }
            }
          }
          payload.activityByYear[year] = monthly;
        }
      }
    }
  } catch (err) {
    console.warn(`[fetch-github-stats] Could not fetch live GitHub data for ${USERNAME}: ${err.message}`);
  }

  writeFileSync(OUT_PATH, `${JSON.stringify(payload, null, 2)}\n`, "utf8");
  console.log(`[fetch-github-stats] Wrote ${OUT_PATH} (status=${payload.status})`);
}

main();
