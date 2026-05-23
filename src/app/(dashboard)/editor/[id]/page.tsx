import { redirect } from "next/navigation";
import { getResume, listATSVersions } from "@/actions/resume";
import { createClient } from "@/lib/supabase/server";
import { EditorClient } from "@/components/editor/EditorClient";

export default async function EditorPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const resume = await getResume(id);
  if (!resume) redirect("/editor");
  if (!resume.is_base) redirect("/editor");

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const [atsVersions, profileResult] = await Promise.all([
    listATSVersions(resume.id),
    user
      ? supabase.from("profiles").select("credits").eq("id", user.id).single()
      : Promise.resolve({ data: null }),
  ]);

  const credits = profileResult.data?.credits ?? 0;

  return (
    <EditorClient
      resume={resume}
      atsVersions={atsVersions}
      credits={credits}
    />
  );
}
