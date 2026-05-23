"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Download, FileText, Loader2, Sparkles, Target } from "lucide-react";
import { useAutoSave, type SaveStatus } from "@/hooks/useAutoSave";
import { useExportPDF } from "@/hooks/useExportPDF";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import type { Resume, ResumeContent, ResumeTemplate } from "@/types";
import { cn, formatDate } from "@/lib/utils";
import { scoreBadgeClass } from "@/lib/score-utils";
import { FormularioEditor } from "./FormularioEditor";
import { TemplatePicker } from "./TemplatePicker";
import { ResumePreview } from "@/components/resume/ResumePreview";

function ensureIds(content: ResumeContent): ResumeContent {
  const fix = <T extends { id?: string }>(items: T[]): (T & { id: string })[] =>
    items.map((it) => ({
      ...it,
      id: it.id ?? crypto.randomUUID(),
    }));
  return {
    ...content,
    experience: fix(content.experience),
    education: fix(content.education),
    skills: fix(content.skills),
    languages: fix(content.languages),
    certifications: fix(content.certifications),
  };
}

export function EditorClient({
  resume,
  atsVersions,
  credits,
}: {
  resume: Resume;
  atsVersions: Resume[];
  credits: number;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const autoExport = searchParams.get("autoExport") === "true";

  const [title, setTitle] = useState(resume.title);
  const [content, setContent] = useState<ResumeContent>(() =>
    ensureIds(resume.content),
  );
  const [templateId, setTemplateId] = useState<ResumeTemplate>(
    resume.template_id,
  );
  const [tab, setTab] = useState<string>(autoExport ? "preview" : "editar");

  const { saveStatus } = useAutoSave(
    { title, content, templateId },
    resume.id,
  );
  const { exportPDF, isExporting } = useExportPDF(resume.id, resume.is_base);

  useEffect(() => {
    if (!autoExport) return;
    const timer = setTimeout(async () => {
      await exportPDF();
      router.replace(`/editor/${resume.id}`);
    }, 500);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoExport]);

  const onPreview = tab === "preview";

  return (
    <div className="flex h-screen flex-col">
      <header className="flex flex-col gap-3 border-b p-4 sm:flex-row sm:items-center sm:justify-between">
        <Input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Titulo do curriculo"
          className="border-transparent bg-transparent text-lg font-semibold hover:border-input focus-visible:border-input sm:max-w-xs"
        />
        <div className="flex flex-wrap items-center gap-3">
          <TemplatePicker value={templateId} onChange={setTemplateId} />
          <SaveStatusBadge status={saveStatus} />
          <ExportButton
            onExport={exportPDF}
            isExporting={isExporting}
            onPreview={onPreview}
          />
          {resume.is_base && (
            <>
              <Link
                href={`/editor/${resume.id}/cover-letter`}
                className={buttonVariants({ variant: "outline", size: "sm" })}
              >
                <FileText className="size-4" />
                Carta de apresentacao
              </Link>
              <Link
                href={`/editor/${resume.id}/cargos`}
                className={buttonVariants({ variant: "outline", size: "sm" })}
              >
                <Target className="size-4" />
                Cargos ideais
              </Link>
              <Link
                href={`/editor/${resume.id}/otimizar`}
                className={buttonVariants({ size: "sm" })}
              >
                <Sparkles className="size-4" />
                Otimizar para vaga
                {credits === 0 && (
                  <Badge variant="destructive" className="ml-1 px-1.5 py-0 text-[10px]">
                    0
                  </Badge>
                )}
              </Link>
            </>
          )}
        </div>
      </header>

      {atsVersions.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 border-b bg-muted/30 px-4 py-2 text-xs">
          <span className="text-muted-foreground">Versoes ATS:</span>
          {atsVersions.map((v) => (
            <Link
              key={v.id}
              href={`/editor/${v.id}/resultado`}
              className="inline-flex items-center gap-1.5 rounded-full border bg-background px-2 py-0.5 hover:bg-accent"
            >
              {v.ats_score != null && (
                <span
                  className={cn(
                    "rounded-sm border px-1 text-[10px] font-medium",
                    scoreBadgeClass(v.ats_score),
                  )}
                >
                  {v.ats_score}
                </span>
              )}
              <span className="text-muted-foreground">
                {formatDate(v.created_at)}
              </span>
            </Link>
          ))}
        </div>
      )}

      <Tabs
        value={tab}
        onValueChange={setTab}
        className="flex flex-1 flex-col overflow-hidden"
      >
        <TabsList className="mx-4 mt-4 self-start">
          <TabsTrigger value="editar">Editar</TabsTrigger>
          <TabsTrigger value="preview">Preview</TabsTrigger>
        </TabsList>
        <TabsContent value="editar" className="flex-1 overflow-auto p-4">
          <FormularioEditor content={content} onChange={setContent} />
        </TabsContent>
        <TabsContent value="preview" className="flex-1 overflow-hidden">
          <ResumePreview content={content} template={templateId} />
        </TabsContent>
      </Tabs>
    </div>
  );
}

function ExportButton({
  onExport,
  isExporting,
  onPreview,
}: {
  onExport: () => void;
  isExporting: boolean;
  onPreview: boolean;
}) {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger
          render={
            <Button
              variant="outline"
              size="sm"
              onClick={onExport}
              disabled={isExporting}
            >
              {isExporting ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <Download className="size-4" />
              )}
              {isExporting ? "Gerando PDF..." : "Exportar PDF"}
            </Button>
          }
        />
        {!onPreview && (
          <TooltipContent>Abra a aba Preview para exportar</TooltipContent>
        )}
      </Tooltip>
    </TooltipProvider>
  );
}

function SaveStatusBadge({ status }: { status: SaveStatus }) {
  if (status === "idle") return null;
  if (status === "saving")
    return (
      <span className="flex items-center gap-1 text-xs text-muted-foreground">
        <Loader2 className="size-3 animate-spin" />
        Salvando...
      </span>
    );
  if (status === "saved")
    return (
      <span className="text-xs text-emerald-600 dark:text-emerald-500">Salvo</span>
    );
  return <span className="text-xs text-destructive">Erro ao salvar</span>;
}
