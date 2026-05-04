"use client";

import { use } from "react";
import {
  CalculationContext,
  type CalculationContextValue,
} from "./calculation-context";

export function useCalculationContext(): CalculationContextValue {
  const ctx = use(CalculationContext);
  if (!ctx) {
    throw new Error(
      "useCalculationContext must be used within a CalculationProvider",
    );
  }
  return ctx;
}
