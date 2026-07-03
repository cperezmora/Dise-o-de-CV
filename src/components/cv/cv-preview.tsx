"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { TemplateRenderer } from "./template-renderer";
import type { CVData, TemplateId } from "@/types/cv";
import { useTranslations } from "@/hooks/use-translations";
import { Button } from "@/components/ui/button";
import { Download, ZoomIn, ZoomOut, Maximize2, Minimize2, Loader2 } from "lucide-react";

interface CVPreviewProps {
  data: CVData;
  template: TemplateId;
}

export function CVPreview({ data, template }: CVPreviewProps) {
  const { t } = useTranslations();
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.5);
  const [isExporting, setIsExporting] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);

  const updateScale = useCallback(() => {
    if (containerRef.current) {
      const w = containerRef.current.offsetWidth;
      const h = containerRef.current.offsetHeight;
      const scaleW = (w - 48) / 210;
      const scaleH = (h - 48) / 297;
      setScale(Math.max(0.25, Math.min(scaleW, scaleH, 1)));
    }
  }, []);

  useEffect(() => {
    updateScale();
    window.addEventListener("resize", updateScale);
    return () => window.removeEventListener("resize", updateScale);
  }, [updateScale]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "p") {
        e.preventDefault();
        handleExportPDF();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  const handleExportPDF = async () => {
    setIsExporting(true);
    try {
      const element = document.getElementById("cv-print-area");
      if (!element) return;

      const html2canvas = (await import("html2canvas")).default;
      const { jsPDF } = await import("jspdf");

      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        logging: false,
        width: 210 * 3.78,
        height: 297 * 3.78,
      });

      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const imgWidth = 210;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      pdf.addImage(imgData, "PNG", 0, 0, imgWidth, imgHeight);
      pdf.save("cv.pdf");
    } catch (error) {
      console.error("Error exporting PDF:", error);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div
      className={`flex flex-col h-full bg-muted/30 overflow-hidden ${
        fullscreen ? "fixed inset-0 z-50" : ""
      }`}
    >
      <div className="flex items-center justify-between px-3 py-1.5 bg-background border-b border-border no-print">
        <div className="flex items-center gap-2">
          <span className="text-[11px] text-muted-foreground font-medium">
            Vista previa
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setScale((s) => Math.max(0.25, s - 0.1))}
            className="h-6 w-6 p-0 text-muted-foreground"
          >
            <ZoomOut className="w-3 h-3" />
          </Button>
          <span className="text-[11px] text-muted-foreground w-8 text-center tabular-nums">
            {Math.round(scale * 100)}%
          </span>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setScale((s) => Math.min(1.5, s + 0.1))}
            className="h-6 w-6 p-0 text-muted-foreground"
          >
            <ZoomIn className="w-3 h-3" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setFullscreen(!fullscreen)}
            className="h-6 w-6 p-0 text-muted-foreground"
          >
            {fullscreen ? (
              <Minimize2 className="w-3 h-3" />
            ) : (
              <Maximize2 className="w-3 h-3" />
            )}
          </Button>
          <div className="h-4 w-px bg-border mx-0.5" />
          <Button
            onClick={handleExportPDF}
            disabled={isExporting}
            size="sm"
            className="h-6 text-[11px] gap-1 px-2"
          >
            {isExporting ? (
              <Loader2 className="w-3 h-3 animate-spin" />
            ) : (
              <Download className="w-3 h-3" />
            )}
            {isExporting ? "Exportando..." : "PDF"}
          </Button>
        </div>
      </div>
      <div
        ref={containerRef}
        className="flex-1 overflow-auto flex items-start justify-center p-6 no-print"
      >
        <div
          id="cv-print-area"
          className="shadow-[0_2px_20px_rgba(0,0,0,0.1)] bg-white origin-top rounded-sm"
          style={{
            transform: `scale(${scale})`,
            transformOrigin: "top center",
          }}
        >
          <TemplateRenderer data={data} template={template} t={t} />
        </div>
      </div>
      <div className="hidden print-area print:block">
        <TemplateRenderer data={data} template={template} t={t} />
      </div>
    </div>
  );
}
