import { Moon, Sun } from "lucide-react";
import type { ThemeOption } from "./types";

export const THEME_OPTIONS: readonly ThemeOption[] = [
  { value: "light", Icon: Sun },
  { value: "dark", Icon: Moon },
];
