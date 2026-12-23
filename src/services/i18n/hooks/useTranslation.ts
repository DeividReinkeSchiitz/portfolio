"use client";

import { useTranslation as useReactTranslation } from "react-i18next";

export const useTranslation = () =>
  useReactTranslation<"translation", undefined>("translation");
