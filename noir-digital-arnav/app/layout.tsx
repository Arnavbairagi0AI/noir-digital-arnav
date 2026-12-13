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
  title: "Arnav Bairagi — NOIR / DIGITAL®",
  description: "The personal portfolio of Arnav Bairagi, a Computer Science and Engineering student exploring AI, machine learning and thoughtful digital experiences.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "Arnav Bairagi — NOIR / DIGITAL®",
    description: "Thinking in code. Building what's next.",
    type: "website",
    images: [{ url: "/opengraph-image" }]
  },
  twitter: { card: "summary_large_image", title: "Arnav Bairagi — NOIR / DIGITAL®", description: "Thinking in code. Building what's next." },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="bg-ink font-body text-white antialiased">{children}</body>
    </html>
  );
}
