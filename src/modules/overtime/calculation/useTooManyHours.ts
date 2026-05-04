"use client";

import { getISOWeek, parse } from "date-fns";
import { useMemo } from "react";
import type { Segment } from "./types";

export interface LimitWarning {
  date: string;
  label: string;
  hours: number;
}

const MAX_EXTRA_PER_DAY = 2;
const MAX_EXTRA_PER_WEEK = 12;

export function useTooManyHours(segments: Segment[]): LimitWarning[] {
  return useMemo(() => {
    const warnings: LimitWarning[] = [];

    const extraByDate = new Map<string, number>();
    const extraByWeek = new Map<number, number>();

    for (const seg of segments) {
      if (
        seg.type === "overtimeDaytime" ||
        seg.type === "overtimeNighttime" ||
        seg.type === "overtimeSunday" ||
        seg.type === "overtimeSundayNighttime"
      ) {
        extraByDate.set(seg.date, (extraByDate.get(seg.date) ?? 0) + seg.hours);

        const d = parse(seg.date, "yyyy-MM-dd", new Date());
        const week = getISOWeek(d);
        extraByWeek.set(week, (extraByWeek.get(week) ?? 0) + seg.hours);
      }
    }

    for (const [date, hours] of extraByDate) {
      if (hours > MAX_EXTRA_PER_DAY) {
        warnings.push({
          date,
          label: `Día ${date}: ${hours.toFixed(1)}h extra (límite ${MAX_EXTRA_PER_DAY}h)`,
          hours,
        });
      }
    }

    for (const [week, hours] of extraByWeek) {
      if (hours > MAX_EXTRA_PER_WEEK) {
        warnings.push({
          date: `semana ${week}`,
          label: `Semana ${week}: ${hours.toFixed(1)}h extra (límite ${MAX_EXTRA_PER_WEEK}h)`,
          hours,
        });
      }
    }

    return warnings;
  }, [segments]);
}
