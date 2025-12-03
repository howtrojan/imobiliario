"use client";
import { useState } from "react";
import { Table, THead, TR, TH, TBody, TD } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/layout/PageHeader";

interface Ticket { id: string; imovelId: string; tipo: string; descricao: string; status: "aberto" | "em-andamento" | "concluido" }

export default function TicketsPage() {
  const [items, setItems] = useState<Ticket[]>([]);
  const [open, setOpen] = useState(false);

  function onCreate(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const payload: Omit<Ticket, "id"> = {
      imovelId: String(fd.get("imovelId") || ""),
      tipo: String(fd.get("tipo") || "Manutenção"),
      descricao: String(fd.get("descricao") || ""),
      status: "aberto",
    };
    setItems((prev) => [{ id: crypto.randomUUID(), ...payload }, ...prev]);
    setOpen(false);
  }

  return (
    <section className="p-6">
      <PageHeader title="Manutenção">
        <Button onClick={() => setOpen(true)}>Novo Chamado</Button>
      </PageHeader>
      <Card className="mt-4">
        <CardContent>
          <Table>
            <THead>
              <TR>
                <TH>Imóvel</TH>
                <TH>Tipo</TH>
                <TH>Descrição</TH>
                <TH>Status</TH>
              </TR>
            </THead>
            <TBody>
              {items.map((t) => (
                <TR key={t.id}>
                  <TD>{t.imovelId}</TD>
                  <TD>{t.tipo}</TD>
                  <TD>{t.descricao}</TD>
                  <TD>{t.status}</TD>
                </TR>
              ))}
              {!items.length && (
                <TR>
                  <TD colSpan={4}><div className="text-center text-neutral-500">Nenhum chamado</div></TD>
                </TR>
              )}
            </TBody>
          </Table>
        </CardContent>
      </Card>

      <Modal open={open} onClose={() => setOpen(false)} title="Novo Chamado">
        <form className="space-y-2" onSubmit={onCreate}>
          <div className="grid grid-cols-2 gap-2">
            <Input name="imovelId" placeholder="Imóvel" />
            <Select name="tipo" defaultValue="Manutenção">
              <option value="Manutenção">Manutenção</option>
              <option value="Obra">Obra</option>
              <option value="Outro">Outro</option>
            </Select>
            <Input name="descricao" placeholder="Descrição" className="col-span-2" />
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
