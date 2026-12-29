import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Atharva Sharma — Software Engineer",
  description:
    "Explore Atharva Sharma’s work in Hybrid RAG, legal technology, image privacy, and skill exchange.",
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
