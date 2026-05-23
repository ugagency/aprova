import { redirect } from "next/navigation";
import { getResume } from "@/actions/resume";
import { CoverLetterClient } from "@/components/ats/CoverLetterClient";

export default async function CoverLetterPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ from?: string }>;
}) {
  const { id } = await params;
  const { from } = await searchParams;

  const resume = await getResume(id);
  if (!resume) redirect("/editor");

  let defaultJobDescription = "";
  if (from) {
    const fromResume = await getResume(from);
    if (fromResume?.job_description) {
      defaultJobDescription = fromResume.job_description;
    }
  } else if (resume.job_description) {
    // Caso o id seja de uma versao ATS, usar sua job_description
    defaultJobDescription = resume.job_description;
  }

  return (
    <CoverLetterClient
      resumeId={resume.id}
      resumeTitle={resume.title}
      candidateName={resume.content.personal.name || resume.title}
      defaultJobDescription={defaultJobDescription}
    />
  );
}
