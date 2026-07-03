"use client";

import { useState, useRef, useEffect } from "react";
import { useTranslations } from "@/hooks/use-translations";
import { cn } from "@/lib/utils";
import { Globe } from "lucide-react";

const LANGUAGES = [
  { code: "es", label: "ES", full: "Español" },
  { code: "en", label: "EN", full: "English" },
  { code: "fr", label: "FR", full: "Français" },
] as const;

export function LanguageSelector() {
  const { locale, setLocale } = useTranslations();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const current = LANGUAGES.find((l) => l.code === locale);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="h-7 px-2 rounded-lg text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors flex items-center gap-1"
      >
        <Globe className="w-3 h-3" />
        {current?.label}
      </button>
      {open && (
        <div className="absolute right-0 top-full mt-1 bg-popover border border-border rounded-lg shadow-lg overflow-hidden z-50 min-w-[120px]">
          {LANGUAGES.map((lang) => (
            <button
              key={lang.code}
              onClick={() => {
                setLocale(lang.code as "es" | "en" | "fr");
                setOpen(false);
              }}
              className={cn(
                "w-full px-3 py-2 text-xs text-left hover:bg-muted transition-colors flex items-center gap-2",
                lang.code === locale && "text-primary font-medium"
              )}
            >
              <span className="text-base">{lang.code === "es" ? "🇪🇸" : lang.code === "en" ? "🇬🇧" : "🇫🇷"}</span>
              {lang.full}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
