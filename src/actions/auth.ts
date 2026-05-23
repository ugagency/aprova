"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";

const authSchema = z.object({
  email: z.email("Email invalido"),
  password: z.string().min(6, "Senha deve ter pelo menos 6 caracteres"),
});

function translateAuthError(message: string): string {
  const m = message.toLowerCase();
  if (m.includes("invalid login credentials")) return "Email ou senha incorretos";
  if (m.includes("user already registered") || m.includes("already been registered"))
    return "Este email ja esta cadastrado";
  if (m.includes("email not confirmed")) return "Confirme seu email antes de entrar";
  if (m.includes("password should be at least")) return "Senha muito curta";
  if (m.includes("rate limit") || m.includes("too many"))
    return "Muitas tentativas. Aguarde alguns minutos";
  if (m.includes("network") || m.includes("fetch")) return "Falha de rede. Tente novamente";
  return "Erro de autenticacao. Tente novamente";
}

export async function signUp(formData: FormData): Promise<{ error?: string }> {
  const parsed = authSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const supabase = await createClient();
  const { error } = await supabase.auth.signUp({
    email: parsed.data.email,
    password: parsed.data.password,
  });
  if (error) return { error: translateAuthError(error.message) };

  redirect("/dashboard");
}

export async function signIn(formData: FormData): Promise<{ error?: string }> {
  const parsed = authSchema
    .pick({ email: true })
    .extend({ password: z.string().min(1, "Informe sua senha") })
    .safeParse({
      email: formData.get("email"),
      password: formData.get("password"),
    });
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({
    email: parsed.data.email,
    password: parsed.data.password,
  });
  if (error) return { error: "Email ou senha incorretos" };

  redirect("/dashboard");
}

export async function signInWithGoogle(): Promise<{ error?: string }> {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: `${process.env.NEXT_PUBLIC_APP_URL}/auth/callback`,
    },
  });
  if (error) return { error: translateAuthError(error.message) };
  if (data.url) redirect(data.url);
  return { error: "Falha ao iniciar login com Google" };
}

export async function signOut(_?: FormData): Promise<void> {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}
