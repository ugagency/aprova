"use client";

import { useEffect, useRef, useState } from "react";
import { updateResume } from "@/actions/resume";
import type { ResumeContent, ResumeTemplate } from "@/types";

export type SaveStatus = "idle" | "saving" | "saved" | "error";

type AutoSaveData = {
  title: string;
  content: ResumeContent;
  templateId: ResumeTemplate;
};

export function useAutoSave(data: AutoSaveData, resumeId: string) {
  const [saveStatus, setSaveStatus] = useState<SaveStatus>("idle");
  const saveTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const idleTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    if (saveTimeout.current) clearTimeout(saveTimeout.current);
    if (idleTimeout.current) clearTimeout(idleTimeout.current);

    saveTimeout.current = setTimeout(async () => {
      setSaveStatus("saving");
      const result = await updateResume(resumeId, {
        title: data.title,
        content: data.content,
        template_id: data.templateId,
      });
      setSaveStatus(result?.error ? "error" : "saved");
      idleTimeout.current = setTimeout(() => setSaveStatus("idle"), 2000);
    }, 1500);

    return () => {
      if (saveTimeout.current) clearTimeout(saveTimeout.current);
    };
  }, [data.title, data.content, data.templateId, resumeId]);

  return { saveStatus, setSaveStatus };
}
