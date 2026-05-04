import type { SegmentType } from "./types";

export const SEGMENT_TONES: Record<
  SegmentType,
  "neutral" | "brand" | "warning" | "error"
> = {
  ordinary: "neutral",
  nighttime: "brand",
  overtimeDaytime: "warning",
  overtimeNighttime: "warning",
  sunday: "brand",
  sundayNighttime: "brand",
  overtimeSunday: "error",
  overtimeSundayNighttime: "error",
};

export const SEGMENT_BADGE_VARIANT: Record<
  SegmentType,
  "default" | "secondary" | "destructive" | "outline"
> = {
  ordinary: "secondary",
  nighttime: "outline",
  overtimeDaytime: "default",
  overtimeNighttime: "default",
  sunday: "outline",
  sundayNighttime: "outline",
  overtimeSunday: "destructive",
  overtimeSundayNighttime: "destructive",
};

export function formatHours(h: number): string {
  return h % 1 === 0 ? `${h}h` : `${h.toFixed(2)}h`;
}
