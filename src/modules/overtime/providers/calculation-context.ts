import { createContext } from "react";
import type { Segment, SummaryMetrics } from "../calculation/types";

export interface LimitWarning {
  date: string;
  label: string;
  hours: number;
}

export interface CalculationContextValue {
  segments: Segment[];
  summary: SummaryMetrics;
  hourlyRate: number;
  warnings: LimitWarning[];
  currency: string;
}

export const CalculationContext = createContext<CalculationContextValue | null>(
  null,
);
