import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight, FileText, Minus, Plus } from "lucide-react";
import { useTimeline } from "../TimelineContent/selection";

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
  preview?: ReactNode;
  summary: ReactNode;
  detailTitle: string;
  children: ReactNode;
  venue?: string;
  links?: ContributionLink[];
  heading?: ReactNode;
  ink?: string;
}

export default function Contribution({
  detailsId, name, context, color, cover, preview, summary, detailTitle, children, venue, links = [], heading, ink,
}: ContributionProps) {
  const { selection, toggleDetail } = useTimeline();
  const expanded = selection.detail === detailsId;
  const theme = { "--project-color": color, "--project-ink": ink ?? "#0a5a78", "--figure-ink": ink } as CSSProperties;
  const ToggleIcon = expanded ? Minus : Plus;

  return (
    <section style={theme} className="border-[var(--rule)] [&+section]:border-t">
      <h3>
        <button
          type="button"
          aria-expanded={expanded}
          id={`${detailsId}-toggle`}
          aria-controls={detailsId}
          className="
            group grid min-h-[58px] w-full scroll-mt-28 grid-cols-[36px_minmax(0,1fr)_auto]
            items-center gap-2.5 py-2 text-left sm:gap-3
          "
          onClick={() => toggleDetail(detailsId)}
        >
          <span className="block">{cover}</span>
          <span className={`grid items-baseline gap-x-3 ${venue ? "" : "min-[860px]:grid-cols-[minmax(72px,auto)_1fr]"}`}>
            <span className="text-sm font-extrabold leading-snug underline-offset-4 group-hover:underline">{name}</span>
            <span className="text-[13px] font-medium leading-snug text-[var(--theme-card-muted)]">
              {venue && <>{venue} · </>}{context}
            </span>
          </span>
          <ToggleIcon size={17} aria-hidden />
        </button>
      </h3>
      <div
        id={detailsId}
        hidden={!expanded}
        className="space-y-2 pb-4 pt-1 text-pretty text-[14px] font-medium leading-relaxed text-[var(--theme-card-muted)] [&_strong]:text-[var(--theme-card-ink)]"
      >
        {heading}
        {preview && <div className="mx-auto mb-3 w-40 md:float-right md:ml-5">{preview}</div>}
        <p>{summary}</p>
        <h4 className="font-extrabold leading-snug text-[var(--theme-card-ink)]">{detailTitle}</h4>
        {children}
        {links.length > 0 && (
          <div className="flex flex-wrap gap-x-4">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-label={link.ariaLabel}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                className="
                  inline-flex min-h-11 scroll-mt-28 items-center gap-1.5 text-sm font-bold text-[var(--project-ink)]
                  underline decoration-[var(--project-color)] underline-offset-4 hover:decoration-2
                "
              >
                {link.pdf && <FileText size={16} aria-hidden className="shrink-0" />}
                {link.label}
                {!link.pdf && <ArrowUpRight size={16} aria-hidden className="shrink-0" />}
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
