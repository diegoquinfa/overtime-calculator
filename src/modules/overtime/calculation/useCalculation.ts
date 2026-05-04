"use client";

import { useDebouncedValue } from "@tanstack/react-pacer";
import { getDay, getISOWeek, parse } from "date-fns";
import Holidays from "date-holidays";
import { useMemo } from "react";
import { useConfigStore } from "@/modules/overtime/stores/config-store";
import type { DayType } from "@/modules/overtime/stores/turns-store";
import { useTurnsStore } from "@/modules/overtime/stores/turns-store";
import { resolveCountryCode } from "@/modules/shared/utils/resolve-country";
import { calcSegments } from "./segment";
import { summarise } from "./summary";
import type { CalcInput, Segment, SummaryMetrics } from "./types";

function timeStrToMinutes(t: string): number {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
}

function resolveEffectiveDayType(
  date: string,
  dayType: DayType,
  country: string,
): boolean {
  if (!date) return false;

  if (dayType === "sunday" || dayType === "holiday") return true;
  if (dayType === "ordinary") return false;

  const d = new Date(`${date}T12:00:00`);
  if (getDay(d) === 0) return true;

  const cc = resolveCountryCode(country);
  const hd = new Holidays(cc);
  const holidays = hd.isHoliday(d);
  return !!(holidays && holidays.length > 0);
}

interface CalcResult {
  segments: Segment[];
  summary: SummaryMetrics;
  hourlyRate: number;
}

export function useCalculation(): CalcResult {
  const turns = useTurnsStore((s) => s.turns);
  const config = useConfigStore((s) => s);

  const raw = useMemo(() => {
    const { daytimeStart, daytimeEnd, dailyHours, weeklyHours, monthlyHours } =
      config.schedule;
    const { baseSalary, surcharges, country } = config;

    const hourlyRate = monthlyHours > 0 ? baseSalary / monthlyHours : 0;

    const validTurns = turns
      .filter((t) => t.date && t.start && t.end)
      .sort((a, b) => {
        const d = a.date.localeCompare(b.date);
        if (d !== 0) return d;
        return a.start.localeCompare(b.start);
      });

    // Group ordered turns by date
    const turnsByDate = new Map<string, typeof validTurns>();
    for (const t of validTurns) {
      const arr = turnsByDate.get(t.date);
      if (arr) {
        arr.push(t);
      } else {
        turnsByDate.set(t.date, [t]);
      }
    }

    const sortedDates = [...turnsByDate.keys()].sort();
    const weekOrdinary = new Map<number, number>(); // weekNum -> ordinary minutes Mon-Fri

    const allSegments: Segment[] = [];

    for (const dateStr of sortedDates) {
      const dayTurns = turnsByDate.get(dateStr);
      if (!dayTurns) continue;

      const d = parse(dateStr, "yyyy-MM-dd", new Date());
      const dow = getDay(d); // 0=Sun, 1=Mon, …, 6=Sat
      const week = getISOWeek(d);
      const isSpecialDay = resolveEffectiveDayType(
        dateStr,
        dayTurns[0].dayType,
        country,
      );
      const isSaturday = dow === 6;

      // Sort turns within same date by start time
      dayTurns.sort((a, b) => a.start.localeCompare(b.start));

      let alreadyDayWorked = 0;

      for (const turn of dayTurns) {
        const weeklyAcc = (() => {
          if (isSaturday) {
            return (weekOrdinary.get(week) ?? 0) / 60;
          }
          if (isSpecialDay) {
            return (weekOrdinary.get(week) ?? 0) / 60;
          }
          return 0;
        })();

        const input: CalcInput = {
          date: turn.date,
          start: turn.start,
          end: turn.end,
          isSpecialDay,
          isSaturday,
          hourlyRate,
          daytimeStartMinutes: timeStrToMinutes(daytimeStart),
          daytimeEndMinutes: timeStrToMinutes(daytimeEnd),
          breakMinutes: turn.breakMinutes,
          dailyHours,
          weeklyHours,
          alreadyWorkedMinutes: alreadyDayWorked,
          weeklyAccumulatedHours: weeklyAcc,
          surcharges,
        };

        const turnSegments = calcSegments(input);
        allSegments.push(...turnSegments);

        // Update daily accumulation
        for (const seg of turnSegments) {
          alreadyDayWorked += seg.hours * 60;
        }

        // Update weekly ordinary accumulation (Mon-Fri, non-special days)
        if (dow >= 1 && dow <= 5 && !isSpecialDay) {
          let ordinaryMinutes = 0;
          for (const seg of turnSegments) {
            if (seg.type === "ordinary" || seg.type === "nighttime") {
              ordinaryMinutes += seg.hours * 60;
            }
          }
          weekOrdinary.set(
            week,
            (weekOrdinary.get(week) ?? 0) + ordinaryMinutes,
          );
        }
      }
    }

    const summary = summarise(allSegments);

    return { segments: allSegments, summary, hourlyRate };
  }, [turns, config]);

  const [result] = useDebouncedValue(raw, { wait: 300 });

  return result;
}
