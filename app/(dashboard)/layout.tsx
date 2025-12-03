import type { ReactNode } from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { Topbar } from "@/components/layout/Topbar";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="bg-gradient-to-b from-white to-sky-50 dark:from-black dark:to-neutral-900 min-h-screen">
      <Sidebar />
      <Topbar />
      <main className="pl-64 pt-12 h-[calc(100vh-3rem)] overflow-y-auto">{children}</main>
    </div>
  );
}
