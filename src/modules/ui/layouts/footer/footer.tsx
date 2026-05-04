import { SiGithub } from "@icons-pack/react-simple-icons";
import { Heart } from "lucide-react";
import { getTranslations } from "next-intl/server";
import Link from "next/link";

export async function Footer() {
  const t = await getTranslations("common");
  return (
    <footer className="border-t border-border/80">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 px-4 py-6 md:flex-row md:px-8">
        <span className="text-[12px] text-muted-foreground">
          &copy; {new Date().getFullYear()} Overtime Calculator
        </span>

        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1 text-[12px] text-muted-foreground">
            {t("footer.madeWith")}{" "}
            <Heart
              className="h-3.5 w-3.5 text-error"
              strokeWidth={1.5}
              fill="currentColor"
            />{" "}
            · {t("footer.openSource")}
          </span>

          <Link
            href="https://github.com/anomalyco/overtime-calculator"
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-7 w-7 items-center justify-center rounded-none text-muted-foreground transition-colors duration-150 hover:text-foreground"
          >
            <SiGithub className="h-4 w-4" strokeWidth={1.5} />
          </Link>
        </div>
      </div>
    </footer>
  );
}
