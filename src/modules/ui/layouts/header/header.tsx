"use client";

import { SiGithub } from "@icons-pack/react-simple-icons";
import { Clock, Menu } from "lucide-react";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { Button } from "@/modules/ui/components/button";
import { ConfigDialog } from "@/modules/ui/components/config-dialog";
import { CountrySelector } from "@/modules/ui/components/country-selector";
import { LanguageSelect } from "@/modules/ui/components/language-select";
import { Separator } from "@/modules/ui/components/separator";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/modules/ui/components/sheet";

export const Header = () => {
  const t = useTranslations("common");
  return (
    <header className="fixed top-0 left-0 right-0 z-30 border-b border-border/80 bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-auto max-w-5xl items-center justify-between gap-4 px-4 py-3 md:px-8">
        <div className="flex items-center gap-3">
          <div
            className="flex size-9 items-center justify-center rounded-none"
            style={{ background: "var(--brand-tint-strong)" }}
            aria-hidden="true"
          >
            <Clock className="size-3.5 text-brand-soft" strokeWidth={1.5} />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-[15px] font-semibold text-foreground tracking-tight">
              Overtime Calculator
            </span>
            <span className="text-[11px] font-medium uppercase tracking-[0.08em] text-muted-foreground">
              {t("header.tagline")}
            </span>
          </div>
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <LanguageSelect />
          <CountrySelector />
          <ConfigDialog />
          <Link
            href="https://github.com/anomalyco/overtime-calculator"
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-8 w-8 items-center justify-center rounded-none border border-border bg-input text-muted-foreground transition-colors duration-150 hover:text-foreground"
          >
            <SiGithub className="h-4 w-4" strokeWidth={1.5} />
          </Link>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <LanguageSelect />
          <Sheet>
            <SheetTrigger
              render={
                <Button
                  variant="outline"
                  size="icon"
                  className="flex h-8 w-8"
                />
              }
            >
              <Menu className="h-4 w-4" strokeWidth={1.5} />
            </SheetTrigger>
            <SheetContent side="right" className="w-72 sm:max-w-sm">
              <SheetHeader>
                <SheetTitle>{t("sheet.settings")}</SheetTitle>
              </SheetHeader>

              <div className="flex flex-col gap-4 px-4 py-2">
                <div className="flex flex-col gap-2">
                  <span className="text-[12px] font-medium uppercase tracking-wider text-muted-foreground">
                    {t("sheet.country")}
                  </span>
                  <CountrySelector />
                </div>

                <Separator className="bg-border" />

                <div className="flex flex-col gap-2">
                  <span className="text-[12px] font-medium uppercase tracking-wider text-muted-foreground">
                    {t("sheet.configuration")}
                  </span>
                  <ConfigDialog />
                </div>

                <Separator className="bg-border" />

                <div className="flex flex-col gap-2">
                  <span className="text-[12px] font-medium uppercase tracking-wider text-muted-foreground">
                    {t("sheet.source")}
                  </span>
                  <Link
                    href="https://github.com/diegoquinfa/overtime-calculator"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 rounded-none border border-border bg-input px-3 py-2 text-muted-foreground transition-colors duration-150 hover:text-foreground"
                  >
                    <SiGithub className="h-4 w-4" strokeWidth={1.5} />
                    <span className="text-[13px]">{t("sheet.githubRepo")}</span>
                  </Link>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};
