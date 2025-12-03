"use client";
import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/layout/PageHeader";
import Link from "next/link";

export default function ReportsPage() {
  const links = [
    { href: "/contracts", label: "Relatório de contratos" },
    { href: "/finances", label: "Relatório financeiro" },
    { href: "/payouts", label: "Extratos de repasse" },
    { href: "/dimob", label: "Base DIMOB/Informes" },
  ];
  return (
    <section className="p-6">
      <PageHeader title="Relatórios" />
      <Card className="mt-4">
        <CardContent>
          <ul className="text-sm">
            {links.map((l) => (
              <li key={l.href} className="py-1"><Link href={l.href} className="text-sky-700 hover:underline">{l.label}</Link></li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </section>
  );
}
