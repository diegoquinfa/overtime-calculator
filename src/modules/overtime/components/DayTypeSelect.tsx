"use client";

import { useTranslations } from "next-intl";
import { useEffect, useRef } from "react";
import { useDayType } from "@/modules/overtime/hooks/useDayType";
import type { DayType } from "@/modules/overtime/stores/turns-store";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/modules/ui/components/select";
import { cn } from "@/modules/ui/lib/utils";

const BADGE_CLASSES: Record<string, string> = {
  ordinary: "bg-muted text-muted-foreground",
  sunday: "bg-orange-500/10 text-orange-500",
  holiday: "bg-blue-500/10 text-blue-500",
};

function getDayTypeKey(type: DayType): string {
  return type === "auto" ? "auto" : type;
}

interface DayTypeSelectProps {
  value: DayType;
  date: string;
  onChange: (value: DayType) => void;
  className?: string;
}

export function DayTypeSelect({
  value,
  date,
  onChange,
  className,
}: DayTypeSelectProps) {
  const t = useTranslations("overtime");
  const detected = useDayType(date);

  const effectiveType = value === "auto" && detected ? detected : value;
  const badgeClass =
    effectiveType === "auto" ? "" : (BADGE_CLASSES[effectiveType] ?? "");

  const showBadge = value === "auto" && detected && detected !== "ordinary";
  const showDetected = value === "auto" && detected;

  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

  useEffect(() => {
    if (value === "sunday" && detected !== "sunday") {
      onChangeRef.current("auto");
    }
  }, [value, detected]);

  const isSunday = detected === "sunday";

  return (
    <div className={cn("flex items-center gap-1.5 h-9", className)}>
      <Select value={value} onValueChange={(v) => v && onChange(v as DayType)}>
        <SelectTrigger
          size="sm"
          className={cn(
            "h-9! w-full  bg-input! text-[13px] font-mono tabular-nums",
            showBadge && badgeClass,
          )}
        >
          <SelectValue>
            {showDetected
              ? t(`dayTypes.${getDayTypeKey(detected)}`)
              : t(`dayTypes.${getDayTypeKey(value)}`)}
          </SelectValue>
        </SelectTrigger>
        <SelectContent className="rounded-none border-border">
          <SelectGroup>
            <SelectItem value="auto">
              {t("dayTypes.auto")}
              {date && detected && (
                <span className="ml-2 text-[11px] text-muted-foreground">
                  ({t(`dayTypes.${getDayTypeKey(detected)}`)})
                </span>
              )}
            </SelectItem>
            <SelectItem value="ordinary">{t("dayTypes.ordinary")}</SelectItem>
            {isSunday && (
              <SelectItem value="sunday">{t("dayTypes.sunday")}</SelectItem>
            )}
            <SelectItem value="holiday">{t("dayTypes.holiday")}</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
}
