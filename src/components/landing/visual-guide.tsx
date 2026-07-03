"use client";

import { useTranslations } from "@/hooks/use-translations";
import { ArrowRight, Download, FileText, Palette, Eye, CheckCircle } from "lucide-react";

const STEP_COLORS = [
  "from-blue-500 to-blue-600 shadow-blue-200",
  "from-violet-500 to-violet-600 shadow-violet-200",
  "from-emerald-500 to-emerald-600 shadow-emerald-200",
  "from-amber-500 to-amber-600 shadow-amber-200",
];

export function VisualGuide() {
  const { t } = useTranslations();

  const steps = [
    {
      icon: Palette,
      title: t("visual.step1Title"),
      desc: t("visual.step1Desc"),
    },
    {
      icon: FileText,
      title: t("visual.step2Title"),
      desc: t("visual.step2Desc"),
    },
    {
      icon: Eye,
      title: t("visual.step3Title"),
      desc: t("visual.step3Desc"),
    },
    {
      icon: Download,
      title: t("visual.step4Title"),
      desc: t("visual.step4Desc"),
    },
  ];

  const tips = [
    t("visual.tip1"),
    t("visual.tip2"),
    t("visual.tip3"),
  ];

  return (
    <section className="py-16 sm:py-24 bg-gradient-to-b from-white to-blue-50">
      <div className="max-w-5xl mx-auto px-4">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-medium mb-4">
            <CheckCircle className="w-3.5 h-3.5" />
            {t("visual.badge")}
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            {t("visual.title")}
          </h2>
          <p className="text-base text-gray-500 max-w-lg mx-auto">
            {t("visual.subtitle")}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-4">
          {steps.map((step, i) => (
            <div key={step.title} className="relative group">
              <div className="bg-white rounded-2xl p-6 text-center shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 h-full">
                <div className="relative mx-auto mb-4">
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${STEP_COLORS[i]} shadow-lg flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300`}>
                    <step.icon className="w-7 h-7 text-white" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-white shadow-sm border border-gray-100 flex items-center justify-center text-xs font-bold text-gray-600">
                    {i + 1}
                  </div>
                </div>
                <h3 className="text-base font-semibold text-gray-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {step.desc}
                </p>
              </div>
              {i < steps.length - 1 && (
                <div className="hidden md:flex absolute top-1/2 -right-3 z-10 -translate-y-1/2">
                  <ArrowRight className="w-5 h-5 text-blue-300" />
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sm:p-8 max-w-2xl mx-auto">
          <h4 className="text-sm font-semibold text-gray-900 text-center mb-5 uppercase tracking-wider">
            {t("visual.tipsTitle")}
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {tips.map((tip) => (
              <div key={tip} className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <CheckCircle className="w-3.5 h-3.5 text-green-600" />
                </div>
                <p className="text-sm text-gray-600 leading-snug">
                  {tip}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
