"use client";

import { useEffect } from "react";
import { getLegacyDestination, type StudyLinks } from "./links";

// Fragments from the former single-page studies never reach the server.
export default function LegacyFragment({ index, topics }: StudyLinks) {
  useEffect(() => {
    const follow = () => {
      const destination = getLegacyDestination({ index, topics }, window.location);
      if (destination) window.location.replace(destination);
    };

    follow();
    window.addEventListener("hashchange", follow);
    return () => window.removeEventListener("hashchange", follow);
  }, [index, topics]);

  return null;
}
