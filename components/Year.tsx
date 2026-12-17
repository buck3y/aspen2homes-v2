"use client";

import { useEffect, useState } from "react";

/** Year is set after mount so prerender stays deterministic. */
export default function Year() {
  const [year, setYear] = useState<number | null>(null);
  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);
  return <>{year ?? 2026}</>;
}
