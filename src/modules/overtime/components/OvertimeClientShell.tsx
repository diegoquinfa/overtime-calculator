"use client";

import type { ReactNode } from "react";
import { CalculationProvider } from "@/modules/overtime/providers/calculation-provider";

export function OvertimeClientShell({ children }: { children: ReactNode }) {
  return <CalculationProvider>{children}</CalculationProvider>;
}
