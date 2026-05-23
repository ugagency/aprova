import { redirect } from "next/navigation";
import { getResume } from "@/actions/resume";
import { isDevBypassActive } from "@/lib/ats-flags";
import { createClient } from "@/lib/supabase/server";
import { OtimizarClient } from "@/components/ats/OtimizarClient";

export default async function OtimizarPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const resume = await getResume(id);
  if (!resume) redirect("/editor");
  if (!resume.is_base) redirect(`/editor/${id}`);

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("credits")
    .eq("id", user.id)
    .single();

  return (
    <OtimizarClient
      resumeId={resume.id}
      resumeTitle={resume.title}
      credits={profile?.credits ?? 0}
      bypassActive={isDevBypassActive()}
    />
  );
}
