"use client";

import { useEffect, useRef, useState } from "react";
import type { ResumeContent, ResumeTemplate } from "@/types";
import { TemplateCorporate } from "./templates/TemplateCorporate";
import { TemplateCreative } from "./templates/TemplateCreative";
import { TemplateMinimal } from "./templates/TemplateMinimal";
import { TemplateModern } from "./templates/TemplateModern";

const A4_WIDTH = 794;
const A4_HEIGHT = 1123;

const TEMPLATES = {
  modern: TemplateModern,
  corporate: TemplateCorporate,
  minimal: TemplateMinimal,
  creative: TemplateCreative,
} as const;

export function ResumePreview({
  content,
  template,
}: {
  content: ResumeContent;
  template: ResumeTemplate;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const w = entry.contentRect.width - 64;
      setScale(Math.max(0.4, Math.min(1, w / A4_WIDTH)));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const TemplateComponent = TEMPLATES[template] ?? TemplateModern;

  return (
    <div
      ref={containerRef}
      className="h-full overflow-y-auto bg-gray-100 p-8 dark:bg-zinc-900"
    >
      <div
        className="mx-auto bg-white shadow-lg ring-1 ring-black/5"
        style={{
          width: A4_WIDTH,
          minHeight: A4_HEIGHT,
          transform: `scale(${scale})`,
          transformOrigin: "top center",
          marginBottom: A4_HEIGHT * scale - A4_HEIGHT,
        }}
      >
        <TemplateComponent content={content} />
      </div>
    </div>
  );
}
