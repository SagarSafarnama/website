"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { MouseEvent } from "react";
import { BackIcon } from "@/components/icons";

/** Goes to the previous page on this site, or home if the visitor arrived here directly. */
export default function BackButton() {
  const router = useRouter();

  const goBack = (e: MouseEvent) => {
    // canGoBack only counts pages of this site, so it never sends anyone elsewhere.
    // Older browsers don't have it and simply follow the link home.
    const { navigation } = window as { navigation?: { canGoBack: boolean } };
    const newTab = e.ctrlKey || e.metaKey || e.shiftKey;
    if (navigation?.canGoBack && !newTab) {
      e.preventDefault();
      router.back();
    }
  };

  return (
    <Link className="wood back" href="/" onClick={goBack} aria-label="Go back" title="Back">
      <BackIcon />
    </Link>
  );
}
