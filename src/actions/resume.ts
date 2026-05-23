"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import type { Resume, ResumeContent, ResumeTemplate } from "@/types";

const EMPTY_CONTENT: ResumeContent = {
  personal: {
    name: "",
    email: "",
    phone: "",
    location: "",
    linkedin: "",
    website: "",
    summary: "",
  },
  experience: [],
  education: [],
  skills: [],
  languages: [],
  certifications: [],
  ats_analysis: {
    keywords_found: [],
    keywords_missing: [],
    gaps_by_section: {},
  },
};

async function getUserOrRedirect() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  return { supabase, user };
}

export async function createResume(_?: FormData): Promise<void> {
  const { supabase, user } = await getUserOrRedirect();

  const { data, error } = await supabase
    .from("resumes")
    .insert({
      user_id: user.id,
      title: "Novo Curriculo",
      is_base: true,
      content: EMPTY_CONTENT,
    })
    .select("id")
    .single();

  if (error || !data) {
    redirect("/editor?error=create_failed");
  }

  revalidatePath("/editor");
  revalidatePath("/dashboard");
  redirect(`/editor/${data.id}`);
}

export async function getResume(id: string): Promise<Resume | null> {
  const { supabase, user } = await getUserOrRedirect();

  const { data, error } = await supabase
    .from("resumes")
    .select("*")
    .eq("id", id)
    .eq("user_id", user.id)
    .maybeSingle();

  if (error || !data) return null;
  return data as unknown as Resume;
}

export async function updateResume(
  id: string,
  payload: {
    title?: string;
    content?: ResumeContent;
    template_id?: ResumeTemplate;
  },
): Promise<{ error?: string }> {
  const { supabase, user } = await getUserOrRedirect();

  const { error } = await supabase
    .from("resumes")
    .update(payload)
    .eq("id", id)
    .eq("user_id", user.id);

  if (error) return { error: "Falha ao salvar alteracoes" };

  revalidatePath("/editor");
  revalidatePath("/dashboard");
  return {};
}

export async function deleteResume(id: string): Promise<{ error?: string }> {
  const { supabase, user } = await getUserOrRedirect();

  const { error } = await supabase
    .from("resumes")
    .delete()
    .eq("id", id)
    .eq("user_id", user.id)
    .eq("is_base", true);

  if (error) return { error: "Falha ao excluir curriculo" };

  revalidatePath("/editor");
  revalidatePath("/dashboard");
  revalidatePath("/historico");
  redirect("/editor");
}

export async function listResumes(): Promise<Resume[]> {
  const { supabase, user } = await getUserOrRedirect();

  const { data } = await supabase
    .from("resumes")
    .select("id, title, template_id, ats_score, updated_at, content, is_base, user_id, parent_id, job_description, created_at")
    .eq("user_id", user.id)
    .eq("is_base", true)
    .order("updated_at", { ascending: false });

  return (data ?? []) as unknown as Resume[];
}

export async function createResumeFromImport(
  content: ResumeContent,
  title: string,
): Promise<{ id: string } | { error: string }> {
  const { supabase, user } = await getUserOrRedirect();

  const cleanTitle = title.trim() || "Curriculo Importado";

  const { data, error } = await supabase
    .from("resumes")
    .insert({
      user_id: user.id,
      title: cleanTitle,
      is_base: true,
      content,
    })
    .select("id")
    .single();

  if (error || !data) {
    return { error: "Nao foi possivel salvar o curriculo importado" };
  }

  revalidatePath("/editor");
  revalidatePath("/dashboard");
  return { id: data.id };
}

export async function listATSVersions(parentId: string): Promise<Resume[]> {
  const { supabase, user } = await getUserOrRedirect();

  const { data } = await supabase
    .from("resumes")
    .select("*")
    .eq("parent_id", parentId)
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  return (data ?? []) as unknown as Resume[];
}
