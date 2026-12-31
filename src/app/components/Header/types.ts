import type { CSSProperties } from "react";

export interface HeaderProps {
  className?: string;
  style?: CSSProperties;
}

export interface NavLink {
  href: string;
  labelKey:
    | "common.navigation.home"
    | "common.navigation.projects"
    | "common.navigation.experience"
    | "common.navigation.contact";
}

export interface NavigationItem {
  href: string;
  label: string;
  current?: "page" | "location";
}
