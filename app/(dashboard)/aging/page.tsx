"use client";
import { useMemo } from "react";
import { Table, THead, TR, TH, TBody, TD } from "@/components/ui/table";
import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/layout/PageHeader";
import type { Charge } from "@/types/models";
import { demoCharges } from "@/lib/demo";
import { useCompany } from "@/components/providers/CompanyProvider";

export default function AgingPage() {
  const { companyId } = useCompany();
  const charges: Charge[] = useMemo(() => demoCharges.filter((c) => c.companyId === companyId), [companyId]);
  const agora = new Date();
  const atrasadas = useMemo(() => charges.map((c) => {
    const venc = new Date(c.vencimento);
    const dias = Math.max(0, Math.floor((agora.getTime() - venc.getTime()) / (1000 * 60 * 60 * 24)));
    const faixa = dias === 0 ? "Em dia" : dias <= 30 ? "0-30" : dias <= 60 ? "31-60" : dias <= 90 ? "61-90" : ">90";
    return { ...c, diasAtraso: dias, faixa } as Charge & { diasAtraso: number; faixa: string };
  }).filter((c) => c.diasAtraso > 0 || c.status === "Atrasado"), [charges]);

  return (
    <section className="p-6">
      <PageHeader title="Inadimplência" />
      <Card className="mt-4">
        <CardContent>
          <Table>
            <THead>
              <TR>
                <TH>Competência</TH>
                <TH>Inquilino</TH>
                <TH>Dias atraso</TH>
                <TH>Faixa</TH>
                <TH>Valor</TH>
              </TR>
            </THead>
            <TBody>
              {atrasadas.map((c) => (
                <TR key={c.id}>
                  <TD>{c.competencia}</TD>
                  <TD>{c.tenantId}</TD>
                  <TD>{(c as any).diasAtraso}</TD>
                  <TD>{(c as any).faixa}</TD>
                  <TD>{`R$ ${c.valorTotal.toLocaleString("pt-BR")}`}</TD>
                </TR>
              ))}
            </TBody>
          </Table>
        </CardContent>
      </Card>
    </section>
  );
}
