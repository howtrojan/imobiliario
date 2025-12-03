"use client";
import { useState } from "react";
import { Table, THead, TR, TH, TBody, TD } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/layout/PageHeader";

interface Notification { id: string; tipo: string; template: string; destino: string }

export default function NotificationsPage() {
  const [items, setItems] = useState<Notification[]>([]);
  const [open, setOpen] = useState(false);

  function onCreate(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const payload: Omit<Notification, "id"> = {
      tipo: String(fd.get("tipo") || "email"),
      template: String(fd.get("template") || ""),
      destino: String(fd.get("destino") || ""),
    };
    setItems((prev) => [{ id: crypto.randomUUID(), ...payload }, ...prev]);
    setOpen(false);
  }

  return (
    <section className="p-6">
      <PageHeader title="Notificações">
        <Button onClick={() => setOpen(true)}>Novo Template</Button>
      </PageHeader>
      <Card className="mt-4">
        <CardContent>
          <Table>
            <THead>
              <TR>
                <TH>Tipo</TH>
                <TH>Template</TH>
                <TH>Destino</TH>
              </TR>
            </THead>
            <TBody>
              {items.map((n) => (
                <TR key={n.id}>
                  <TD>{n.tipo}</TD>
                  <TD>{n.template}</TD>
                  <TD>{n.destino}</TD>
                </TR>
              ))}
              {!items.length && (
                <TR>
                  <TD colSpan={3}><div className="text-center text-neutral-500">Nenhuma notificação</div></TD>
                </TR>
              )}
            </TBody>
          </Table>
        </CardContent>
      </Card>

      <Modal open={open} onClose={() => setOpen(false)} title="Novo Template">
        <form className="space-y-2" onSubmit={onCreate}>
          <div className="grid grid-cols-2 gap-2">
            <Select name="tipo" defaultValue="email">
              <option value="email">E-mail</option>
              <option value="sms">SMS</option>
            </Select>
            <Input name="destino" placeholder="Destino" />
            <Input name="template" placeholder="Template" className="col-span-2" />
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
