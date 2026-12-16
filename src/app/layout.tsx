import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import Console from "@/components/Console";
import { origin } from "@/lib/site";
import type { Metadata } from "next";
export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: {
    default: "Jeremiah Sosa | Software Engineer",
    template: "%s | Jeremiah Sosa",
  },
  robots: origin.includes("localhost")
    ? { index: false, follow: false }
    : undefined,
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Console>{children}</Console>
        {process.env.NEXT_PUBLIC_ANALYTICS_ENABLED === "true" && <Analytics />}
      </body>
    </html>
  );
}
