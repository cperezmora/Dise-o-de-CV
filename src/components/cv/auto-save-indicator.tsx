"use client";

import { useEffect, useState, useRef } from "react";
import { useTranslations } from "@/hooks/use-translations";
import { Cloud, CloudOff } from "lucide-react";

export function AutoSaveIndicator() {
  const { t } = useTranslations();
  const [visible, setVisible] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    const handler = () => {
      setVisible(true);
      clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => setVisible(false), 1500);
    };
    window.addEventListener("storage", handler);
    window.addEventListener("keydown", handler);
    return () => {
      window.removeEventListener("storage", handler);
      window.removeEventListener("keydown", handler);
      clearTimeout(timeoutRef.current);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className="flex items-center gap-1 text-[10px] text-green-500 animate-in fade-in duration-200">
      <Cloud className="w-3 h-3" />
      {t("common.success")}
    </div>
  );
}
