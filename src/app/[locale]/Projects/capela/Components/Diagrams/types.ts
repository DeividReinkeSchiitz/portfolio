import type { ReactNode } from "react";
import type copy from "../../locales/pt.json";

export type QueryCopy = typeof copy.performance.query;
export type DismissCopy = typeof copy.performance.dismiss;
export type PreviewCopy = typeof copy.pages.preview;
export type QueueCopy = typeof copy.plan.queue;
export type PublicationCopy = typeof copy.architecture.publication.flow;

export interface ComparisonProps {
  id?: string;
  labels: { label: string; first: string; second: string };
  children: (second: boolean) => ReactNode;
  defaultSecond?: boolean;
}
