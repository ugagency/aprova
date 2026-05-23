"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, Loader2, XCircle } from "lucide-react";
import { createResumeFromImport } from "@/actions/resume";
import type { ResumeContent } from "@/types";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import { FileDropZone } from "./FileDropZone";

type ImportStatus = "idle" | "uploading" | "processing" | "success" | "error";

export function ImportResumeDialog() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<ImportStatus>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [progress, setProgress] = useState(0);
  const [, startTransition] = useTransition();

  // Animar progress conforme o status
  useEffect(() => {
    if (status === "uploading") {
      setProgress(15);
      const id = setInterval(() => {
        setProgress((p) => (p < 60 ? p + 5 : p));
      }, 250);
      return () => clearInterval(id);
    }
    if (status === "processing") {
      setProgress(65);
      const id = setInterval(() => {
        setProgress((p) => (p < 90 ? p + 2 : p));
      }, 300);
      return () => clearInterval(id);
    }
    if (status === "success") {
      setProgress(100);
    }
    if (status === "idle" || status === "error") {
      setProgress(0);
    }
  }, [status]);

  function reset() {
    setFile(null);
    setStatus("idle");
    setErrorMsg("");
    setProgress(0);
  }

  function handleOpenChange(v: boolean) {
    if (status === "uploading" || status === "processing") return;
    setOpen(v);
    if (!v) reset();
  }

  async function handleImport() {
    if (!file) return;
    setStatus("uploading");
    setErrorMsg("");

    let content: ResumeContent;
    try {
      const formData = new FormData();
      formData.append("file", file);
      const response = await fetch("/api/resume/import", {
        method: "POST",
        body: formData,
      });
      if (!response.ok) {
        const payload = (await response.json().catch(() => ({}))) as {
          error?: string;
        };
        setStatus("error");
        setErrorMsg(payload.error ?? "Erro ao processar o arquivo.");
        return;
      }
      const payload = (await response.json()) as { content: ResumeContent };
      content = payload.content;
    } catch {
      setStatus("error");
      setErrorMsg("Falha de rede. Verifique sua conexao.");
      return;
    }

    setStatus("processing");

    startTransition(async () => {
      const title = file.name.replace(/\.(pdf|docx)$/i, "");
      const result = await createResumeFromImport(content, title);
      if ("error" in result) {
        setStatus("error");
        setErrorMsg(result.error);
        return;
      }
      setStatus("success");
      setTimeout(() => {
        setOpen(false);
        router.push(`/editor/${result.id}`);
      }, 800);
    });
  }

  const busy = status === "uploading" || status === "processing";

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger
        render={
          <Button variant="outline">Importar curriculo</Button>
        }
      />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Importar curriculo existente</DialogTitle>
          <DialogDescription>
            Envie seu curriculo em PDF ou DOCX. A IA vai extrair e organizar as
            informacoes automaticamente.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-2">
          {status === "success" ? (
            <div className="flex flex-col items-center gap-2 py-6 text-center">
              <CheckCircle2 className="size-10 text-green-600" />
              <p className="font-medium">Curriculo importado com sucesso!</p>
              <p className="text-sm text-muted-foreground">
                Redirecionando para o editor...
              </p>
            </div>
          ) : status === "error" ? (
            <div className="flex flex-col items-center gap-3 py-6 text-center">
              <XCircle className="size-10 text-destructive" />
              <p className="text-sm">{errorMsg}</p>
              <Button variant="outline" onClick={reset}>
                Tentar novamente
              </Button>
            </div>
          ) : (
            <>
              <FileDropZone
                onFileSelect={setFile}
                selectedFile={file}
                disabled={busy}
              />
              {busy && (
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Loader2 className="size-4 animate-spin" />
                    {status === "uploading"
                      ? "Extraindo informacoes do arquivo..."
                      : "Organizando com IA... (pode levar alguns segundos)"}
                  </div>
                  <Progress value={progress} />
                </div>
              )}
            </>
          )}
        </div>

        {status !== "success" && status !== "error" && (
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => handleOpenChange(false)}
              disabled={busy}
            >
              Cancelar
            </Button>
            <Button onClick={handleImport} disabled={!file || busy}>
              {busy && <Loader2 className="size-4 animate-spin" />}
              Importar
            </Button>
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  );
}
