"use client";
import { useState } from "react";
import { Table, THead, TR, TH, TBody, TD } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { Input } from "@/components/ui/input";
import type { Charge } from "@/types/models";
import { useCompany } from "@/components/providers/CompanyProvider";
import { demoCharges } from "@/lib/demo";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card, CardContent } from "@/components/ui/card";

export default function FinancesPage() {
  const { companyId } = useCompany();
  const [charges, setCharges] = useState<Charge[]>(demoCharges.filter((c) => c.companyId === companyId && c.status === "Pendente"));
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState<Charge | null>(null);

  function abrirPagamento(c: Charge) {
    setCurrent(c);
    setOpen(true);
  }

  async function registrarPagamento(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!current) return;
    const fd = new FormData(e.currentTarget);
    const payload: Partial<Charge> = {
      dataPagamento: String(fd.get("dataPagamento") || new Date().toISOString()),
      valorPago: Number(fd.get("valorPago") || current.valorTotal),
    };
    setCharges((prev) => prev.filter((c) => c.id !== current.id));
    setOpen(false);
  }

  return (
    <section className="p-6">
      <PageHeader title="Financeiro" />
      <Card className="mt-4">
        <CardContent>
          <Table>
            <THead>
              <TR>
                <TH>Competência</TH>
                <TH>Vencimento</TH>
                <TH>Inquilino</TH>
                <TH>Valor total</TH>
                <TH>Ações</TH>
              </TR>
            </THead>
            <TBody>
              {charges.map((c) => (
                <TR key={c.id}>
                  <TD>{c.competencia}</TD>
                  <TD>{new Date(c.vencimento).toLocaleDateString("pt-BR")}</TD>
                  <TD>{c.tenantId}</TD>
                  <TD>{`R$ ${c.valorTotal.toLocaleString("pt-BR")}`}</TD>
                  <TD>
                    <Button size="sm" onClick={() => abrirPagamento(c)}>Registrar pagamento</Button>
                  </TD>
                </TR>
              ))}
              {!charges.length && (
                <TR>
                  <TD colSpan={5}><div className="text-center text-neutral-500">Nenhuma cobrança pendente</div></TD>
                </TR>
              )}
            </TBody>
          </Table>
        </CardContent>
      </Card>

      <Modal open={open} onClose={() => setOpen(false)} title="Registrar pagamento">
        <form className="space-y-2" onSubmit={registrarPagamento}>
          <Input name="dataPagamento" type="date" />
          <Input name="valorPago" type="number" step="0.01" placeholder="Valor pago" />
          <div className="flex items-center justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancelar</Button>
            <Button type="submit">Confirmar</Button>
          </div>
        </form>
      </Modal>
    </section>
  );
}
