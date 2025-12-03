"use client";
import { useState } from "react";
import { Table, THead, TR, TH, TBody, TD } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/layout/PageHeader";
import type { UserProfile, Role } from "@/types/models";
import { useCompany } from "@/components/providers/CompanyProvider";

export default function UsersPage() {
  const { companyId } = useCompany();
  const [items, setItems] = useState<UserProfile[]>([]);
  const [open, setOpen] = useState(false);

  function onCreate(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const payload: Omit<UserProfile, "id" | "createdAt"> = {
      companyId,
      nome: String(fd.get("nome") || ""),
      email: String(fd.get("email") || ""),
      role: String(fd.get("role") || "attendant") as Role,
    };
    setItems((prev) => [{ id: crypto.randomUUID(), createdAt: Date.now(), ...payload }, ...prev]);
    setOpen(false);
  }

  return (
    <section className="p-6">
      <PageHeader title="Usuários">
        <Button onClick={() => setOpen(true)}>Novo Usuário</Button>
      </PageHeader>
      <Card className="mt-4">
        <CardContent>
          <Table>
            <THead>
              <TR>
                <TH>Nome</TH>
                <TH>E-mail</TH>
                <TH>Perfil</TH>
              </TR>
            </THead>
            <TBody>
              {items.map((u) => (
                <TR key={u.id}>
                  <TD>{u.nome}</TD>
                  <TD>{u.email}</TD>
                  <TD>{u.role}</TD>
                </TR>
              ))}
              {!items.length && (
                <TR>
                  <TD colSpan={3}><div className="text-center text-neutral-500">Nenhum usuário</div></TD>
                </TR>
              )}
            </TBody>
          </Table>
        </CardContent>
      </Card>

      <Modal open={open} onClose={() => setOpen(false)} title="Novo Usuário">
        <form className="space-y-2" onSubmit={onCreate}>
          <div className="grid grid-cols-2 gap-2">
            <Input name="nome" placeholder="Nome" />
            <Input name="email" placeholder="E-mail" />
            <Select name="role" defaultValue="attendant" className="col-span-2">
              <option value="admin">Admin</option>
              <option value="manager">Manager</option>
              <option value="attendant">Attendant</option>
              <option value="broker">Broker</option>
              <option value="owner">Owner</option>
              <option value="tenant">Tenant</option>
            </Select>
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
