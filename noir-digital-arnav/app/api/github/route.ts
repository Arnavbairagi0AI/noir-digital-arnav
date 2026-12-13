import { NextResponse } from "next/server";

export const revalidate = 3600;

export async function GET() {
  const username = "Arnavbairagi0AI";
  try {
    const response = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=8&type=owner`, {
      headers: { Accept: "application/vnd.github+json", "User-Agent": "noir-digital-portfolio" },
      next: { revalidate: 3600 }
    });
    if (!response.ok) return NextResponse.json({ repositories: [], unavailable: true }, { status: 200 });
    const data = await response.json();
    const repositories = Array.isArray(data)
      ? data.filter((repo: { fork?: boolean }) => !repo.fork).slice(0, 6).map((repo: {
          name: string; description: string | null; html_url: string; homepage: string | null;
          language: string | null; stargazers_count: number; updated_at: string;
        }) => ({
          name: repo.name, description: repo.description, url: repo.html_url,
          homepage: repo.homepage, language: repo.language, stars: repo.stargazers_count,
          updatedAt: repo.updated_at
        }))
      : [];
    return NextResponse.json({ repositories, unavailable: false });
  } catch {
    return NextResponse.json({ repositories: [], unavailable: true }, { status: 200 });
  }
}
