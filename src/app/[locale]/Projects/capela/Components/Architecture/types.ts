import type { LucideIcon } from "lucide-react";
import type portuguese from "../../locales/pt.json";

export type ArchitectureCopy = typeof portuguese.architecture.map;
export type Scenario = "send" | "done" | "failure";

export interface NodeProps {
  service: string;
  action: string;
  icon: LucideIcon;
  kind: "client" | "compute" | "api" | "data" | "message" | "clock";
  state?: "normal" | "halt" | "failure" | "skipped";
  incoming?: "sync" | "async";
  retry?: string;
}
