import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { site } from "@/lib/data";
import { applySky } from "@/lib/sky";

// Font files live in app/fonts, so there are no packages or third-party requests.
const body = localFont({
  src: [
    { path: "./fonts/fredoka-latin-500-normal.woff2", weight: "500" },
    { path: "./fonts/fredoka-latin-600-normal.woff2", weight: "600" },
  ],
  variable: "--font-body",
});
const heading = localFont({ src: "./fonts/lilita-one-latin-400-normal.woff2", variable: "--font-heading" });

export const metadata: Metadata = {
  title: site.name,
  description: `${site.name}'s links and latest episodes`,
  icons: {
    icon: [
      "/icons/favicon.ico",
      { url: "/icons/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/android-chrome-512x512.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: "/icons/favicon-16x16.png",
    apple: "/icons/apple-touch-icon.png",
  }
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${body.variable} ${heading.variable}`} data-phase="day" data-orb="sun" suppressHydrationWarning>
      <body>
        {/* runs before first paint so night visitors never see a day flash */}
        <script dangerouslySetInnerHTML={{ __html: `(${applySky.toString()})()` }} />
        {children}
      </body>
    </html>
  );
}
