import type { ReactNode } from "react";

interface IllustrationProps {
  background: string;
  ink: string;
  children: ReactNode;
}

export default function Illustration({ background, ink, children }: IllustrationProps) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 244 184"
      className="block w-full rounded-[9px] border border-[var(--theme-card-ink)] shadow-[2px_2px_0_var(--theme-card-ink)] sm:rounded-xl"
      style={{ backgroundColor: background, color: ink }}
      stroke="currentColor"
      strokeWidth="3.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    >
      {children}
    </svg>
  );
}
