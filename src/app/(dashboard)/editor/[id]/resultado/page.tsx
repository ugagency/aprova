import { redirect } from "next/navigation";
import { getResume } from "@/actions/resume";
import { ResultadoATS } from "@/components/ats/ResultadoATS";

export default async function ResultadoPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const version = await getResume(id);
  if (!version) redirect("/editor");
  if (version.is_base) redirect(`/editor/${id}`);
  if (!version.parent_id) redirect("/editor");

  const base = await getResume(version.parent_id);
  if (!base) redirect("/editor");

  return <ResultadoATS version={version} base={base} />;
}
