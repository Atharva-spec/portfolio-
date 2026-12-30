import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Atharva Sharma — Software Engineer",
  description:
    "Atharva Sharma builds AI systems and software products across context window management, MCP connections, prompt engineering, testing, and retrieval.",
  openGraph: {
    title: "Atharva Sharma — Software Engineer",
    description: "AI systems, product engineering, context window management, MCP connections, testing, and retrieval.",
    type: "website",
  },
  twitter: { card: "summary" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f8f8f5",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="paper">
      <body>{children}</body>
    </html>
  );
}
