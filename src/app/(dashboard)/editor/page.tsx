import { Plus } from "lucide-react";
import { createResume, listResumes } from "@/actions/resume";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ImportResumeDialog } from "@/components/editor/ImportResumeDialog";
import { ResumeCard } from "@/components/resume/ResumeCard";

export default async function EditorListPage() {
  const resumes = await listResumes();

  return (
    <div className="space-y-6 p-6 md:p-8">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-semibold">Meus Curriculos</h1>
        <div className="flex gap-2">
          <ImportResumeDialog />
          <form action={createResume}>
            <Button type="submit">
              <Plus className="size-4" />
              Novo curriculo
            </Button>
          </form>
        </div>
      </header>

      {resumes.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center gap-3 py-12 text-center">
            <p className="text-sm text-muted-foreground">
              Voce ainda nao tem nenhum curriculo.
            </p>
            <form action={createResume}>
              <Button type="submit">Criar meu primeiro curriculo</Button>
            </form>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {resumes.map((r) => (
            <ResumeCard
              key={r.id}
              resume={{
                id: r.id,
                title: r.title,
                template_id: r.template_id,
                updated_at: r.updated_at,
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
