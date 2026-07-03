"use client";

import { Hero, TemplateShowcase, HowItWorks } from "@/components/landing/hero";
import { VisualGuide } from "@/components/landing/visual-guide";
import { LanguageSelector } from "@/components/ui/language-selector";
import { useTranslations } from "@/hooks/use-translations";
import Link from "next/link";

export default function LandingPage() {
  const { t } = useTranslations();
  return (
    <div className="min-h-screen flex flex-col">
      <header className="flex items-center justify-between px-4 sm:px-6 py-3 bg-white/80 backdrop-blur-sm border-b border-gray-100 sticky top-0 z-50 no-print">
        <Link
          href="/"
          className="text-sm font-bold text-gray-900 tracking-tight"
        >
          {t("site.name")}
        </Link>
        <div className="flex items-center gap-2">
          <LanguageSelector />
          <Link
            href="/editor"
            className="text-xs font-medium text-blue-600 hover:text-blue-700"
          >
            {t("nav.tryNow")}
          </Link>
        </div>
      </header>

      <main className="flex-1">
        <Hero />
        <TemplateShowcase />
        <HowItWorks />
        <VisualGuide />

        <section className="py-16 bg-gradient-to-b from-white to-gray-50 text-center">
          <div className="max-w-xl mx-auto px-4">
            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              {t("cta.title")}
            </h2>
            <p className="text-sm text-gray-500 mb-6">
              {t("cta.subtitle")}
            </p>
            <Link href="/editor">
              <button className="h-12 px-8 bg-blue-600 text-white rounded-xl font-semibold text-sm hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200">
                {t("cta.button")}
              </button>
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-gray-100 py-6 text-center text-xs text-gray-400 no-print">
        <p>{t("footer.text")}</p>
      </footer>
    </div>
  );
}
