"use client";
import Link from "next/link";
import { Building2, FileText, Home, Landmark, Users, Wallet, Settings, ClipboardList, DollarSign, TrendingUp, AlertTriangle, Calendar, ClipboardCheck, BarChart3, Bell, Wrench, FileSpreadsheet } from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
  { href: "/dashboard", label: "Dashboard", icon: Home },
  { href: "/properties", label: "Imóveis", icon: Building2 },
  { href: "/contracts", label: "Contratos", icon: FileText },
  { href: "/finances", label: "Financeiro", icon: Wallet },
  { href: "/owners", label: "Proprietários", icon: Landmark },
  { href: "/tenants", label: "Inquilinos", icon: Users },
  { href: "/crm", label: "CRM", icon: ClipboardList },
  { href: "/payouts", label: "Repasses", icon: DollarSign },
  { href: "/adjustments", label: "Reajustes", icon: TrendingUp },
  { href: "/aging", label: "Inadimplência", icon: AlertTriangle },
  { href: "/inspections", label: "Vistorias", icon: ClipboardCheck },
  { href: "/calendar", label: "Agenda", icon: Calendar },
  { href: "/leads", label: "Leads", icon: ClipboardList },
  { href: "/proposals", label: "Propostas", icon: FileText },
  { href: "/tickets", label: "Manutenção", icon: Wrench },
  { href: "/notifications", label: "Notificações", icon: Bell },
  { href: "/users", label: "Usuários", icon: Users },
  { href: "/reports", label: "Relatórios", icon: BarChart3 },
  { href: "/dimob", label: "DIMOB/Informes", icon: FileSpreadsheet },
  { href: "/settings", label: "Configurações", icon: Settings },
];

export function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 h-screen w-64 border-r border-neutral-200 bg-gradient-to-b from-white to-sky-50 dark:from-black dark:to-neutral-900 overflow-y-auto">
      <div className="p-4 font-semibold flex items-center gap-2">
        <img src="/logo.svg" alt="Logo" className="h-6" />
        <span>ERP Imobiliário</span>
      </div>
      <nav className="space-y-1 px-2 pb-4">
        {items.map((item) => (
          <Link key={item.href} href={item.href} className={cn("flex items-center gap-3 px-3 py-2 rounded-md hover:bg-sky-100 text-neutral-800")}> 
            <span className="h-7 w-7 rounded-md bg-sky-50 text-sky-700 flex items-center justify-center"><item.icon size={16} /></span>
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>
    </aside>
  );
}
