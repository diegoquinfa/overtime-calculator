import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations } from "next-intl/server";
import { Suspense, use } from "react";
import { routing } from "@/i18n/lib/routing";
import { SITE_URL } from "@/lib/site";
import { Toaster } from "@/modules/ui/components/sonner";
import { TooltipProvider } from "@/modules/ui/components/tooltip";
import { Footer } from "@/modules/ui/layouts/footer/footer";
import { Header } from "@/modules/ui/layouts/header/header";

import "../globals.css";
import "flag-icons/css/flag-icons.min.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a0a0d",
};

export async function generateMetadata({
  params,
}: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "home" });

  const canonicalPath = locale === routing.defaultLocale ? "/" : `/${locale}`;

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: t("meta.title"),
      template: `%s | ${t("meta.title")}`,
    },
    description: t("meta.description"),
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    alternates: {
      canonical: canonicalPath,
      languages: {
        en: "/en",
        es: "/es",
        "x-default": "/",
      },
    },
    openGraph: {
      type: "website",
      locale,
      url: canonicalPath,
      siteName: t("meta.title"),
      title: t("meta.title"),
      description: t("meta.description"),
    },
    twitter: {
      card: "summary_large_image",
      title: t("meta.title"),
      description: t("meta.description"),
    },
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default function RootLayout({
  children,
  params,
}: Readonly<LayoutProps<"/[locale]">>) {
  const { locale } = use(params);

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  return (
    <html
      lang={locale}
      className={`bg-background ${jakarta.variable} ${jetbrains.variable}`}
    >
      <body className="font-sans antialiased min-h-screen bg-background text-foreground">
        <Suspense>
          <NextIntlClientProvider>
            <TooltipProvider>
              <Header />
              {children}
              <Footer />
            </TooltipProvider>
            <Toaster />
          </NextIntlClientProvider>
        </Suspense>
      </body>
    </html>
  );
}
