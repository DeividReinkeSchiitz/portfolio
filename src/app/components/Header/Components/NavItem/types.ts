import type { NavigationItem } from "../../types";

export interface NavItemProps extends NavigationItem {
  index: number;
  onNavigate?: () => void;
}
