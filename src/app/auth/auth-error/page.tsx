import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

export default function AuthErrorPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-12">
      <Card className="w-full max-w-sm text-center">
        <CardHeader>
          <CardTitle>Ocorreu um erro na autenticacao</CardTitle>
          <CardDescription>
            Nao conseguimos completar seu login. Tente novamente.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Link href="/login" className={cn(buttonVariants(), "w-full")}>
            Tentar novamente
          </Link>
        </CardContent>
      </Card>
    </main>
  );
}
