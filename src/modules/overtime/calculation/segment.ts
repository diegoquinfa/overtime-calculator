import type { CalcInput, Segment, SegmentType } from "./types";

function toHHMM(min: number): string {
  const m = ((min % (24 * 60)) + 24 * 60) % (24 * 60);
  return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
}

function getSegmentType(
  isSpecialDay: boolean,
  isNight: boolean,
  isOvertime: boolean,
): SegmentType {
  if (isSpecialDay) {
    if (isNight) {
      return isOvertime ? "overtimeSundayNighttime" : "sundayNighttime";
    }
    return isOvertime ? "overtimeSunday" : "sunday";
  }

  if (isNight) {
    return isOvertime ? "overtimeNighttime" : "nighttime";
  }

  return isOvertime ? "overtimeDaytime" : "ordinary";
}

export function calcSegments(input: CalcInput): Segment[] {
  const {
    date,
    start,
    end,
    isSpecialDay,
    isSaturday,
    hourlyRate,
    daytimeStartMinutes,
    daytimeEndMinutes,
    breakMinutes,
    dailyHours,
    weeklyHours,
    alreadyWorkedMinutes,
    weeklyAccumulatedHours,
    surcharges,
  } = input;

  const [sh, sm] = start.split(":").map(Number);
  const [eh, em] = end.split(":").map(Number);

  const startMin = sh * 60 + sm;
  let endMin = eh * 60 + em;

  if (endMin <= startMin) {
    endMin += 24 * 60;
  }

  const NIGHT_START = daytimeEndMinutes;
  const NIGHT_END = daytimeStartMinutes + 24 * 60; // wraps past midnight

  const ORDINARY_MINUTES = dailyHours * 60;
  const WEEKLY_LIMIT = weeklyHours * 60;
  const remainingWeekly = Math.max(
    0,
    WEEKLY_LIMIT - weeklyAccumulatedHours * 60,
  );
  const saturdayLimit = Math.min(ORDINARY_MINUTES, remainingWeekly);

  // Calculate break window (at midpoint of the turn)
  let breakStartMin = -1;
  let breakEndMin = -1;
  const grossMinutes = endMin - startMin;

  if (breakMinutes > 0 && grossMinutes > breakMinutes) {
    const midPoint = startMin + Math.floor(grossMinutes / 2);
    breakStartMin = midPoint - Math.floor(breakMinutes / 2);
    breakEndMin = breakStartMin + breakMinutes;
  }

  const segments: Segment[] = [];
  let netWorked = alreadyWorkedMinutes;
  let cur = startMin;

  while (cur < endMin) {
    // Skip break window
    if (breakStartMin >= 0 && cur >= breakStartMin && cur < breakEndMin) {
      cur = breakEndMin;
      continue;
    }

    let next = endMin;

    // Stop at break start
    if (breakStartMin >= 0 && cur < breakStartMin && breakStartMin < next) {
      next = breakStartMin;
    }

    // Stop at daytime start (end of night window for early-morning turns)
    if (cur < daytimeStartMinutes && daytimeStartMinutes < next) {
      next = daytimeStartMinutes;
    }

    // Stop at night boundaries
    if (cur < NIGHT_START && NIGHT_START < next) {
      next = NIGHT_START;
    }
    if (cur >= NIGHT_START && cur < NIGHT_END && NIGHT_END < next) {
      next = NIGHT_END;
    }

    // Determine if current chunk is night (wrap-aware)
    const wrappedCur = cur % (24 * 60);
    const isNight =
      wrappedCur >= daytimeEndMinutes || wrappedCur < daytimeStartMinutes;

    // Split at ordinary limit boundary
    if (!isSpecialDay) {
      const limitForDay = isSaturday ? saturdayLimit : ORDINARY_MINUTES;
      const remainingOrdinary = limitForDay - netWorked;
      if (remainingOrdinary > 0 && remainingOrdinary < next - cur) {
        next = cur + remainingOrdinary;
      }
    }

    const durMin = next - cur;
    const durH = durMin / 60;

    const limitForDay = isSaturday ? saturdayLimit : ORDINARY_MINUTES;
    const isOvertime = netWorked >= limitForDay;

    const type = getSegmentType(isSpecialDay, isNight, isOvertime);
    const factor = 1 + surcharges[type];
    const value = hourlyRate * durH * factor;

    segments.push({
      date,
      start: toHHMM(cur),
      end: toHHMM(next),
      type,
      hours: durH,
      surcharge: surcharges[type],
      value,
    });

    netWorked += durMin;
    cur = next;
  }

  return segments;
}
