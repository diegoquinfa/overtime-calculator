"use client";

import { Wallet } from "lucide-react";
import { useTranslations } from "next-intl";
import { useConfigStore } from "@/modules/overtime/stores/config-store";
import { formatCurrency } from "@/modules/shared/utils/formatCurrency";
import { CurrencyInput } from "@/modules/ui/components/currency-input";

export function SalaryCard() {
  const t = useTranslations("overtime");
  const baseSalary = useConfigStore((s) => s.baseSalary);
  const monthlyHours = useConfigStore((s) => s.schedule.monthlyHours);
  const currency = useConfigStore((s) => s.currency);
  const setSalary = useConfigStore((s) => s.setSalary);

  const hourlyRate = monthlyHours > 0 ? baseSalary / monthlyHours : 0;

  return (
    <section className="bg-card p-5 md:p-6" aria-labelledby="salary-heading">
      <div className="mb-5 flex items-center gap-2">
        <div
          className="flex h-7 w-7 items-center justify-center rounded-none"
          style={{ background: "var(--brand-tint)" }}
        >
          <Wallet className="size-3.5 text-brand-soft" strokeWidth={1.5} />
        </div>
        <h2 id="salary-heading" className="text-subheading">
          {t("salary.heading")}
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-4">
        <div>
          <label htmlFor="salary" className="text-label mb-2 block">
            {t("salary.baseSalary")}
          </label>
          <CurrencyInput
            id="salary"
            value={baseSalary}
            onChange={setSalary}
            currency={currency}
            className="w-full tabular-nums font-mono text-[15px] h-9"
          />
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between bg-secondary px-4 py-3">
        <span className="text-label">{t("salary.ordinaryHourlyRate")}</span>
        <span className="font-mono text-[18px] font-medium tabular-nums text-brand-soft">
          {formatCurrency(hourlyRate, currency)}
        </span>
      </div>
    </section>
  );
}
