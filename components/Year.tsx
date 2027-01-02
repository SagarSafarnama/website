"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** The build year is in the HTML; the visitor's browser then shows the current one. */
export default function Year({ built }: { built: number }) {
  return useSyncExternalStore(subscribe, () => new Date().getFullYear(), () => built);
}
