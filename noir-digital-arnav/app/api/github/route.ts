import { NextResponse } from "next/server";

// Always run on the server per request, never baked in at build time. This is what keeps the list live.
export const dynamic = "force-dynamic";

const USERNAME = "Arnavbairagi0AI";

type GhRepo = {
  name: string; description: string | null; html_url: string; homepage: string | null;
  language: string | null; stargazers_count: number; pushed_at: string; updated_at: string;
  fork: boolean; archived: boolean;
};
type Out = { name: string; description: string | null; url: string; homepage: string | null; language: string | null; stars: number; updatedAt: string; fork: boolean };

// Tiny in-memory cache (60 s) so a busy site doesn't hit GitHub's anonymous rate limit (60 requests/hour per IP).
// If GitHub fails, the last good list is served instead of an empty section.
let cache: { at: number; data: Out[] } | null = null;
const TTL = 60_000;

async function load(): Promise<Out[]> {
  const headers: Record<string, string> = { Accept: "application/vnd.github+json", "User-Agent": "portfolio-site" };
  // Optional: a read-only token raises the limit to 5,000/hour. Set GITHUB_TOKEN on the server if you ever need it.
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const all: GhRepo[] = [];
  for (let page = 1; page <= 3; page++) {
    const res = await fetch(`https://api.github.com/users/${USERNAME}/repos?type=owner&sort=pushed&direction=desc&per_page=100&page=${page}`, { headers, cache: "no-store" });
    if (!res.ok) throw new Error(`GitHub ${res.status}`);
    const batch = (await res.json()) as GhRepo[];
    all.push(...batch);
    if (batch.length < 100) break;
  }
  return all
    .sort((a, b) => +new Date(b.pushed_at) - +new Date(a.pushed_at))
    .map((r) => ({ name: r.name, description: r.description, url: r.html_url, homepage: r.homepage || null, language: r.language, stars: r.stargazers_count, updatedAt: r.pushed_at || r.updated_at, fork: r.fork }));
}

export async function GET() {
  const headers = { "Cache-Control": "no-store" };
  if (cache && Date.now() - cache.at < TTL) return NextResponse.json({ repositories: cache.data, unavailable: false }, { headers });
  try {
    const data = await load();
    cache = { at: Date.now(), data };
    return NextResponse.json({ repositories: data, unavailable: false }, { headers });
  } catch {
    if (cache) return NextResponse.json({ repositories: cache.data, unavailable: false }, { headers });
    return NextResponse.json({ repositories: [], unavailable: true }, { headers });
  }
}
