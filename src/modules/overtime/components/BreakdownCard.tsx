"use client";

import {
  createColumnHelper,
  type ExpandedState,
  flexRender,
  type GroupingState,
  getCoreRowModel,
  getExpandedRowModel,
  getGroupedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { BarChart3 } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Fragment, useMemo, useRef, useState } from "react";
import {
  formatHours,
  SEGMENT_BADGE_VARIANT,
} from "@/modules/overtime/calculation/segment-labels";
import type { Segment } from "@/modules/overtime/calculation/types";
import { useCalculationContext } from "@/modules/overtime/providers/use-calculation-context";
import { formatCurrency } from "@/modules/shared/utils/formatCurrency";
import { Badge } from "@/modules/ui/components/badge";
import { cn } from "@/modules/ui/lib/utils";

const columnHelper = createColumnHelper<Segment>();

function formatDateLabel(dateStr: string, locale: string): string {
  const d = new Date(`${dateStr}T12:00:00`);
  return new Intl.DateTimeFormat(locale, {
    weekday: "short",
    day: "numeric",
    month: "short",
  }).format(d);
}

export function BreakdownCard() {
  const locale = useLocale();
  const t = useTranslations("overtime");
  const tRef = useRef(t);
  tRef.current = t;
  const { segments, currency } = useCalculationContext();

  const dailyTotals = useMemo(() => {
    const map = new Map<string, { hours: number; value: number }>();
    for (const seg of segments) {
      const d = map.get(seg.date) ?? { hours: 0, value: 0 };
      d.hours += seg.hours;
      d.value += seg.value;
      map.set(seg.date, d);
    }
    return map;
  }, [segments]);

  const columns = useMemo(
    () => [
      columnHelper.accessor("date", {
        header: () => tRef.current("breakdown.columns.date"),
        enableHiding: true,
      }),
      columnHelper.accessor("start", {
        header: () => tRef.current("breakdown.columns.segment"),
        cell: ({ row }) => (
          <span className="font-mono tabular-nums text-muted-foreground">
            {row.original.start}–{row.original.end}
          </span>
        ),
      }),
      columnHelper.accessor("type", {
        header: () => tRef.current("breakdown.columns.type"),
        cell: ({ getValue }) => {
          const type = getValue();
          return (
            <Badge
              variant={SEGMENT_BADGE_VARIANT[type]}
              className="rounded-none text-[12px]"
            >
              {tRef.current(`segmentLabels.${type}`)}
            </Badge>
          );
        },
      }),
      columnHelper.accessor("hours", {
        header: () => tRef.current("breakdown.columns.hours"),
        cell: ({ getValue }) => (
          <span className="font-mono tabular-nums">
            {formatHours(getValue())}
          </span>
        ),
      }),
      columnHelper.accessor("surcharge", {
        header: () => tRef.current("breakdown.columns.surcharge"),
        cell: ({ getValue }) => (
          <span className="font-mono tabular-nums text-muted-foreground">
            {Math.round(getValue() * 100)}%
          </span>
        ),
      }),
      columnHelper.accessor("value", {
        header: () => tRef.current("breakdown.columns.value"),
        cell: ({ getValue }) => (
          <span className="font-mono tabular-nums">
            {formatCurrency(getValue(), currency)}
          </span>
        ),
      }),
    ],
    [currency],
  );

  const [grouping] = useState<GroupingState>(["date"]);
  const [expanded, setExpanded] = useState<ExpandedState>(true);

  const table = useReactTable({
    data: segments,
    columns,
    state: { grouping, expanded, columnVisibility: { date: false } },
    onExpandedChange: setExpanded,
    getCoreRowModel: getCoreRowModel(),
    getGroupedRowModel: getGroupedRowModel(),
    getExpandedRowModel: getExpandedRowModel(),
  });

  if (segments.length === 0) {
    return (
      <section
        className="bg-card p-5 md:p-6"
        aria-labelledby="breakdown-heading"
      >
        <div className="mb-5 flex items-center gap-2">
          <div
            className="flex h-7 w-7 items-center justify-center rounded-none"
            style={{ background: "var(--brand-tint)" }}
          >
            <BarChart3 className="size-3.5 text-brand-soft" strokeWidth={1.5} />
          </div>
          <h2 id="breakdown-heading" className="text-subheading">
            {t("breakdown.heading")}
          </h2>
        </div>
        <p className="text-[13px] text-muted-foreground">
          {t("breakdown.empty")}
        </p>
      </section>
    );
  }

  return (
    <section className="bg-card p-5 md:p-6" aria-labelledby="breakdown-heading">
      <div className="mb-5 flex items-center gap-2">
        <div
          className="flex h-7 w-7 items-center justify-center rounded-none"
          style={{ background: "var(--brand-tint)" }}
        >
          <BarChart3 className="size-3.5 text-brand-soft" strokeWidth={1.5} />
        </div>
        <h2 id="breakdown-heading" className="text-subheading">
          {t("breakdown.heading")}
        </h2>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-[14px]">
          <thead>
            <tr className="border-b border-border text-left text-[12px] font-medium uppercase tracking-wider text-muted-foreground">
              {table.getHeaderGroups().map((headerGroup) =>
                headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    className="px-3 py-2.5 font-medium first:pl-4 last:pr-4"
                  >
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext(),
                        )}
                  </th>
                )),
              )}
            </tr>
          </thead>
          <tbody>
            {table.getGroupedRowModel().rows.map((row, idx) => {
              const date = row.groupingValue as string;
              const totals = dailyTotals.get(date) ?? { hours: 0, value: 0 };
              const isFirst = idx === 0;

              return (
                <Fragment key={row.id}>
                  <tr>
                    <td
                      colSpan={columns.length}
                      className={cn(
                        "px-4 py-2.5 text-[15px] font-medium",
                        !isFirst && "border-t-2 border-border pt-4",
                      )}
                    >
                      {formatDateLabel(date, locale)}
                    </td>
                  </tr>

                  {row.subRows.map((leafRow) => (
                    <tr
                      key={leafRow.id}
                      className="border-b border-border hover:bg-muted/30 transition-colors"
                    >
                      {leafRow.getVisibleCells().map((cell) => (
                        <td
                          key={cell.id}
                          className="px-3 py-2 first:pl-4 last:pr-4"
                        >
                          {flexRender(
                            cell.column.columnDef.cell,
                            cell.getContext(),
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}

                  <tr className="border-t border-border">
                    <td colSpan={columns.length} className="px-4 py-2.5">
                      <div className="flex items-center justify-between">
                        <span className="text-[13px] text-muted-foreground">
                          {t("breakdown.total")}{" "}
                          <span className="font-mono font-semibold text-foreground">
                            {formatHours(totals.hours)}
                          </span>
                        </span>
                        <span className="flex items-center gap-3 text-[12px] font-medium uppercase tracking-wider text-muted-foreground">
                          {t("breakdown.subtotal")}{" "}
                          <span className="font-mono text-[15px] font-semibold text-primary">
                            {formatCurrency(totals.value, currency)}
                          </span>
                        </span>
                      </div>
                    </td>
                  </tr>
                </Fragment>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
