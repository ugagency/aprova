"use client";

import { useState } from "react";
import { toast } from "sonner";

const PREVIEW_ID = "resume-preview-content";

function addWatermark(element: HTMLElement): HTMLElement | null {
  const parent = element.parentElement;
  if (!parent) return null;

  const watermark = document.createElement("div");
  watermark.id = "pdf-watermark";
  watermark.style.cssText = `
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%) rotate(-45deg);
    font-size: 48px;
    font-weight: bold;
    color: rgba(0, 0, 0, 0.08);
    white-space: nowrap;
    pointer-events: none;
    z-index: 9999;
    font-family: Arial, sans-serif;
  `;
  watermark.textContent = "Aprova — versao gratuita";

  parent.style.position = "relative";
  parent.appendChild(watermark);
  return watermark;
}

export function useExportPDF(resumeId: string, isBase: boolean) {
  const [isExporting, setIsExporting] = useState(false);

  async function exportPDF(): Promise<void> {
    if (typeof window === "undefined") return;

    const element = document.getElementById(PREVIEW_ID) as HTMLElement | null;
    if (!element) {
      toast.error("Abra a aba Preview antes de exportar.");
      return;
    }

    setIsExporting(true);
    let watermarkEl: HTMLElement | null = null;

    try {
      if (isBase) watermarkEl = addWatermark(element);

      const html2pdf = (await import("html2pdf.js")).default;

      // pagebreak nao tipado em @types/html2pdf.js, mas suportado em runtime
      const options = {
        margin: 0,
        filename: `curriculo-${resumeId}.pdf`,
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: {
          scale: 2,
          useCORS: true,
          letterRendering: true,
          backgroundColor: "#ffffff",
        },
        jsPDF: {
          unit: "mm",
          format: "a4",
          orientation: "portrait",
        },
        pagebreak: { mode: ["avoid-all", "css", "legacy"] },
      };

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      await html2pdf().set(options as any).from(element).save();

      toast.success("PDF exportado!");
    } catch (err) {
      console.error("[pdf] export error", err);
      toast.error("Erro ao gerar PDF. Tente novamente.");
    } finally {
      watermarkEl?.remove();
      setIsExporting(false);
    }
  }

  return { exportPDF, isExporting };
}
