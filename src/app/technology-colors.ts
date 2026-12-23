import type { CSSProperties } from "react";

const relatedColors: Partial<Record<string, string>> = {
  "expo-router": "var(--color-expo)",
  "git-github": "var(--color-git)",
};

export const getTechnologyTagStyle = (technology: string, projectColor?: string): CSSProperties => {
  const token = technology.toLowerCase().replace(/[^a-z0-9-]+/g, "-");
  const fallback = projectColor ?? relatedColors[token] ??
    (token.startsWith("aws-") ? "var(--color-aws)" : "var(--technology-ink)");

  return { "--technology-color": `var(--color-${token}, ${fallback})` } as CSSProperties;
};
