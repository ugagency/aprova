import Link from "next/link";
import { CadastroForm } from "@/components/auth/cadastro-form";
import { GoogleButton } from "@/components/auth/google-button";
import { Logo } from "@/components/shared/Logo";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export default function CadastroPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-12">
      <Card className="w-full max-w-sm">
        <CardHeader className="flex flex-col items-center gap-3 text-center">
          <Logo size="lg" variant="full" />
          <CardTitle>Criar conta</CardTitle>
          <CardDescription>Comece a montar seu curriculo agora.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <CadastroForm />
          <div className="relative py-1">
            <Separator />
            <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-card px-2 text-xs text-muted-foreground">
              ou
            </span>
          </div>
          <GoogleButton />
          <p className="text-center text-sm text-muted-foreground">
            Ja tem conta?{" "}
            <Link href="/login" className="underline">
              Entrar
            </Link>
          </p>
        </CardContent>
      </Card>
    </main>
  );
}
