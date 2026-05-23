import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DownloadPDFButton } from "@/components/resume/DownloadPDFButton";
import { scoreBadgeClass } from "@/lib/score-utils";
import { cn, formatDate, truncate } from "@/lib/utils";

type AtsVersion = {
  id: string;
  ats_score: number | null;
  job_description: string | null;
  created_at: string;
};

type BaseRow = {
  id: string;
  title: string;
  updated_at: string;
  ats_versions: AtsVersion[];
};

export default async function HistoricoPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data } = await supabase
    .from("resumes")
    .select(
      "id, title, updated_at, ats_versions:resumes!parent_id(id, ats_score, job_description, created_at)",
    )
    .eq("user_id", user.id)
    .eq("is_base", true)
    .order("updated_at", { ascending: false });

  const bases = (data ?? []) as unknown as BaseRow[];

  if (bases.length === 0) {
    return (
      <div className="space-y-6 p-6 md:p-8">
        <h1 className="text-2xl font-semibold">Historico</h1>
        <Card>
          <CardContent className="py-12 text-center text-sm text-muted-foreground">
            Crie seu primeiro curriculo para comecar.
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-6 md:p-8">
      <h1 className="text-2xl font-semibold">Historico</h1>

      <div className="space-y-4">
        {bases.map((base) => {
          const versions = [...base.ats_versions].sort((a, b) =>
            b.created_at.localeCompare(a.created_at),
          );
          return (
            <Card key={base.id}>
              <CardHeader>
                <CardTitle className="flex items-center justify-between gap-3">
                  <span className="truncate">{base.title}</span>
                  <Link
                    href={`/editor/${base.id}`}
                    className={buttonVariants({ variant: "outline", size: "sm" })}
                  >
                    Abrir base
                  </Link>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {versions.length === 0 ? (
                  <p className="text-sm text-muted-foreground">
                    Nenhuma analise gerada ainda
                  </p>
                ) : (
                  <ul className="divide-y">
                    {versions.map((v) => (
                      <li
                        key={v.id}
                        className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div className="min-w-0 space-y-1">
                          <div className="flex items-center gap-2">
                            {v.ats_score != null && (
                              <Badge
                                className={cn(
                                  "border",
                                  scoreBadgeClass(v.ats_score),
                                )}
                              >
                                {v.ats_score}/100
                              </Badge>
                            )}
                            <span className="text-xs text-muted-foreground">
                              {formatDate(v.created_at)}
                            </span>
                          </div>
                          {v.job_description && (
                            <p className="line-clamp-1 text-xs text-muted-foreground">
                              {truncate(v.job_description, 80)}
                            </p>
                          )}
                        </div>
                        <div className="flex gap-2">
                          <Link
                            href={`/editor/${v.id}/resultado`}
                            className={buttonVariants({
                              variant: "outline",
                              size: "sm",
                            })}
                          >
                            Ver analise
                          </Link>
                          <DownloadPDFButton resumeId={v.id} />
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
