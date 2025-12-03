"use client";
import { useMemo, useState } from "react";
import { Table, THead, TR, TH, TBody, TD } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/layout/PageHeader";
import type { ContratoLocacao } from "@/types/models";
import { demoContracts } from "@/lib/demo";
import { useCompany } from "@/components/providers/CompanyProvider";

export default function AdjustmentsPage() {
  const { companyId } = useCompany();
  const [percent, setPercent] = useState<number>(6);
  const [contracts, setContracts] = useState<ContratoLocacao[]>(demoContracts.filter((c) => c.companyId === companyId));
  const elegiveis = useMemo(() => contracts.filter((c) => c.status === "ativo"), [contracts]);

  function aplicarReajuste() {
    setContracts((prev) => prev.map((c) => {
      if (c.status !== "ativo") return c;
      return { ...c, valorAluguel: Math.round(c.valorAluguel * (1 + percent / 100)) };
    }));
  }

  return (
    <section className="p-6">
      <PageHeader title="Reajustes">
        <div className="flex items-center gap-2">
          <Input type="number" value={percent} onChange={(e) => setPercent(Number(e.target.value))} className="w-28" />
          <Button onClick={aplicarReajuste}>Aplicar (%)</Button>
        </div>
      </PageHeader>
      <Card className="mt-4">
        <CardContent>
          <Table>
            <THead>
              <TR>
                <TH>Contrato</TH>
                <TH>Inquilino</TH>
                <TH>Aluguel atual</TH>
                <TH>Status</TH>
              </TR>
            </THead>
            <TBody>
              {elegiveis.map((c) => (
                <TR key={c.id}>
                  <TD>{c.id}</TD>
                  <TD>{c.inquilinoId}</TD>
                  <TD>{`R$ ${c.valorAluguel.toLocaleString("pt-BR")}`}</TD>
                  <TD>{c.status}</TD>
                </TR>
              ))}
            </TBody>
          </Table>
        </CardContent>
      </Card>
    </section>
  );
}
