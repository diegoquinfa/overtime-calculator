"use client";

import { type ReactNode, useMemo } from "react";
import { useCalculation } from "../calculation/useCalculation";
import { useTooManyHours } from "../calculation/useTooManyHours";
import { useConfigStore } from "../stores/config-store";
import {
  CalculationContext,
  type CalculationContextValue,
} from "./calculation-context";

export function CalculationProvider({ children }: { children: ReactNode }) {
  const { segments, summary, hourlyRate } = useCalculation();
  const warnings = useTooManyHours(segments);
  const currency = useConfigStore((s) => s.currency);

  const value = useMemo<CalculationContextValue>(
    () => ({ segments, summary, hourlyRate, warnings, currency }),
    [segments, summary, hourlyRate, warnings, currency],
  );

  return <CalculationContext value={value}>{children}</CalculationContext>;
}
