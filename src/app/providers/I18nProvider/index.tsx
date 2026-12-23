"use client";

import { useState } from "react";
import { I18nextProvider } from "react-i18next";
import { createTranslationInstance } from "./utils";
import type { I18nProviderProps } from "./types";

const I18nProvider = ({ children, locale }: I18nProviderProps) => {
  // State Hooks
  const [instance] = useState(() => createTranslationInstance(locale));

  // Render
  return <I18nextProvider i18n={instance}>{children}</I18nextProvider>;
};

export default I18nProvider;
