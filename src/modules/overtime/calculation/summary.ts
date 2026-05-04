import type { Segment, SummaryMetrics } from "./types";

export function summarise(segments: Segment[]): SummaryMetrics {
  let totalHours = 0;
  let extraHours = 0;
  let nightHours = 0;
  let totalValue = 0;

  const hoursByType: Record<string, number> = {};
  const valueByType: Record<string, number> = {};

  for (const seg of segments) {
    totalHours += seg.hours;
    totalValue += seg.value;

    hoursByType[seg.type] = (hoursByType[seg.type] ?? 0) + seg.hours;
    valueByType[seg.type] = (valueByType[seg.type] ?? 0) + seg.value;

    if (seg.type.startsWith("overtime")) {
      extraHours += seg.hours;
    }

    if (seg.type.includes("Nighttime") || seg.type === "nighttime") {
      nightHours += seg.hours;
    }
  }

  return {
    totalHours,
    extraHours,
    nightHours,
    totalValue,
    hoursByType,
    valueByType,
  };
}
