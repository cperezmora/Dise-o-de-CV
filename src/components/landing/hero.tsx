"use client";

import { TEMPLATES } from "@/types/cv";
import { useTranslations } from "@/hooks/use-translations";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, CheckCircle, FileText, Download } from "lucide-react";
import Link from "next/link";

export function Hero() {
  const { t } = useTranslations();
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-600">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
      <div className="absolute top-20 left-10 w-72 h-72 bg-white/5 rounded-full blur-3xl" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl" />
      <div className="relative max-w-5xl mx-auto px-4 py-24 sm:py-32 text-center">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-white/80 text-xs font-medium mb-6 backdrop-blur-sm border border-white/10">
          <Sparkles className="w-3.5 h-3.5" />
          {t("nav.noRegistration")}
        </div>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-4">
          {t("hero.title")}
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-orange-300">
            {t("hero.titleHighlight")}
          </span>
        </h1>
        <p className="text-lg text-white/70 max-w-xl mx-auto mb-8 leading-relaxed">
          {t("hero.subtitle", { count: 8 })}
        </p>
        <div className="flex items-center justify-center gap-3 flex-wrap">
          <Link href="/editor">
            <Button
              size="lg"
              className="h-12 px-8 bg-white text-blue-600 hover:bg-blue-50 shadow-lg text-base font-semibold gap-2"
            >
              {t("nav.createCV")}
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
          <Link href="/editor">
            <Button
              size="lg"
              variant="outline"
              className="h-12 px-8 border-white/30 bg-white/10 text-white hover:bg-white/20 text-base gap-2"
            >
              <FileText className="w-4 h-4" />
              {t("nav.viewTemplates")}
            </Button>
          </Link>
        </div>
        <div className="flex items-center justify-center gap-6 mt-8 text-xs text-white/40">
          <span className="flex items-center gap-1.5">
            <CheckCircle className="w-3.5 h-3.5 text-green-400" /> {t("hero.withoutRegistration")}
          </span>
          <span className="flex items-center gap-1.5">
            <Download className="w-3.5 h-3.5 text-green-400" /> {t("hero.freePDF")}
          </span>
          <span className="flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-green-400" /> {t("hero.templates", { count: 8 })}
          </span>
        </div>
      </div>
    </section>
  );
}

export function TemplateShowcase() {
  const { t } = useTranslations();
  return (
    <section className="py-16 sm:py-20 bg-muted/20">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
            {t("templateShowcase.title")}
          </h2>
          <p className="text-sm text-muted-foreground max-w-md mx-auto">
            {t("templateShowcase.subtitle")}
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {TEMPLATES.map((tpl) => (
            <Link
              key={tpl.id}
              href="/editor"
              className="group bg-card rounded-xl border border-border overflow-hidden hover:shadow-lg hover:-translate-y-0.5 transition-all"
            >
              <div className={`h-36 ${tpl.color} flex items-center justify-center relative overflow-hidden`}>
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
                <span className="text-white text-base font-bold opacity-90 group-hover:opacity-100 transition-opacity">
                  {tpl.name}
                </span>
              </div>
              <div className="p-3">
                <h3 className="text-sm font-semibold text-foreground">
                  {tpl.name}
                </h3>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {tpl.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HowItWorks() {
  const { t } = useTranslations();
  const steps = [
    {
      icon: FileText,
      title: t("howItWorks.step1Title"),
      desc: t("howItWorks.step1Desc"),
    },
    {
      icon: Sparkles,
      title: t("howItWorks.step2Title"),
      desc: t("howItWorks.step2Desc"),
    },
    {
      icon: Download,
      title: t("howItWorks.step3Title"),
      desc: t("howItWorks.step3Desc"),
    },
  ];

  return (
    <section className="py-16 sm:py-20 bg-background">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
            {t("howItWorks.title")}
          </h2>
          <p className="text-sm text-muted-foreground">
            {t("howItWorks.subtitle")}
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-12">
          {steps.map((step) => (
            <div key={step.title} className="text-center group">
              <div className="w-14 h-14 rounded-2xl bg-primary/5 text-primary flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <step.icon className="w-6 h-6" />
              </div>
              <h3 className="text-base font-semibold text-foreground mb-2">
                {step.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
