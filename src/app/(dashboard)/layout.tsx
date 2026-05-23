import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { DashboardSidebar } from "@/components/shared/dashboard-sidebar";
import { Logo } from "@/components/shared/Logo";
import { MobileNav } from "@/components/shared/mobile-nav";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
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

  const email = user.email ?? "";
  const credits = profile?.credits ?? 0;
  const sidebar = <DashboardSidebar email={email} credits={credits} />;

  return (
    <div className="flex min-h-screen">
      <aside className="hidden w-64 border-r bg-muted/30 md:block">{sidebar}</aside>
      <div className="flex flex-1 flex-col">
        <header className="flex items-center gap-2 border-b p-3 md:hidden">
          <MobileNav>{sidebar}</MobileNav>
          <Logo size="sm" variant="full" />
        </header>
        <main className="flex-1">{children}</main>
      </div>
    </div>
  );
}
