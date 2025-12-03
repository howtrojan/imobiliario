"use client";
import { useMemo, useState } from "react";
import { Table, THead, TR, TH, TBody, TD } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/layout/PageHeader";
import type { Payout, Charge } from "@/types/models";
import { demoCharges, demoPayouts } from "@/lib/demo";
import { useCompany } from "@/components/providers/CompanyProvider";

export default function PayoutsPage() {
  const { companyId } = useCompany();
  const [payouts, setPayouts] = useState<Payout[]>(demoPayouts.filter((p) => p.companyId === companyId));
  const chargesPago: Charge[] = useMemo(() => demoCharges.filter((c) => c.companyId === companyId && c.status === "Pago"), [companyId]);

  function gerarFechamento() {
    // demo: gera um repasse com base nas cobranças pagas
    const totalBruto = chargesPago.reduce((sum, c) => sum + c.valorTotal, 0);
    const totalTaxas = Math.round(totalBruto * 0.1);
    const novo: Payout = {
      id: crypto.randomUUID(),
      companyId,
      ownerId: "own1",
      periodo: new Date().toISOString().slice(0, 7),
      chargesIncluidas: chargesPago.map((c) => c.id),
      valorBruto: totalBruto,
      totalTaxas,
      valorLiquido: totalBruto - totalTaxas,
      status: "Pendente",
    };
    setPayouts((prev) => [novo, ...prev]);
  }

  function marcarRepassado(id: string) {
    setPayouts((prev) => prev.map((p) => (p.id === id ? { ...p, status: "Pago" } : p)));
  }

  return (
    <section className="p-6">
      <PageHeader title="Repasses">
        <Button onClick={gerarFechamento}>Gerar fechamento (demo)</Button>
      </PageHeader>
      <Card className="mt-4">
        <CardContent>
          <Table>
            <THead>
              <TR>
                <TH>Período</TH>
                <TH>Proprietário</TH>
                <TH>Bruto</TH>
                <TH>Taxas</TH>
                <TH>Líquido</TH>
                <TH>Status</TH>
                <TH>Ações</TH>
              </TR>
            </THead>
            <TBody>
              {payouts.map((p) => (
                <TR key={p.id}>
                  <TD>{p.periodo}</TD>
                  <TD>{p.ownerId}</TD>
                  <TD>{`R$ ${p.valorBruto.toLocaleString("pt-BR")}`}</TD>
                  <TD>{`R$ ${p.totalTaxas.toLocaleString("pt-BR")}`}</TD>
                  <TD>{`R$ ${p.valorLiquido.toLocaleString("pt-BR")}`}</TD>
                  <TD>{p.status}</TD>
                  <TD>
                    <Button size="sm" onClick={() => marcarRepassado(p.id)}>Marcar repassado</Button>
                  </TD>
                </TR>
              ))}
            </TBody>
          </Table>
        </CardContent>
      </Card>
    </section>
  );
}
