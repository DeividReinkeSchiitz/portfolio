import type { ReactNode } from "react";
import type portuguese from "../../locales/pt.json";

export type ArchitectureCopy = typeof portuguese.architecture.map;
export type Scenario = "send" | "done" | "failure";

export interface NodeProps {
  service: string;
  action: string;
  icon: ReactNode;
  state?: "normal" | "halt" | "failure";
  skipped?: string;
  incoming?: "sync" | "async";
  retry?: string;
}
