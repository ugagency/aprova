import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { formatDate } from "@/lib/utils";
import type { Resume } from "@/types";
import { DeleteResumeButton } from "./DeleteResumeButton";

export function ResumeCard({
  resume,
}: {
  resume: Pick<Resume, "id" | "title" | "template_id" | "updated_at">;
}) {
  return (
    <Card>
      <CardContent className="flex flex-col gap-3 p-4">
        <div className="space-y-1.5">
          <p className="line-clamp-1 font-semibold">{resume.title}</p>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="text-xs">
              {resume.template_id}
            </Badge>
            <span className="text-xs text-muted-foreground">
              Atualizado em {formatDate(resume.updated_at)}
            </span>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <Link
            href={`/editor/${resume.id}`}
            className={buttonVariants({ size: "sm" })}
          >
            Editar
          </Link>
          <DeleteResumeButton id={resume.id} title={resume.title} />
        </div>
      </CardContent>
    </Card>
  );
}
