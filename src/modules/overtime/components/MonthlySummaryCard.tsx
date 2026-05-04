"use client";

import { TrendingUp } from "lucide-react";
import { useTranslations } from "next-intl";
import {
  formatHours,
  SEGMENT_TONES,
} from "@/modules/overtime/calculation/segment-labels";
import { useCalculationContext } from "@/modules/overtime/providers/use-calculation-context";
import { formatCurrency } from "@/modules/shared/utils/formatCurrency";

const TONE_STYLES: Record<string, { bg: string; color: string }> = {
  neutral: { bg: "var(--secondary)", color: "var(--text-secondary)" },
  brand: { bg: "var(--brand-tint-strong)", color: "var(--brand-soft)" },
  warning: { bg: "var(--warning-bg)", color: "var(--warning)" },
  error: { bg: "var(--error-bg)", color: "var(--error)" },
};

export function MonthlySummaryCard() {
  const t = useTranslations("overtime");
  const { segments, summary, hourlyRate, currency } = useCalculationContext();

  const segmentTypes = Array.from(new Set(segments.map((s) => s.type)));

  const breakdown = segmentTypes
    .filter((t) => (summary.hoursByType[t] ?? 0) > 0.001)
    .sort(
      (a, b) => (summary.valueByType[b] ?? 0) - (summary.valueByType[a] ?? 0),
    );

  const dayCount = new Set(segments.map((s) => s.date)).size;

  return (
    <section
      aria-labelledby="summary-heading"
      className="bg-card overflow-hidden"
    >
      <div className="p-5 md:p-6">
        <div className="flex items-center gap-2 mb-5">
          <div
            className="flex h-7 w-7 items-center justify-center rounded-none"
            style={{ background: "var(--brand-tint)" }}
          >
            <TrendingUp
              className="size-3.5 text-brand-soft"
              strokeWidth={1.5}
            />
          </div>
          <h2 id="summary-heading" className="text-subheading">
            {t("monthlySummary.heading")}
          </h2>
        </div>

        <div className="bg-secondary p-5">
          <span className="text-label block mb-2">
            {t("monthlySummary.totalToPay")}
          </span>
          <div className="font-mono text-[28px] md:text-[32px] font-semibold text-brand-soft leading-none tabular-nums break-all">
            {formatCurrency(summary.totalValue, currency)}
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="font-mono text-[14px] text-text-primary tabular-nums">
              {formatHours(summary.totalHours)}
            </span>
            <span className="text-[12px] text-text-tertiary">
              {t("monthlySummary.workedTotal")}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 mt-3">
          <div className="bg-secondary p-4">
            <span className="text-label block mb-1.5">
              {t("monthlySummary.hourlyRate")}
            </span>
            <span className="font-mono text-[15px] font-medium text-text-primary tabular-nums">
              {formatCurrency(hourlyRate, currency)}
            </span>
          </div>
          <div className="bg-secondary p-4">
            <span className="text-label block mb-1.5">
              {t("monthlySummary.days")}
            </span>
            <span className="font-mono text-[15px] font-medium text-text-primary tabular-nums">
              {dayCount}
            </span>
          </div>
        </div>
      </div>

      {breakdown.length > 0 && (
        <div className="border-t border-border px-5 md:px-6 py-5">
          <h3 className="text-label mb-3">
            {t("monthlySummary.breakdownByType")}
          </h3>
          <ul className="flex flex-col gap-2.5">
            {breakdown.map((typeId) => {
              const tone = SEGMENT_TONES[typeId];
              const style = TONE_STYLES[tone];
              const hours = summary.hoursByType[typeId] ?? 0;
              const value = summary.valueByType[typeId] ?? 0;
              return (
                <li
                  key={typeId}
                  className="flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className="inline-flex items-center rounded-none px-2 py-[2px] text-[11px] font-medium flex-none"
                      style={{ background: style.bg, color: style.color }}
                    >
                      {t(`segmentLabels.${typeId}`)}
                    </span>
                    <span className="font-mono text-[12px] text-text-tertiary tabular-nums">
                      {formatHours(hours)}
                    </span>
                  </div>
                  <span className="font-mono text-[13px] text-text-primary tabular-nums">
                    {formatCurrency(value, currency)}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </section>
  );
}
