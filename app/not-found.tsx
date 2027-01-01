import type { Metadata } from "next";
import Link from "next/link";
import BackButton from "@/components/BackButton";
import { HomeIcon } from "@/components/icons";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="lost">
      <BackButton />
      <h1>404</h1>
      <p>Oops! This page wandered off.</p>
      <Link className="wood button" href="/">
        <HomeIcon />
        <span>Back to home</span>
      </Link>
    </main>
  );
}