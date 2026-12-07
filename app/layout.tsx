import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Breakthrough - Strategy Call",
  description:
    "AI Breakthrough helps skilled 9-to-5 professionals use AI to get hours back at work, grow in their career, and build something of their own.",
  openGraph: {
    title: "AI Breakthrough - Strategy Call",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
