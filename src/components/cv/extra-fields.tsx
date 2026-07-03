"use client";

import { SECTORS, type SectorId, type ExtraFieldDef } from "@/types/sector";
import { useTranslations } from "@/hooks/use-translations";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface ExtraFieldsProps {
  sector: SectorId;
  sectorData: Record<string, string>;
  onChange: (key: string, value: string) => void;
}

export function ExtraFields({ sector, sectorData, onChange }: ExtraFieldsProps) {
  const { t, locale } = useTranslations();
  const profile = SECTORS.find((s) => s.id === sector);
  if (!profile || profile.extraFields.length === 0) return null;

  const fieldLabel = (f: ExtraFieldDef) =>
    locale === "en" ? f.labelEn : locale === "fr" ? f.labelFr : f.label;

  const fieldPlaceholder = (f: ExtraFieldDef) => {
    if (locale === "en") return f.placeholderEn || f.placeholder;
    if (locale === "fr") return f.placeholderFr || f.placeholder;
    return f.placeholder || "";
  };

  return (
    <div>
      <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-3">
        {t("editor.sectorInfo")}
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {profile.extraFields.map((field: ExtraFieldDef) => (
          <div key={field.key} className={field.type === "text" ? "sm:col-span-2" : ""}>
            <Label>{fieldLabel(field)}</Label>
            {field.type === "select" && field.options ? (
              <select
                value={sectorData[field.key] || ""}
                onChange={(e) => onChange(field.key, e.target.value)}
                className="w-full h-9 rounded-lg border border-border bg-background text-sm px-3"
              >
                <option value="">{t("form.select")}</option>
                {field.options.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            ) : (
              <Input
                value={sectorData[field.key] || ""}
                onChange={(e) => onChange(field.key, e.target.value)}
                placeholder={fieldPlaceholder(field)}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
