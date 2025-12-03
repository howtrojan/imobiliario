"use client";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import Link from "next/link";
import { useCompany } from "@/components/providers/CompanyProvider";
import { useEffect, useState } from "react";

export function Topbar() {
  const { companyId } = useCompany();
  const [userEmail, setUserEmail] = useState<string>("Demo");
  useEffect(() => {
    const v = localStorage.getItem("userEmail");
    if (v) setUserEmail(v);
  }, []);
  return (
    <header className="fixed left-64 right-0 top-0 h-12 z-20 border-b border-neutral-200 bg-white/80 dark:bg-black/60 backdrop-blur supports-[backdrop-filter]:bg-white/60 flex items-center justify-between px-4 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="font-medium">{companyId}</div>
        <Link href="/settings" className="text-sm underline">Configurar</Link>
      </div>
      <div className="flex items-center gap-3">
        <div className="text-sm text-neutral-600">{userEmail}</div>
        <ThemeToggle />
        <button className="text-sm px-2 py-1 rounded-md hover:bg-neutral-100" onClick={() => { localStorage.removeItem("userEmail"); window.location.href = "/login"; }}>Sair</button>
      </div>
  </header>
);
}
