import { CarInsuranceLayout } from "./CarInsuranceLayout";
import { DefaultLayout } from "./DefaultLayout";

export const layouts = {
  "car-insurance": CarInsuranceLayout,
  "default": DefaultLayout,
} as const;

export type LayoutKey = keyof typeof layouts;
