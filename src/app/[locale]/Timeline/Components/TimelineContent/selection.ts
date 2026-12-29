import { createContext, useContext, useEffect, useState } from "react";
import { timelineData } from "../../constants";
import type { TimelineAnchor } from "../../types";

interface Selection {
  anchor: TimelineAnchor;
  expanded: boolean;
  detail: string | null;
  scrollTarget?: string;
}

const initialSelection: Selection = { anchor: "fleye", expanded: true, detail: null };

const openEntry = (anchor: TimelineAnchor): Selection => ({ ...initialSelection, anchor, scrollTarget: anchor });

export function useTimelineSelection() {
  const [selection, setSelection] = useState(initialSelection);

  useEffect(() => {
    function readFragment() {
      const anchor = timelineData.find((event) => "#" + event.anchor === window.location.hash)?.anchor;
      setSelection(anchor ? openEntry(anchor) : initialSelection);
    }

    if (window.location.hash) readFragment();
    window.addEventListener("hashchange", readFragment);
    return () => window.removeEventListener("hashchange", readFragment);
  }, []);

  useEffect(() => {
    if (!selection.scrollTarget) return;
    const target = document.getElementById(selection.scrollTarget);
    if (!target) return;
    // The previous card may have collapsed above this one, or this section was hidden.
    const top = target.getBoundingClientRect().top;
    if (top < 100 || top > window.innerHeight / 2) target.scrollIntoView({ block: "start" });
  }, [selection]);

  function select(anchor: TimelineAnchor) {
    if (window.location.hash !== "#" + anchor) {
      window.history.pushState(null, "", "#" + anchor);
    }
    setSelection(openEntry(anchor));
  }

  function toggleCard(anchor: TimelineAnchor) {
    if (selection.anchor === anchor && selection.expanded) {
      setSelection({ anchor, expanded: false, detail: null });
    } else {
      select(anchor);
    }
  }

  function toggleDetail(id: string) {
    const detail = selection.detail === id ? null : id;
    setSelection({ ...selection, detail, scrollTarget: detail ? detail + "-toggle" : undefined });
  }

  return { selection, select, toggleCard, toggleDetail };
}

export const TimelineContext = createContext<ReturnType<typeof useTimelineSelection> | null>(null);

export function useTimeline() {
  const timeline = useContext(TimelineContext);
  if (!timeline) throw new Error("Timeline controls require TimelineContext");
  return timeline;
}
