import type { ComponentType } from "react";
import type { Locale } from "@/lib/i18n";
import { DigitsLab } from "./digits-lab";

/** Lab slug (lib/content/labs.ts) → the interactive component that runs it. */
export const LAB_COMPONENTS: Record<string, ComponentType<{ locale: Locale }>> = {
  chiffres: DigitsLab,
};
