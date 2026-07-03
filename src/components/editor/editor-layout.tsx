"use client";

import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { TemplateSelector } from "@/components/cv/template-selector";
import { CVForm } from "@/components/cv/cv-form";
import { CVPreview } from "@/components/cv/cv-preview";
import { CVProgressBar } from "@/components/cv/cv-progress-bar";
import { CVAssistant } from "@/components/cv/cv-assistant";
import { AutoSaveIndicator } from "@/components/cv/auto-save-indicator";
import { SectorSelector } from "@/components/cv/sector-selector";
import { useCVStore } from "@/hooks/use-cv-store";
import { useTranslations } from "@/hooks/use-translations";
import type { TemplateId } from "@/types/cv";
import type { SectorId } from "@/types/sector";
import { Button } from "@/components/ui/button";
import { LanguageSelector } from "@/components/ui/language-selector";
import {
  ArrowLeft,
  Eye,
  Edit3,
  Sun,
  Moon,
} from "lucide-react";
import Link from "next/link";

const TEMPLATE_NAMES: Record<string, string> = {
  modern: "Modern",
  classic: "Classic",
  minimalist: "Minimalist",
  creative: "Creative",
  executive: "Executive",
  tech: "Tech",
  compact: "Compact",
  infographic: "Infographic",
};

export function EditorLayout() {
  const store = useCVStore();
  const { theme, setTheme } = useTheme();
  const { t } = useTranslations();
  const [mounted, setMounted] = useState(false);
  const [mode, setMode] = useState<"edit" | "preview">("edit");
  const [showTemplateSelector, setShowTemplateSelector] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "s") {
        e.preventDefault();
      }
      if ((e.metaKey || e.ctrlKey) && e.key === "p") {
        e.preventDefault();
        setMode((m) => (m === "edit" ? "preview" : "edit"));
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  const templateName =
    TEMPLATE_NAMES[store.data.template] || store.data.template;

  return (
    <div className="h-dvh flex flex-col bg-background">
      <header className="flex items-center justify-between px-3 py-2 border-b border-border bg-background no-print">
        <div className="flex items-center gap-2">
          <Link
            href="/"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div className="h-4 w-px bg-border" />
          <h1 className="text-sm font-semibold text-foreground">
            {t("editor.title")}
          </h1>
          <div className="h-4 w-px bg-border" />
          <button
            onClick={() => setShowTemplateSelector(!showTemplateSelector)}
            className="text-xs font-medium text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300"
          >
            {templateName} ▾
          </button>
          <div className="h-4 w-px bg-border" />
          <AutoSaveIndicator />
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-28 hidden sm:block">
            <CVProgressBar data={store.data} />
          </div>
          <div className="h-4 w-px bg-border" />
          {mode === "edit" ? (
            <Button
              size="sm"
              onClick={() => setMode("preview")}
              className="h-7 text-xs gap-1"
            >
              <Eye className="w-3 h-3" />
              {t("editor.preview")}
            </Button>
          ) : (
            <Button
              size="sm"
              variant="outline"
              onClick={() => setMode("edit")}
              className="h-7 text-xs gap-1"
            >
              <Edit3 className="w-3 h-3" />
              {t("editor.edit")}
            </Button>
          )}
          <LanguageSelector />
          {mounted && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="h-7 w-7 p-0 text-muted-foreground"
            >
              {theme === "dark" ? (
                <Sun className="w-3.5 h-3.5" />
              ) : (
                <Moon className="w-3.5 h-3.5" />
              )}
            </Button>
          )}
          <Button
            size="sm"
            variant="ghost"
            onClick={store.resetData}
            className="h-7 text-xs text-muted-foreground"
          >
            {t("editor.reset")}
          </Button>
        </div>
      </header>

      {showTemplateSelector && (
        <div className="border-b border-border bg-muted/30 px-4 py-3 no-print">
          <div className="max-w-2xl mx-auto">
            <p className="text-xs text-muted-foreground mb-2 font-medium">
              {t("editor.templateSelector")}
            </p>
            <TemplateSelector
              selected={store.data.template as TemplateId}
              onSelect={(id) => {
                store.setTemplate(id);
                setShowTemplateSelector(false);
              }}
            />
          </div>
        </div>
      )}

      <div className="border-b border-border bg-muted/30 px-4 py-2 no-print">
        <div className="max-w-2xl mx-auto">
          <SectorSelector
            value={store.data.sector as SectorId}
            onChange={(id) => store.setSector(id)}
          />
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {mode === "edit" && (
          <div className="w-[400px] xl:w-[480px] flex flex-col border-r border-border bg-background no-print">
            <div className="flex-1 overflow-y-auto p-4">
              <CVForm
                data={store.data}
                onUpdatePersonalInfo={store.updatePersonalInfo}
                onAddExperience={store.addExperience}
                onUpdateExperience={store.updateExperience}
                onRemoveExperience={store.removeExperience}
                onAddEducation={store.addEducation}
                onUpdateEducation={store.updateEducation}
                onRemoveEducation={store.removeEducation}
                onAddSkill={store.addSkill}
                onUpdateSkill={store.updateSkill}
                onRemoveSkill={store.removeSkill}
                onAddLanguage={store.addLanguage}
                onUpdateLanguage={store.updateLanguage}
                onRemoveLanguage={store.removeLanguage}
                onUpdateSectorField={store.updateSectorField}
              />
            </div>
            <CVAssistant data={store.data} />
          </div>
        )}
        <div className="flex-1">
          <CVPreview
            data={store.data}
            template={store.data.template as TemplateId}
          />
        </div>
      </div>
    </div>
  );
}
