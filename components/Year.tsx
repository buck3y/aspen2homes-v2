"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** Server and hydration render the build-time year; the client then shows the real one. */
export default function Year() {
  const year = useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(),
    () => 2026,
  );
  return <>{year}</>;
}
