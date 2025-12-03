"use client";
import { createContext, useContext, useEffect, useState } from "react";

interface CompanyCtx { companyId: string; setCompanyId: (id: string) => void }
const Ctx = createContext<CompanyCtx | null>(null);

export function CompanyProvider({ children }: { children: React.ReactNode }) {
  const [companyId, setCompanyId] = useState<string>("demo-company");
  useEffect(() => {
    const saved = localStorage.getItem("companyId");
    if (saved) setCompanyId(saved);
  }, []);
  useEffect(() => {
    localStorage.setItem("companyId", companyId);
  }, [companyId]);
  return <Ctx.Provider value={{ companyId, setCompanyId }}>{children}</Ctx.Provider>;
}

export function useCompany() {
  const v = useContext(Ctx);
  if (!v) throw new Error("CompanyProvider ausente");
  return v;
}

