import type { Metadata } from "next";
import Link from "next/link";
import Landscape from "@/components/Landscape";
import { site } from "@/lib/data";

export const metadata: Metadata = { title: `Page not found · ${site.name}` };

export default function NotFound() {
  return (
    <>
      <Landscape />
      <main className="lost">
        <h1>404</h1>
        <p>Oops! This page wandered off.</p>
        <Link className="wood button" href="/">
          <svg width="1em" height="1em" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 3 2 12h3v9h5v-6h4v6h5v-9h3z" />
          </svg>
          <span>Back to home</span>
        </Link>
      </main>
    </>
  );
}