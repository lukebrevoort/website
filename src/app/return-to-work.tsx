"use client";

import { useEffect } from "react";

// Preserve the return destination used by the sidebar and Explore.
export default function ReturnToWork() {
  useEffect(() => {
    const url = new URL(window.location.href);
    if (url.searchParams.get("return") !== "work") return;
    document.getElementById("work")?.scrollIntoView();
    url.searchParams.delete("return");
    window.history.replaceState(window.history.state, "", url);
  }, []);

  return null;
}
