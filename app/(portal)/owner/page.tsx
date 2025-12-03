"use client";
import { useMemo, useState } from "react";
import { Table, THead, TR, TH, TBody, TD } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import type { Payout, Charge } from "@/types/models";
import { useCompany } from "@/components/providers/CompanyProvider";
import { demoCharges, demoPayouts } from "@/lib/demo";

export default function OwnerPortal() {
  const { companyId } = useCompany();
  const [ownerId, setOwnerId] = useState<string>("");
  const payouts: Payout[] = useMemo(() => demoPayouts.filter((p) => p.companyId === companyId && (!ownerId || p.ownerId === ownerId)), [companyId, ownerId]);
  const charges: Charge[] = useMemo(() => demoCharges.filter((c) => c.companyId === companyId && (!ownerId || c.ownerId === ownerId)), [companyId, ownerId]);

  return (
    <section className="p-6">
      <h1 className="text-2xl font-semibold">Portal do Proprietário</h1>
      <div className="flex items-center gap-2 mt-2">
        <Input placeholder="companyId" value={companyId} readOnly className="w-40" />
        <Input placeholder="ownerId" value={ownerId} onChange={(e) => setOwnerId(e.target.value)} className="w-40" />
      </div>

      <h2 className="text-lg font-semibold mt-6">Repasses</h2>
      <div className="rounded-md border bg-white dark:bg-neutral-900 mt-2 p-4">
        <Table>
          <THead>
            <TR>
              <TH>Período</TH>
              <TH>Bruto</TH>
              <TH>Taxas</TH>
              <TH>Líquido</TH>
              <TH>Status</TH>
            </TR>
          </THead>
          <TBody>
            {payouts.map((p) => (
              <TR key={p.id}>
                <TD>{p.periodo}</TD>
                <TD>{`R$ ${p.valorBruto.toLocaleString("pt-BR")}`}</TD>
                <TD>{`R$ ${p.totalTaxas.toLocaleString("pt-BR")}`}</TD>
                <TD>{`R$ ${p.valorLiquido.toLocaleString("pt-BR")}`}</TD>
                <TD>{p.status}</TD>
              </TR>
            ))}
            {!payouts.length && (
              <TR>
                <TD colSpan={5}><div className="text-center text-neutral-500">Sem repasses</div></TD>
              </TR>
            )}
          </TBody>
        </Table>
      </div>

      <h2 className="text-lg font-semibold mt-6">Cobranças relacionadas</h2>
      <div className="rounded-md border bg-white dark:bg-neutral-900 mt-2 p-4">
        <Table>
          <THead>
            <TR>
              <TH>Competência</TH>
              <TH>Vencimento</TH>
              <TH>Status</TH>
              <TH>Valor</TH>
            </TR>
          </THead>
          <TBody>
            {charges.map((c) => (
              <TR key={c.id}>
                <TD>{c.competencia}</TD>
                <TD>{new Date(c.vencimento).toLocaleDateString("pt-BR")}</TD>
                <TD>{c.status}</TD>
                <TD>{`R$ ${c.valorTotal.toLocaleString("pt-BR")}`}</TD>
              </TR>
            ))}
            {!charges.length && (
              <TR>
                <TD colSpan={4}><div className="text-center text-neutral-500">Sem cobranças</div></TD>
              </TR>
            )}
          </TBody>
        </Table>
      </div>
    </section>
  );
}
