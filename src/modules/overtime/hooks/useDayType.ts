"use client";

import { getDay } from "date-fns";
import Holidays from "date-holidays";
import { useMemo } from "react";
import { useConfigStore } from "@/modules/overtime/stores/config-store";
import { resolveCountryCode } from "@/modules/shared/utils/resolve-country";

export type DetectedDayType = "ordinary" | "sunday" | "holiday";

const holidayCache = new Map<string, Holidays>();

function getHolidaysInstance(country: string): Holidays {
  const cached = holidayCache.get(country);
  if (cached) return cached;

  const instance = new Holidays(country);
  holidayCache.set(country, instance);
  return instance;
}

export function useDayType(date: string): DetectedDayType | null {
  const country = useConfigStore((s) => s.country);

  return useMemo(() => {
    if (!date) return null;

    const d = new Date(`${date}T12:00:00`);

    if (getDay(d) === 0) return "sunday";

    const countryCode = resolveCountryCode(country);
    const hd = getHolidaysInstance(countryCode);
    const holidays = hd.isHoliday(d);

    if (holidays && holidays.length > 0) return "holiday";

    return "ordinary";
  }, [date, country]);
}
