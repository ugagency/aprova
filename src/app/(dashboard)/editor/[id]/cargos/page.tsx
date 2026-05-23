import { redirect } from "next/navigation";
import { getResume } from "@/actions/resume";
import { CargosClient } from "@/components/career/CargosClient";

export default async function CargosPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const resume = await getResume(id);
  if (!resume) redirect("/editor");
  if (!resume.is_base) redirect(`/editor/${id}`);

  const content = resume.content;
  const resumeIsEmpty =
    !content.personal?.name &&
    (content.experience?.length ?? 0) === 0 &&
    (content.skills?.length ?? 0) === 0;

  return (
    <CargosClient
      resumeId={resume.id}
      resumeTitle={resume.title}
      resumeIsEmpty={resumeIsEmpty}
    />
  );
}
