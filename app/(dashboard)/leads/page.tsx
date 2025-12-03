"use client";
import { useState } from "react";
import { Table, THead, TR, TH, TBody, TD } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/layout/PageHeader";
import type { Lead } from "@/types/models";
import { useCompany } from "@/components/providers/CompanyProvider";

export default function LeadsPage() {
  const { companyId } = useCompany();
  const [items, setItems] = useState<Lead[]>([]);
  const [open, setOpen] = useState(false);

  function onCreate(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const payload: Omit<Lead, "id"> = {
      companyId,
      nome: String(fd.get("nome") || ""),
      contato: String(fd.get("contato") || ""),
      canal: String(fd.get("canal") || "site"),
      interesse: { modalidade: String(fd.get("modalidade") || "aluguel") as any },
      status: "Novo",
      observacoes: String(fd.get("observacoes") || ""),
    };
    setItems((prev) => [{ id: crypto.randomUUID(), ...payload }, ...prev]);
    setOpen(false);
  }

  return (
    <section className="p-6">
      <PageHeader title="Leads">
        <Button onClick={() => setOpen(true)}>Novo Lead</Button>
      </PageHeader>
      <Card className="mt-4">
        <CardContent>
          <Table>
            <THead>
              <TR>
                <TH>Nome</TH>
                <TH>Contato</TH>
                <TH>Canal</TH>
                <TH>Interesse</TH>
                <TH>Status</TH>
              </TR>
            </THead>
            <TBody>
              {items.map((l) => (
                <TR key={l.id}>
                  <TD>{l.nome}</TD>
                  <TD>{l.contato}</TD>
                  <TD>{l.canal}</TD>
                  <TD>{l.interesse.modalidade}</TD>
                  <TD>{l.status}</TD>
                </TR>
              ))}
              {!items.length && (
                <TR>
                  <TD colSpan={5}><div className="text-center text-neutral-500">Nenhum lead</div></TD>
                </TR>
              )}
            </TBody>
          </Table>
        </CardContent>
      </Card>

      <Modal open={open} onClose={() => setOpen(false)} title="Novo Lead">
        <form className="space-y-2" onSubmit={onCreate}>
          <div className="grid grid-cols-2 gap-2">
            <Input name="nome" placeholder="Nome" />
            <Input name="contato" placeholder="Contato" />
            <Select name="canal" defaultValue="site">
              <option value="site">Site</option>
              <option value="olx">OLX</option>
              <option value="instagram">Instagram</option>
              <option value="indicacao">Indicação</option>
            </Select>
            <Select name="modalidade" defaultValue="aluguel">
              <option value="aluguel">Aluguel</option>
              <option value="venda">Venda</option>
            </Select>
            <Input name="observacoes" placeholder="Observações" className="col-span-2" />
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
