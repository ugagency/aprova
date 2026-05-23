import Link from "next/link";
import { FileText, Plus, Sparkles, Target } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatDate } from "@/lib/utils";

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const [resumesResult, profileResult] = await Promise.all([
    supabase
      .from("resumes")
      .select("id, title, updated_at, is_base")
      .eq("user_id", user.id)
      .order("updated_at", { ascending: false }),
    supabase.from("profiles").select("credits").eq("id", user.id).single(),
  ]);

  const allResumes = resumesResult.data ?? [];
  const baseResumes = allResumes.filter((r) => r.is_base);
  const atsResumes = allResumes.filter((r) => !r.is_base);
  const recent = baseResumes.slice(0, 5);
  const credits = profileResult.data?.credits ?? 0;

  return (
    <div className="space-y-8 p-6 md:p-8">
      <header>
        <h1 className="text-2xl font-semibold">
          Ola, {user.email?.split("@")[0] ?? ""}
        </h1>
        <p className="text-sm text-muted-foreground">Continue de onde parou.</p>
      </header>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Curriculos criados
            </CardTitle>
          </CardHeader>
          <CardContent className="text-3xl font-semibold">
            {baseResumes.length}
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Analises ATS
            </CardTitle>
          </CardHeader>
          <CardContent className="text-3xl font-semibold">
            {atsResumes.length}
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Creditos disponiveis
            </CardTitle>
          </CardHeader>
          <CardContent className="text-3xl font-semibold">{credits}</CardContent>
        </Card>
      </div>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Seus curriculos</h2>
          <Link href="/editor" className={buttonVariants()}>
            <Plus className="size-4" />
            Criar novo curriculo
          </Link>
        </div>

        {recent.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center gap-3 py-12 text-center">
              <FileText className="size-8 text-muted-foreground" />
              <p className="text-sm text-muted-foreground">
                Voce ainda nao criou nenhum curriculo.
              </p>
              <Link href="/editor" className={buttonVariants()}>
                Criar meu primeiro curriculo
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-3">
            {recent.map((resume) => (
              <Card key={resume.id}>
                <CardContent className="flex items-center justify-between gap-4 p-4">
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium">{resume.title}</p>
                    <p className="text-xs text-muted-foreground">
                      Atualizado em {formatDate(resume.updated_at)}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Link
                      href={`/editor/${resume.id}`}
                      className={buttonVariants({ variant: "outline", size: "sm" })}
                    >
                      Editar
                    </Link>
                    <Link
                      href={`/editor/${resume.id}/cargos`}
                      className={buttonVariants({ variant: "ghost", size: "sm" })}
                    >
                      <Target className="size-3" />
                      Cargos
                    </Link>
                    <Link
                      href={`/editor/${resume.id}/otimizar`}
                      className={buttonVariants({ variant: "ghost", size: "sm" })}
                    >
                      <Sparkles className="size-3" />
                      Otimizar
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
