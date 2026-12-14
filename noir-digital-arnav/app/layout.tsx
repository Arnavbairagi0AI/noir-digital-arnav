import type { Metadata } from "next";
import "@fontsource/space-grotesk/400.css";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "./globals.css";

export const viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" } as const;

export const metadata: Metadata = {
  title: "Arnav Bairagi — CSE (AI & ML) student, portfolio",
  description: "Portfolio of Arnav Bairagi, a first-year B.Tech CSE (AI & ML) student building software and embedded projects, with a growing interest in data. Open to internships.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "Arnav Bairagi — CSE (AI & ML) student, portfolio",
    description: "Thinking in code. Building what's next.",
    type: "website",
    images: [{ url: "/opengraph-image" }]
  },
  twitter: { card: "summary_large_image", title: "Arnav Bairagi — CSE (AI & ML) student, portfolio", description: "Thinking in code. Building what's next." },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="bg-ink font-body text-white antialiased">{children}</body>
    </html>
  );
}
