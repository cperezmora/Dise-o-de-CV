"use client";

import { useCVProgress } from "@/hooks/use-cv-progress";
import type { CVData } from "@/types/cv";
import { useTranslations } from "@/hooks/use-translations";
import { cn } from "@/lib/utils";

export function CVProgressBar({ data }: { data: CVData }) {
  const { t } = useTranslations();
  const { progress, completed, totalSections, sections } = useCVProgress(data);

  const color =
    progress >= 80
      ? "bg-green-500"
      : progress >= 50
      ? "bg-blue-500"
      : progress >= 25
      ? "bg-amber-500"
      : "bg-gray-300";

  return (
    <div className="group relative">
      <div className="flex items-center gap-2">
        <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
          <div
            className={cn("h-full rounded-full transition-all duration-500", color)}
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className="text-[10px] font-medium text-gray-400 tabular-nums min-w-[2ch] text-right">
          {progress}%
        </span>
      </div>
      <div className="absolute top-full left-0 mt-1 w-48 bg-white border border-gray-200 rounded-lg shadow-lg p-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
        {sections.map((s) => (
          <div key={s.label} className="flex items-center gap-1.5 py-0.5">
            <div
              className={cn(
                "w-1.5 h-1.5 rounded-full shrink-0",
                s.complete ? "bg-green-400" : "bg-gray-200"
              )}
            />
            <span className="text-[10px] text-gray-600">{s.label}</span>
          </div>
        ))}
        <div className="border-t border-gray-100 mt-1 pt-1 text-[10px] text-gray-400">
          {t("progress.completed", { completed, total: totalSections })}
        </div>
      </div>
    </div>
  );
}
