"use client";

import { useState, useRef, useEffect } from "react";
import { SECTORS, type SectorId } from "@/types/sector";
import { useTranslations } from "@/hooks/use-translations";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

interface SectorSelectorProps {
  value: SectorId;
  onChange: (sectorId: SectorId) => void;
}

export function SectorSelector({ value, onChange }: SectorSelectorProps) {
  const { t, locale } = useTranslations();
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const ref = useRef<HTMLDivElement>(null);

  const current = SECTORS.find((s) => s.id === value);
  const filtered = SECTORS.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.nameEn.toLowerCase().includes(search.toLowerCase()) ||
      s.description.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (id: SectorId) => {
    onChange(id);
    setOpen(false);
    setSearch("");
  };

  const sectorName = (s: typeof SECTORS[number]) =>
    locale === "en" ? s.nameEn : locale === "fr" ? s.nameFr : s.name;

  const sectorDesc = (s: typeof SECTORS[number]) =>
    locale === "en" ? s.descriptionEn : locale === "fr" ? s.descriptionFr : s.description;

  return (
    <div ref={ref} className="relative">
      <Label className="flex items-center gap-1 mb-1.5">
        {t("editor.sectorLabel")}
      </Label>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className={cn(
          "w-full h-9 px-3 rounded-lg border border-border bg-background text-sm text-left flex items-center gap-2 hover:border-border/80 transition-colors",
          !current && "text-muted-foreground"
        )}
      >
        <span className="text-base">{getSectorEmoji(value)}</span>
        <span className="flex-1 truncate">{current ? sectorName(current) : t("editor.selectSector")}</span>
        <span className="text-muted-foreground/40 text-xs">{open ? "▲" : "▼"}</span>
      </button>

      {open && (
        <div className="absolute z-50 top-full mt-1 left-0 right-0 bg-popover border border-border rounded-xl shadow-xl overflow-hidden">
          <div className="p-2 border-b border-border">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t("editor.searchSector")}
              className="w-full h-8 px-2 rounded-lg border border-border bg-background text-xs outline-none focus:border-primary/50"
              autoFocus
            />
          </div>
          <div className="max-h-64 overflow-y-auto p-1">
            {filtered.map((sector) => (
              <button
                key={sector.id}
                type="button"
                onClick={() => handleSelect(sector.id)}
                className={cn(
                  "w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs text-left transition-colors",
                  sector.id === value
                    ? "bg-primary/10 text-primary font-medium"
                    : "hover:bg-muted text-foreground"
                )}
              >
                <span className="text-base shrink-0">{getSectorEmoji(sector.id)}</span>
                <div className="flex-1 min-w-0">
                  <div className="font-medium truncate">{sectorName(sector)}</div>
                  <div className="text-[10px] text-muted-foreground truncate">
                    {sectorDesc(sector)}
                  </div>
                </div>
              </button>
            ))}
            {filtered.length === 0 && (
              <div className="text-xs text-muted-foreground text-center py-4">
                {t("editor.noSectorsFound")}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function getSectorEmoji(id: SectorId): string {
  const map: Record<string, string> = {
    general: "👤",
    technology: "💻",
    healthcare: "⚕️",
    construction: "🏗️",
    education: "📚",
    legal: "⚖️",
    finance: "📈",
    sales: "🤝",
    marketing: "📣",
    manufacturing: "🏭",
    transport: "🚛",
    hospitality: "🍽️",
    arts: "🎨",
    engineering: "⚙️",
    science: "🔬",
    social: "❤️",
    protective: "🛡️",
    "personal-care": "✨",
    agriculture: "🌱",
    administrative: "📋",
    military: "⚔️",
  };
  return map[id] || "👤";
}
