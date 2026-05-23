"use client";

import { useRouter } from "next/navigation";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";

export function DownloadPDFButton({ resumeId }: { resumeId: string }) {
  const router = useRouter();

  return (
    <Button
      size="sm"
      variant="ghost"
      onClick={() => router.push(`/editor/${resumeId}?autoExport=true`)}
    >
      <Download className="size-4" />
      Baixar PDF
    </Button>
  );
}
