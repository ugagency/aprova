import Link from "next/link";
import { FileText, History, LayoutDashboard } from "lucide-react";
import { signOut } from "@/actions/auth";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Logo } from "@/components/shared/Logo";

const links = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/editor", label: "Editor", icon: FileText },
  { href: "/historico", label: "Historico", icon: History },
];

export function DashboardSidebar({
  email,
  credits,
}: {
  email: string;
  credits: number;
}) {
  return (
    <div className="flex h-full flex-col p-4">
      <Link href="/dashboard" className="mb-6 px-2">
        <Logo size="md" variant="full" />
      </Link>

      <nav className="flex flex-1 flex-col gap-1">
        {links.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className="flex items-center gap-2 rounded-md px-2 py-2 text-sm hover:bg-accent"
          >
            <Icon className="size-4" />
            {label}
          </Link>
        ))}
      </nav>

      <Separator className="my-3" />

      <div className="space-y-3 px-2">
        <p className="truncate text-xs text-muted-foreground" title={email}>
          {email}
        </p>
        <Badge variant="secondary" className="w-full justify-center">
          {credits} credito{credits === 1 ? "" : "s"} ATS
        </Badge>
        <form action={signOut}>
          <Button type="submit" variant="outline" size="sm" className="w-full">
            Sair
          </Button>
        </form>
      </div>
    </div>
  );
}
