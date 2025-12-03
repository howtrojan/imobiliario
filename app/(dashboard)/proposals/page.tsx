"use client";
import { useState } from "react";
import { Table, THead, TR, TH, TBody, TD } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/layout/PageHeader";

interface Proposal { id: string; tipo: "locacao" | "venda"; imovelId: string; cliente: string; valor: number; status: "em-analise" | "aprovado" | "recusado" }

export default function ProposalsPage() {
  const [items, setItems] = useState<Proposal[]>([]);
  const [open, setOpen] = useState(false);

  function onCreate(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const payload: Omit<Proposal, "id"> = {
      tipo: String(fd.get("tipo") || "locacao") as Proposal["tipo"],
      imovelId: String(fd.get("imovelId") || ""),
      cliente: String(fd.get("cliente") || ""),
      valor: Number(fd.get("valor") || 0),
      status: "em-analise",
    };
    setItems((prev) => [{ id: crypto.randomUUID(), ...payload }, ...prev]);
    setOpen(false);
  }

  return (
    <section className="p-6">
      <PageHeader title="Propostas">
        <Button onClick={() => setOpen(true)}>Nova Proposta</Button>
      </PageHeader>
      <Card className="mt-4">
        <CardContent>
          <Table>
            <THead>
              <TR>
                <TH>Tipo</TH>
                <TH>Imóvel</TH>
                <TH>Cliente</TH>
                <TH>Valor</TH>
                <TH>Status</TH>
              </TR>
            </THead>
            <TBody>
              {items.map((p) => (
                <TR key={p.id}>
                  <TD>{p.tipo}</TD>
                  <TD>{p.imovelId}</TD>
                  <TD>{p.cliente}</TD>
                  <TD>{`R$ ${p.valor.toLocaleString("pt-BR")}`}</TD>
                  <TD>{p.status}</TD>
                </TR>
              ))}
              {!items.length && (
                <TR>
                  <TD colSpan={5}><div className="text-center text-neutral-500">Nenhuma proposta</div></TD>
                </TR>
              )}
            </TBody>
          </Table>
        </CardContent>
      </Card>

      <Modal open={open} onClose={() => setOpen(false)} title="Nova Proposta">
        <form className="space-y-2" onSubmit={onCreate}>
          <div className="grid grid-cols-2 gap-2">
            <Select name="tipo" defaultValue="locacao">
              <option value="locacao">Locação</option>
              <option value="venda">Venda</option>
            </Select>
            <Input name="imovelId" placeholder="Imóvel" />
            <Input name="cliente" placeholder="Cliente" />
            <Input name="valor" type="number" step="0.01" placeholder="Valor" />
          </div>
          <div className="flex items-center justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancelar</Button>
            <Button type="submit">Salvar</Button>
          </div>
        </form>
      </Modal>
    </section>
  );
}
