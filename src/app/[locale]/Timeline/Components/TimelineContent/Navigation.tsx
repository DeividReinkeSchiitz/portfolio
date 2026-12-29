import { useTranslation } from "@/services/i18n";
import type { TimelineEvent } from "../../types";
import { markers, sectionIcons, sections } from "./markers";
import { useTimeline } from "./selection";

interface NavigationProps {
  events: TimelineEvent[];
  section: TimelineEvent["section"];
}

export default function Navigation({ events, section }: NavigationProps) {
  const { t } = useTranslation();
  const { selection, select } = useTimeline();

  return (
    <nav aria-label={t("timeline.page.navigation")} className="sm:sticky sm:top-28 sm:self-start">
      <div className="mb-[18px] flex justify-around border-b border-[color-mix(in_srgb,currentColor_25%,transparent)] sm:hidden">
        {sections.map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={section === key}
            aria-controls={`timeline-${key}`}
            onClick={() => select(events.find((event) => event.section === key)!.anchor)}
            className="
              relative min-h-11 text-[clamp(12px,3.55vw,14px)] font-semibold aria-pressed:font-extrabold
              aria-pressed:after:absolute aria-pressed:after:inset-x-0 aria-pressed:after:-bottom-0.5
              aria-pressed:after:h-1 aria-pressed:after:rounded-full aria-pressed:after:bg-[var(--theme-page-accent)]
            "
          >
            {t(`timeline.page.${key}`)}
          </button>
        ))}
      </div>
      <div className="hidden gap-6 pt-2 sm:grid">
        {sections.map((key) => {
          const Icon = sectionIcons[key];
          const entries = events.filter((event) => event.section === key);
          const activeIndex = entries.findIndex((event) => event.anchor === selection.anchor);

          return (
            <div key={key}>
              <h2 className="mb-2 flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest">
                <Icon size={18} aria-hidden />{t(`timeline.page.${key}`)}
              </h2>
              <ol>
                {entries.map(({ anchor, year }, index) => {
                  const active = index === activeIndex;
                  return (
                    <li key={anchor} className={`relative ${markers[anchor].tint}`}>
                      {index > 0 && (
                        <span aria-hidden className={`absolute -top-1/2 left-2 h-full w-0.5 ${index <= activeIndex
                          ? "bg-[var(--theme-page-accent)]" : "bg-[var(--theme-muted)] opacity-30"}`} />
                      )}
                      <a
                        href={`#${anchor}`}
                        aria-current={active ? "step" : undefined}
                        onClick={(event) => {
                          if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
                          event.preventDefault();
                          select(anchor);
                        }}
                        className="
                          group relative grid min-h-10 grid-cols-[18px_auto_1fr] items-center gap-2
                          text-[13px] font-semibold text-[var(--theme-muted)] lg:gap-2.5 lg:text-sm [@media(pointer:coarse)]:min-h-11
                        "
                      >
                        <span className={`z-10 justify-self-center rounded-full ${active
                          ? "size-4 border-2 border-[var(--theme-border)] bg-[var(--marker)] shadow-[1.5px_1.5px_0_var(--theme-shadow)]"
                          : "size-2.5 border-[1.5px] border-current bg-[var(--theme-page)]"}`} />
                        <time className="text-xs tabular-nums">{year.match(/\d{4}/)?.[0]}</time>
                        <span className={`underline-offset-4 group-hover:underline ${active
                          ? "font-extrabold text-[var(--theme-ink)] underline decoration-[var(--theme-page-accent)] decoration-[3px]" : ""}`}>
                          {t(`timeline.page.entries.${anchor}.short`)}
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ol>
            </div>
          );
        })}
      </div>
    </nav>
  );
}
