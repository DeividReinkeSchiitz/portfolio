import type { ReactNode } from "react";
import type { LocaleRouteProps } from "@/services/i18n/types";

export interface LocaleLayoutProps extends LocaleRouteProps {
  children: ReactNode;
}
