"use client";

import { Check, Link2 } from "lucide-react";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { useTranslation } from "@/services/i18n";

export default function DemoTitle({ title }: { title: string }) {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);
  const reset = useRef<number | undefined>(undefined);
  const label = t("projects.study.copy", { title });

  useEffect(() => () => window.clearTimeout(reset.current), []);

  async function copyLink(event: MouseEvent<HTMLButtonElement>) {
    const id = event.currentTarget.closest("figure")?.id;
    if (!id) return;

    // Share only the localized path and the demo anchor, without referral parameters.
    const url = new URL(window.location.pathname, window.location.origin);
    url.hash = id;
    try {
      await navigator.clipboard.writeText(url.href);
      setCopied(true);
      window.clearTimeout(reset.current);
      reset.current = window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.prompt(t("projects.study.manualCopy"), url.href);
    }
  }

  return (
    <h2 className="flex items-center gap-2">
      {title}
      <button
        type="button"
        aria-label={label}
        title={label}
        onClick={copyLink}
        className="relative grid size-10 shrink-0 place-items-center rounded-lg hover:bg-[var(--sheet)]"
      >
        {copied ? <Check size={20} aria-hidden /> : <Link2 size={20} aria-hidden />}
        <span role="status" className="sr-only">{copied && t("projects.study.copied")}</span>
      </button>
    </h2>
  );
}
