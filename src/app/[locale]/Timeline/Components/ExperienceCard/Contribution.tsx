import { useState, type CSSProperties, type ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronDown, FileText } from "lucide-react";

interface ContributionLink {
  href: string;
  label: string;
  ariaLabel?: string;
  external?: boolean;
  pdf?: boolean;
}

interface ContributionProps {
  detailsId: string;
  name: string;
  context: string;
  color: string;
  cover: ReactNode;
  summary: ReactNode;
  detailTitle: string;
  children: ReactNode;
  venue?: string;
  links?: ContributionLink[];
  heading?: ReactNode;
  ink?: string;
}

export default function Contribution({
  detailsId,
  name,
  context,
  color,
  cover,
  summary,
  detailTitle,
  children,
  venue,
  links = [],
  heading,
  ink,
}: ContributionProps) {
  // State Hooks
  const [expanded, setExpanded] = useState(false);

  // Derived/Memoized
  const theme = { "--project-color": color, "--project-ink": ink ?? "#0a5a78", "--figure-ink": ink } as CSSProperties;

  // Render
  return (
    <section
      style={theme}
      className="border-t border-[color-mix(in_srgb,currentColor_25%,transparent)] py-4 sm:py-5 lg:py-6"
    >
      {heading}
      <div
        className="
          relative grid grid-cols-[clamp(68px,23vw,106px)_minmax(0,1fr)] items-center gap-x-3 gap-y-2
          sm:grid-cols-[clamp(112px,18vw,158px)_minmax(0,1fr)] sm:gap-x-5 sm:gap-y-1.5 sm:pr-9 lg:gap-x-6
        "
      >
        <div className={links.length ? "sm:row-span-3" : "sm:row-span-2"}>{cover}</div>
        <h3 className="sm:self-end">
          <button
            type="button"
            aria-expanded={expanded}
            aria-controls={detailsId}
            className="
              group flex w-full scroll-mt-28 items-center justify-between gap-2 text-left
              after:absolute after:inset-0 after:rounded-lg
            "
            onClick={() => setExpanded((open) => !open)}
          >
            <span className={venue ? "flex flex-col gap-1" : "flex flex-col gap-x-3 gap-y-0.5 sm:flex-row sm:flex-wrap sm:items-baseline"}>
              {venue && (
                <span className="flex flex-col gap-x-2 text-[13px] font-bold leading-snug text-[var(--project-ink)] min-[480px]:flex-row min-[480px]:flex-wrap min-[480px]:items-baseline sm:text-[15px]">
                  {venue}
                  <span className="flex items-center gap-2 text-xs font-semibold text-[var(--theme-card-muted)] before:rounded-full before:bg-current min-[480px]:before:size-1 sm:text-sm">
                    {context}
                  </span>
                </span>
              )}
              <span
                className="
                  text-base min-[400px]:text-lg font-bold leading-tight tracking-tight decoration-[var(--project-color)] decoration-2
                  underline-offset-4 group-hover:underline group-aria-expanded:underline sm:text-xl lg:text-[22px]
                "
              >
                {name}
              </span>
              {!venue && <span className="text-xs font-medium leading-snug text-[var(--theme-card-muted)] sm:text-sm">{context}</span>}
            </span>
            <ChevronDown
              aria-hidden
              className="size-5 shrink-0 group-aria-expanded:rotate-180 sm:absolute sm:right-0 sm:top-1/2 sm:size-6 sm:-translate-y-1/2"
            />
          </button>
        </h3>
        <p
          className="
            col-span-full mt-1 text-pretty text-sm leading-normal text-[var(--theme-card-muted)]
            sm:col-start-2 sm:mt-0 sm:self-start sm:text-base [&_strong]:text-[var(--theme-card-ink)]
          "
        >
          {summary}
        </p>
        {links.length > 0 && (
          <div className="col-span-full -my-2 flex flex-wrap gap-x-4 sm:col-start-2 sm:self-start">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-label={link.ariaLabel}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                className={`
                  relative inline-flex min-h-11 scroll-mt-28 items-center gap-1.5
                  text-sm font-bold underline decoration-[var(--project-color)] underline-offset-4 hover:decoration-current
                  ${link.external ? "text-[var(--project-ink)] hover:decoration-2" : "decoration-2"}
                `}
              >
                {link.pdf && <FileText size={16} aria-hidden className="shrink-0" />}
                {link.label}
                {!link.pdf && <ArrowUpRight size={16} aria-hidden className="shrink-0" />}
              </Link>
            ))}
          </div>
        )}
      </div>

      <div
        id={detailsId}
        hidden={!expanded}
        className={`
          mt-5 space-y-2 border-[var(--project-color)] text-pretty text-sm leading-relaxed
          text-[var(--theme-card-muted)] sm:text-[15px] [&_strong]:text-[var(--theme-card-ink)]
          ${venue ? "sm:border-l-[3px] sm:pl-5" : "border-l-[3px] pl-4 sm:pl-5"}
        `}
      >
        <h4 className="text-base font-bold text-[var(--theme-card-ink)]">{detailTitle}</h4>
        {children}
      </div>
    </section>
  );
}
