"use client";

import { TEMPLATES, type TemplateId } from "@/types/cv";
import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

interface TemplateSelectorProps {
  selected: TemplateId;
  onSelect: (id: TemplateId) => void;
}

export function TemplateSelector({ selected, onSelect }: TemplateSelectorProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {TEMPLATES.map((t) => (
        <button
          key={t.id}
          onClick={() => onSelect(t.id)}
          className={cn(
            "relative rounded-xl border-2 p-3 text-left transition-all hover:shadow-md",
            selected === t.id
              ? "border-blue-500 bg-blue-50 shadow-sm"
              : "border-gray-200 bg-white hover:border-gray-300"
          )}
        >
          {selected === t.id && (
            <div className="absolute top-2 right-2 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
              <Check className="w-3 h-3 text-white" />
            </div>
          )}
          <div
            className={cn(
              "h-20 rounded-lg mb-2 flex items-center justify-center",
              t.color
            )}
          >
            <span className="text-white text-xs font-medium opacity-80">
              {t.name}
            </span>
          </div>
          <p className="text-sm font-medium text-gray-900">{t.name}</p>
          <p className="text-xs text-gray-500 mt-0.5">{t.description}</p>
        </button>
      ))}
    </div>
  );
}
