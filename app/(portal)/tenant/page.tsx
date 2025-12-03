"use client";
import { useMemo, useState } from "react";
import { Table, THead, TR, TH, TBody, TD } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import type { Charge } from "@/types/models";
import { useCompany } from "@/components/providers/CompanyProvider";
import { demoCharges } from "@/lib/demo";

export default function TenantPortal() {
  const { companyId } = useCompany();
  const [tenantId, setTenantId] = useState<string>("");
  const charges: Charge[] = useMemo(() => demoCharges.filter((c) => c.companyId === companyId && (!tenantId || c.tenantId === tenantId)), [companyId, tenantId]);

  const pendentes = useMemo(() => charges.filter((c) => c.status === "Pendente" || c.status === "Atrasado"), [charges]);
  const historico = useMemo(() => charges.filter((c) => c.status === "Pago"), [charges]);

  return (
    <section className="p-6">
      <h1 className="text-2xl font-semibold">Portal do Inquilino</h1>
      <div className="flex items-center gap-2 mt-2">
        <Input placeholder="companyId" value={companyId} readOnly className="w-40" />
        <Input placeholder="tenantId" value={tenantId} onChange={(e) => setTenantId(e.target.value)} className="w-40" />
        <Button onClick={() => {}}>Atualizar</Button>
      </div>

      <h2 className="text-lg font-semibold mt-6">Cobranças atuais</h2>
      <div className="rounded-md border bg-white dark:bg-neutral-900 mt-2 p-4">
        <Table>
          <THead>
            <TR>
              <TH>Competência</TH>
              <TH>Vencimento</TH>
              <TH>Valor</TH>
              <TH>Status</TH>
              <TH></TH>
            </TR>
          </THead>
          <TBody>
            {pendentes.map((c) => (
              <TR key={c.id}>
                <TD>{c.competencia}</TD>
                <TD>{new Date(c.vencimento).toLocaleDateString("pt-BR")}</TD>
                <TD>{`R$ ${c.valorTotal.toLocaleString("pt-BR")}`}</TD>
                <TD>{c.status}</TD>
                <TD>
                  <a href={c.externo?.boletoUrl || c.externo?.pixUrl || `${process.env.NEXT_PUBLIC_EXTERNAL_PAYMENT_URL_BASE || "#"}${c.id}`} target="_blank" className="text-blue-600">Pagar</a>
                </TD>
              </TR>
            ))}
            {!pendentes.length && (
              <TR>
                <TD colSpan={5}><div className="text-center text-neutral-500">Nenhuma cobrança pendente</div></TD>
              </TR>
            )}
          </TBody>
        </Table>
      </div>

      <h2 className="text-lg font-semibold mt-6">Histórico de pagamentos</h2>
      <div className="rounded-md border bg-white dark:bg-neutral-900 mt-2 p-4">
        <Table>
          <THead>
            <TR>
              <TH>Competência</TH>
              <TH>Pagamento</TH>
              <TH>Valor pago</TH>
            </TR>
          </THead>
          <TBody>
            {historico.map((c) => (
              <TR key={c.id}>
                <TD>{c.competencia}</TD>
                <TD>{c.dataPagamento ? new Date(c.dataPagamento).toLocaleDateString("pt-BR") : "—"}</TD>
                <TD>{`R$ ${(c.valorPago ?? c.valorTotal).toLocaleString("pt-BR")}`}</TD>
              </TR>
            ))}
            {!historico.length && (
              <TR>
                <TD colSpan={3}><div className="text-center text-neutral-500">Sem pagamentos</div></TD>
              </TR>
            )}
          </TBody>
        </Table>
      </div>
    </section>
  );
}
