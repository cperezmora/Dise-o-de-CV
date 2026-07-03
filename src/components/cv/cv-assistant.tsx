"use client";

import { useState, useMemo } from "react";
import { analyzeATS } from "@/lib/ats-analyzer";
import { generateSuggestions, suggestSummary, type Suggestion } from "@/lib/suggestions";
import type { CVData } from "@/types/cv";
import { useTranslations } from "@/hooks/use-translations";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Sparkles,
  Target,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

interface CVAssistantProps {
  data: CVData;
  onApplySuggestion?: (suggestion: Suggestion) => void;
}

export function CVAssistant({ data, onApplySuggestion }: CVAssistantProps) {
  const { t, locale } = useTranslations();
  const [expanded, setExpanded] = useState(false);
  const [activeTab, setActiveTab] = useState("ats");

  const ats = useMemo(() => analyzeATS(data), [data]);
  const suggestions = useMemo(() => generateSuggestions(data), [data]);

  const improvements = suggestions.filter((s) => s.type === "improvement");
  const warnings = suggestions.filter((s) => s.type === "warning");
  const tips = suggestions.filter((s) => s.type === "tip");

  const atsColor =
    ats.score >= 80 ? "text-green-500" : ats.score >= 50 ? "text-amber-500" : "text-red-500";
  const atsBg =
    ats.score >= 80
      ? "bg-green-50 dark:bg-green-950/30 border-green-200 dark:border-green-900"
      : ats.score >= 50
      ? "bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-900"
      : "bg-red-50 dark:bg-red-950/30 border-red-200 dark:border-red-900";

  return (
    <div className="border-t border-border bg-background">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between px-4 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
      >
        <div className="flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-primary" />
          <span className="font-medium">{t("assistant.title")}</span>
          <span className={`text-xs font-semibold ${atsColor}`}>
            {t("assistant.score", { score: ats.score })}
          </span>
          {suggestions.length > 0 && (
            <span className="text-xs bg-primary/10 text-primary px-1.5 py-0.5 rounded-full">
              {t("assistant.suggestions", { count: suggestions.length })}
            </span>
          )}
        </div>
        {expanded ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
      </button>

      {expanded && (
        <div className="px-4 pb-3">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="h-7 text-xs mb-3">
              <TabsTrigger value="ats" className="text-xs px-3 py-1">
                <Target className="w-3 h-3 mr-1" />
                {t("assistant.ats")}
              </TabsTrigger>
              <TabsTrigger value="suggestions" className="text-xs px-3 py-1">
                <Lightbulb className="w-3 h-3 mr-1" />
                {t("assistant.suggestionsTab")}
                {suggestions.length > 0 && (
                  <span className="ml-1 text-[10px] bg-primary/10 px-1 rounded-full">
                    {suggestions.length}
                  </span>
                )}
              </TabsTrigger>
            </TabsList>

            <TabsContent value="ats" className="mt-0 space-y-2">
              <div
                className={`rounded-lg border p-3 ${atsBg}`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-semibold">
                    {t("assistant.scoreLabel")}
                  </span>
                  <span className={`text-lg font-bold ${atsColor}`}>
                    {ats.score}%
                  </span>
                </div>
                <div className="h-2 bg-background rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${
                      ats.score >= 80
                        ? "bg-green-500"
                        : ats.score >= 50
                        ? "bg-amber-500"
                        : "bg-red-500"
                    }`}
                    style={{ width: `${ats.score}%` }}
                  />
                </div>
                <div className="mt-2 space-y-1">
                  {ats.checks.map((check) => (
                    <div key={check.label} className="flex items-center gap-1.5 text-xs">
                      {check.passed ? (
                        <CheckCircle2 className="w-3 h-3 text-green-500 shrink-0" />
                      ) : (
                        <AlertTriangle className="w-3 h-3 text-amber-500 shrink-0" />
                      )}
                      <span className="text-muted-foreground">{check.label}</span>
                      <span className="text-muted-foreground/60 ml-auto">{check.message}</span>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="suggestions" className="mt-0 space-y-1.5">
              {improvements.length > 0 && (
                <div>
                  <p className="text-[11px] font-medium text-blue-500 mb-1">{t("assistant.improvements")}</p>
                  {improvements.map((s) => (
                    <div
                      key={s.id}
                      className="flex items-start gap-2 p-2 rounded-lg bg-blue-50 dark:bg-blue-950/30 text-xs"
                    >
                      <Lightbulb className="w-3 h-3 text-blue-500 mt-0.5 shrink-0" />
                      <div className="flex-1">
                        <p className="text-muted-foreground">{s.message}</p>
                        <p className="text-[10px] text-muted-foreground/60 mt-0.5">{s.section}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
              {warnings.length > 0 && (
                <div>
                  <p className="text-[11px] font-medium text-amber-500 mb-1">{t("assistant.warnings")}</p>
                  {warnings.map((s) => (
                    <div
                      key={s.id}
                      className="flex items-start gap-2 p-2 rounded-lg bg-amber-50 dark:bg-amber-950/30 text-xs"
                    >
                      <AlertTriangle className="w-3 h-3 text-amber-500 mt-0.5 shrink-0" />
                      <p className="text-muted-foreground">{s.message}</p>
                    </div>
                  ))}
                </div>
              )}
              {tips.length > 0 && (
                <div>
                  <p className="text-[11px] font-medium text-muted-foreground mb-1">{t("assistant.tips")}</p>
                  {tips.map((s) => (
                    <div key={s.id} className="flex items-start gap-2 p-2 text-xs text-muted-foreground">
                      <Lightbulb className="w-3 h-3 mt-0.5 shrink-0" />
                      <p>{s.message}</p>
                    </div>
                  ))}
                </div>
              )}
              {suggestions.length === 0 && (
                <div className="text-xs text-muted-foreground text-center py-4">
                  <CheckCircle2 className="w-4 h-4 text-green-500 mx-auto mb-1" />
                  {t("assistant.noSuggestions")}
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      )}
    </div>
  );
}
