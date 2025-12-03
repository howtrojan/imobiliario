"use client";
import { useMemo, useState } from "react";
import { Table, THead, TR, TH, TBody, TD } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { Input } from "@/components/ui/input";
import type { Proprietario } from "@/types/models";
import { useCompany } from "@/components/providers/CompanyProvider";
import { demoOwners } from "@/lib/demo";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Empty } from "@/components/ui/empty";

export default function OwnersPage() {
  const { companyId } = useCompany();
  const [items, setItems] = useState<Proprietario[]>(demoOwners.filter((o) => o.companyId === companyId));
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [edit, setEdit] = useState<Proprietario | null>(null);

  const filtered = useMemo(() => items.filter((o) => `${o.nomeRazao} ${o.cpfCnpj} ${o.contatos?.join(" ")}`.toLowerCase().includes(q.toLowerCase())), [items, q]);

  async function onCreate(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const payload: Omit<Proprietario, "id"> = {
      companyId,
      nomeRazao: String(fd.get("nomeRazao") || ""),
      cpfCnpj: String(fd.get("cpfCnpj") || ""),
      contatos: [String(fd.get("contato") || "")].filter(Boolean),
      dadosBancarios: { pix: String(fd.get("pix") || "") },
    } as Proprietario;
    setItems((prev) => [{ id: crypto.randomUUID(), ...payload }, ...prev]);
    setOpen(false);
  }

  return (
    <section className="p-6">
      <PageHeader title="Proprietários">
        <Button onClick={() => setOpen(true)}>Novo Proprietário</Button>
      </PageHeader>
      <Card className="mt-4">
        <CardContent>
          <div className="flex items-center justify-between mb-2">
            <Input placeholder="Buscar" value={q} onChange={(e) => setQ(e.target.value)} className="max-w-xs" />
          </div>
          <Table>
            <THead>
              <TR>
                <TH>Nome/Razão</TH>
                <TH>CPF/CNPJ</TH>
                <TH>Contato</TH>
                <TH>PIX</TH>
                <TH>Ações</TH>
              </TR>
            </THead>
            <TBody>
              {filtered.map((it) => (
                <TR key={it.id}>
                  <TD>{it.nomeRazao}</TD>
                  <TD>{it.cpfCnpj}</TD>
                  <TD>{it.contatos?.[0] || "—"}</TD>
                  <TD>{it.dadosBancarios?.pix || "—"}</TD>
                  <TD>
                    <div className="flex items-center gap-2">
                      <Button size="sm" variant="outline" onClick={() => setEdit(it)}>Editar</Button>
                      <Button size="sm" variant="ghost" onClick={() => setItems((prev) => prev.filter((p) => p.id !== it.id))}>Excluir</Button>
                    </div>
                  </TD>
                </TR>
              ))}
              {!filtered.length && (
                <TR>
                  <TD colSpan={5}>
                    <Empty title="Nenhum proprietário cadastrado" />
                  </TD>
                </TR>
              )}
            </TBody>
          </Table>
        </CardContent>
      </Card>

      <Modal open={open} onClose={() => setOpen(false)} title="Novo Proprietário">
        <form className="space-y-2" onSubmit={onCreate}>
          <div className="grid grid-cols-2 gap-2">
            <Input name="nomeRazao" placeholder="Nome/Razão social" />
            <Input name="cpfCnpj" placeholder="CPF/CNPJ" />
            <Input name="contato" placeholder="Contato" />
            <Input name="pix" placeholder="Chave PIX" />
          </div>
          <div className="flex items-center justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancelar</Button>
            <Button type="submit">Salvar</Button>
          </div>
        </form>
      </Modal>
      <Modal open={!!edit} onClose={() => setEdit(null)} title="Editar Proprietário">
        {edit && (
          <form className="space-y-2" onSubmit={(e) => {
            e.preventDefault();
            const fd = new FormData(e.currentTarget as HTMLFormElement);
            const updated: Proprietario = {
              ...edit,
              nomeRazao: String(fd.get("nomeRazao") || edit.nomeRazao),
              cpfCnpj: String(fd.get("cpfCnpj") || edit.cpfCnpj),
              contatos: [String(fd.get("contato") || edit.contatos?.[0] || "")].filter(Boolean),
              dadosBancarios: { pix: String(fd.get("pix") || edit.dadosBancarios?.pix || "") },
            } as Proprietario;
            setItems((prev) => prev.map((p) => (p.id === edit.id ? updated : p)));
            setEdit(null);
          }}>
            <div className="grid grid-cols-2 gap-2">
              <Input name="nomeRazao" defaultValue={edit.nomeRazao} />
              <Input name="cpfCnpj" defaultValue={edit.cpfCnpj} />
              <Input name="contato" defaultValue={edit.contatos?.[0]} />
              <Input name="pix" defaultValue={edit.dadosBancarios?.pix} />
            </div>
            <div className="flex items-center justify-end gap-2 pt-2">
              <Button type="button" variant="outline" onClick={() => setEdit(null)}>Cancelar</Button>
              <Button type="submit">Salvar</Button>
            </div>
          </form>
        )}
      </Modal>
    </section>
  );
}
