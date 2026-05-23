"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";
import { CheckCircle2, Loader2, Sparkles, XCircle } from "lucide-react";
import { toast } from "sonner";
import { generateATSVersion } from "@/actions/ats";
import { BuyCreditsButton } from "@/components/shared/BuyCreditsButton";
import { buttonVariants, Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";

type OtimizarStep =
  | "idle"
  | "analisando-vaga"
  | "comparando"
  | "otimizando"
  | "salvando"
  | "concluido"
  | "error";

const STEP_MESSAGES: Record<Exclude<OtimizarStep, "idle" | "concluido" | "error">, string> = {
  "analisando-vaga": "Analisando a vaga...",
  comparando: "Comparando com seu curriculo...",
  otimizando: "Otimizando secoes e keywords...",
  salvando: "Salvando resultado...",
};

const STEP_ORDER: OtimizarStep[] = [
  "analisando-vaga",
  "comparando",
  "otimizando",
  "salvando",
];

const MIN_CHARS = 100;

export function OtimizarClient({
  resumeId,
  resumeTitle,
  credits,
  bypassActive,
}: {
  resumeId: string;
  resumeTitle: string;
  credits: number;
  bypassActive: boolean;
}) {
  const router = useRouter();
  const [jd, setJd] = useState("");
  const [step, setStep] = useState<OtimizarStep>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [, startTransition] = useTransition();
  const rotationRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    return () => {
      if (rotationRef.current) clearInterval(rotationRef.current);
    };
  }, []);

  function startRotation() {
    if (rotationRef.current) clearInterval(rotationRef.current);
    let i = 0;
    setStep(STEP_ORDER[0]);
    rotationRef.current = setInterval(() => {
      i = Math.min(i + 1, STEP_ORDER.length - 1);
      setStep(STEP_ORDER[i]);
    }, 4000);
  }

  function stopRotation() {
    if (rotationRef.current) clearInterval(rotationRef.current);
    rotationRef.current = null;
  }

  const hasAccess = bypassActive || credits > 0;
  const busy =
    step !== "idle" && step !== "error" && step !== "concluido";

  function handleSubmit() {
    if (jd.trim().length < MIN_CHARS) {
      toast.error(
        `Cole uma descricao de vaga mais completa (minimo ${MIN_CHARS} caracteres)`,
      );
      return;
    }
    setErrorMsg("");
    startRotation();

    startTransition(async () => {
      const result = await generateATSVersion(resumeId, jd);
      stopRotation();

      if ("error" in result) {
        setStep("error");
        setErrorMsg(result.error);
        return;
      }

      setStep("concluido");
      setTimeout(() => {
        router.push(`/editor/${result.id}/resultado`);
      }, 500);
    });
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6 p-6 md:p-8">
      <header className="space-y-1">
        <Link
          href={`/editor/${resumeId}`}
          className="text-xs text-muted-foreground hover:underline"
        >
          ← Voltar ao editor
        </Link>
        <h1 className="text-2xl font-semibold">Otimizar para vaga</h1>
        <p className="text-sm text-muted-foreground">
          Curriculo base: <span className="font-medium">{resumeTitle}</span>
        </p>
      </header>

      {!hasAccess ? (
        <Card>
          <CardHeader>
            <CardTitle>Voce precisa de 1 credito</CardTitle>
            <CardDescription>
              Cada analise ATS desbloqueia score, keywords faltando e reescrita
              automatica das secoes problematicas.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex justify-center">
            <BuyCreditsButton />
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Descricao da vaga</CardTitle>
            <CardDescription>
              Cole o texto completo do anuncio. Quanto mais detalhado, melhor a
              analise.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1.5">
              <Textarea
                value={jd}
                onChange={(e) => setJd(e.target.value)}
                rows={12}
                placeholder="Cole aqui a descricao completa da vaga (requisitos, responsabilidades, skills desejadas)..."
                disabled={busy}
              />
              <p className="text-right text-xs text-muted-foreground">
                {jd.trim().length} caracteres ·{" "}
                {jd.trim().length < MIN_CHARS
                  ? `faltam ${MIN_CHARS - jd.trim().length}`
                  : "ok"}
              </p>
            </div>

            {step === "error" && (
              <div className="flex items-start gap-2 rounded-md border border-destructive/30 bg-destructive/5 p-3 text-sm">
                <XCircle className="mt-0.5 size-4 shrink-0 text-destructive" />
                <div className="space-y-1">
                  <p className="font-medium text-destructive">{errorMsg}</p>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setStep("idle")}
                  >
                    Tentar novamente
                  </Button>
                </div>
              </div>
            )}

            {busy && (
              <div className="flex items-center gap-2 rounded-md border bg-muted/30 p-3 text-sm">
                <Loader2 className="size-4 animate-spin text-muted-foreground" />
                <span>
                  {STEP_MESSAGES[step as keyof typeof STEP_MESSAGES]}
                </span>
              </div>
            )}

            {step === "concluido" && (
              <div className="flex items-center gap-2 rounded-md border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800 dark:border-emerald-900/50 dark:bg-emerald-900/20 dark:text-emerald-300">
                <CheckCircle2 className="size-4" />
                Analise concluida. Redirecionando...
              </div>
            )}

            <div className="flex items-center justify-between">
              <Link
                href={`/editor/${resumeId}`}
                className={buttonVariants({ variant: "ghost", size: "sm" })}
              >
                Cancelar
              </Link>
              <Button
                onClick={handleSubmit}
                disabled={busy || jd.trim().length < MIN_CHARS}
              >
                {busy ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : (
                  <Sparkles className="size-4" />
                )}
                {bypassActive
                  ? "Analisar (modo dev)"
                  : "Analisar e otimizar (1 credito)"}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
