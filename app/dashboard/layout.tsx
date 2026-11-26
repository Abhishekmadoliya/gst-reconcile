import type { Metadata } from "next";
import DashboardShell from "@/components/dashboard/DashboardShell";
import AuthInitializer from "@/components/auth/AuthInitializer";
import { getServerUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Workspace Dashboard | TaxSolver",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const initialUser = await getServerUser();

  return (
    <AuthInitializer initialUser={initialUser}>
      <DashboardShell>{children}</DashboardShell>
    </AuthInitializer>
  );
}
