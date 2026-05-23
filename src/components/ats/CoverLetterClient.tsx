"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { Copy, Download, Loader2, RotateCcw, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { generateCoverLetter } from "@/actions/ats";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { CoverLetterPreview } from "./CoverLetterPreview";

function wordCount(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function wordCountClass(n: number): string {
  if (n >= 250 && n <= 400) return "text-green-600 dark:text-green-500";
  if ((n > 400 && n <= 500) || (n >= 150 && n < 250))
    return "text-yellow-600 dark:text-yellow-500";
  return "text-red-600 dark:text-red-500";
}

export function CoverLetterClient({
  resumeId,
  resumeTitle,
  candidateName,
  defaultJobDescription = "",
}: {
  resumeId: string;
  resumeTitle: string;
  candidateName: string;
  defaultJobDescription?: string;
}) {
  const [company, setCompany] = useState("");
  const [jd, setJd] = useState(defaultJobDescription);
  const [letterText, setLetterText] = useState("");
  const [phase, setPhase] = useState<"form" | "result">("form");
  const [isPending, startTransition] = useTransition();
  const [isExporting, setIsExporting] = useState(false);

  function handleGenerate() {
    if (!company.trim()) {
      toast.error("Informe o nome da empresa");
      return;
    }
    startTransition(async () => {
      const result = await generateCoverLetter(resumeId, company, jd);
      if ("error" in result) {
        toast.error(result.error);
        return;
      }
      setLetterText(result.text);
      setPhase("result");
    });
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(letterText);
      toast.success("Texto copiado!");
    } catch {
      toast.error("Nao foi possivel copiar. Selecione e copie manualmente.");
    }
  }

  async function handleExportPDF() {
    if (typeof window === "undefined") return;
    const element = document.getElementById("cover-letter-preview-content");
    if (!element) {
      toast.error("Erro ao gerar PDF");
      return;
    }

    setIsExporting(true);
    try {
      const html2pdf = (await import("html2pdf.js")).default;
      const filename = `carta-${company.replace(/\s+/g, "-").toLowerCase() || "empresa"}.pdf`;
      const options = {
        margin: 15,
        filename,
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true, backgroundColor: "#ffffff" },
        jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
      };
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      await html2pdf().set(options as any).from(element).save();
      toast.success("PDF exportado!");
    } catch (err) {
      console.error("[cover-letter] pdf error", err);
      toast.error("Erro ao gerar PDF. Tente novamente.");
    } finally {
      setIsExporting(false);
    }
  }

  const words = wordCount(letterText);

  return (
    <div className="mx-auto max-w-3xl space-y-6 p-6 md:p-8">
      <header className="space-y-1">
        <Link
          href={`/editor/${resumeId}`}
          className="text-xs text-muted-foreground hover:underline"
        >
          ← Voltar ao editor
        </Link>
        <h1 className="text-2xl font-semibold">Carta de apresentacao</h1>
        <p className="text-sm text-muted-foreground">
          Curriculo: <span className="font-medium">{resumeTitle}</span>
          <span className="ml-2 rounded-full border bg-muted/40 px-2 py-0.5 text-[10px] uppercase">
            Gratis
          </span>
        </p>
      </header>

      {phase === "form" && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Dados da vaga</CardTitle>
            <CardDescription>
              O nome da empresa e obrigatorio. A descricao da vaga e opcional —
              quanto mais detalhada, mais personalizada fica a carta.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="company">Nome da empresa *</Label>
              <Input
                id="company"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Ex.: Nubank"
                disabled={isPending}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="jd">Descricao da vaga (opcional)</Label>
              <Textarea
                id="jd"
                value={jd}
                onChange={(e) => setJd(e.target.value)}
                rows={8}
                placeholder="Cole a descricao da vaga para personalizar a carta..."
                disabled={isPending}
              />
            </div>
            <div className="flex justify-end">
              <Button
                onClick={handleGenerate}
                disabled={isPending || !company.trim()}
              >
                {isPending ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : (
                  <Sparkles className="size-4" />
                )}
                {isPending ? "Gerando..." : "Gerar carta"}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {phase === "result" && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Sua carta para {company}</CardTitle>
            <CardDescription>
              Edite livremente antes de copiar ou exportar.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Textarea
              value={letterText}
              onChange={(e) => setLetterText(e.target.value)}
              rows={14}
              className="font-mono text-sm"
            />
            <p className={cn("text-xs", wordCountClass(words))}>
              {words} palavras · recomendado: 250 a 400
            </p>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <Button
                variant="ghost"
                onClick={() => setPhase("form")}
              >
                <RotateCcw className="size-4" />
                Gerar novamente
              </Button>
              <div className="flex gap-2">
                <Button variant="outline" onClick={handleCopy}>
                  <Copy className="size-4" />
                  Copiar texto
                </Button>
                <Button onClick={handleExportPDF} disabled={isExporting}>
                  {isExporting ? (
                    <Loader2 className="size-4 animate-spin" />
                  ) : (
                    <Download className="size-4" />
                  )}
                  Exportar PDF
                </Button>
              </div>
            </div>

            {/* Preview oculto pro html2pdf capturar */}
            <div className="sr-only">
              <CoverLetterPreview
                text={letterText}
                candidateName={candidateName}
                companyName={company}
              />
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
