"use client";
import { useMemo, useState } from "react";
import { Table, THead, TR, TH, TBody, TD } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import type { Imovel, ImovelFinalidade, ImovelStatus } from "@/types/models";
import { useCompany } from "@/components/providers/CompanyProvider";
import { demoProperties } from "@/lib/demo";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Empty } from "@/components/ui/empty";

export default function PropertiesPage() {
  const [open, setOpen] = useState(false);
  const { companyId } = useCompany();
  const [filters, setFilters] = useState<{ finalidade?: ImovelFinalidade; status?: ImovelStatus; bairro?: string; q?: string }>({});
  const [items, setItems] = useState<Imovel[]>(demoProperties.filter((p) => p.companyId === companyId));
  const [edit, setEdit] = useState<Imovel | null>(null);

  const filtered = useMemo(() => {
    return items.filter((i) =>
      (!filters.finalidade || i.finalidade === filters.finalidade) &&
      (!filters.status || i.status === filters.status) &&
      (!filters.bairro || i.bairro?.toLowerCase().includes(filters.bairro.toLowerCase())) &&
      (!filters.q || `${i.codigoInterno} ${i.tipo} ${i.bairro} ${i.cidade}`.toLowerCase().includes(filters.q.toLowerCase()))
    );
  }, [items, filters]);

  async function onCreate(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget as HTMLFormElement;
    const fd = new FormData(form);
    const payload: Omit<Imovel, "id" | "dataCadastro"> = {
      companyId,
      codigoInterno: String(fd.get("codigoInterno") || ""),
      tipo: String(fd.get("tipo") || ""),
      finalidade: String(fd.get("finalidade") || "locacao") as ImovelFinalidade,
      endereco: String(fd.get("endereco") || ""),
      cep: String(fd.get("cep") || ""),
      bairro: String(fd.get("bairro") || ""),
      cidade: String(fd.get("cidade") || ""),
      uf: String(fd.get("uf") || ""),
      descricao: String(fd.get("descricao") || ""),
      status: String(fd.get("status") || "disponivel") as ImovelStatus,
      valorAluguel: Number(fd.get("valorAluguel") || 0),
      valorVenda: Number(fd.get("valorVenda") || 0),
      fotos: [],
    };
    const newItem: Imovel = { id: crypto.randomUUID(), dataCadastro: Date.now(), ...payload };
    setItems((prev) => [newItem, ...prev]);
    setOpen(false);
  }

  return (
    <section className="p-6">
      <PageHeader title="Imóveis">
        <Button onClick={() => setOpen(true)}>Novo Imóvel</Button>
      </PageHeader>
      <div className="grid grid-cols-1 md:grid-cols-5 gap-2 mt-4">
        <Select value={filters.finalidade || ""} onChange={(e) => setFilters((f) => ({ ...f, finalidade: e.target.value as ImovelFinalidade || undefined }))}>
          <option value="">Finalidade</option>
          <option value="locacao">Locação</option>
          <option value="venda">Venda</option>
          <option value="ambos">Ambos</option>
        </Select>
        <Select value={filters.status || ""} onChange={(e) => setFilters((f) => ({ ...f, status: e.target.value as ImovelStatus || undefined }))}>
          <option value="">Status</option>
          <option value="disponivel">Disponível</option>
          <option value="locado">Locado</option>
          <option value="vendido">Vendido</option>
          <option value="inativo">Inativo</option>
        </Select>
        <Input placeholder="Bairro" value={filters.bairro || ""} onChange={(e) => setFilters((f) => ({ ...f, bairro: e.target.value }))} />
        <Input placeholder="Busca" value={filters.q || ""} onChange={(e) => setFilters((f) => ({ ...f, q: e.target.value }))} />
      </div>
      <Card className="mt-4">
        <CardContent>
          <Table>
            <THead>
              <TR>
                <TH>Código</TH>
                <TH>Tipo</TH>
                <TH>Status</TH>
                <TH>Bairro</TH>
                <TH>Valor aluguel</TH>
                <TH>Ações</TH>
              </TR>
            </THead>
            <TBody>
              {filtered.map((it) => (
                <TR key={it.id}>
                  <TD>{it.codigoInterno}</TD>
                  <TD>{it.tipo}</TD>
                  <TD>
                    <Badge variant={it.status === "disponivel" ? "success" : it.status === "inativo" ? "destructive" : "warning"}>{it.status}</Badge>
                  </TD>
                  <TD>{it.bairro}</TD>
                  <TD>{it.valorAluguel ? `R$ ${it.valorAluguel.toLocaleString("pt-BR")}` : "—"}</TD>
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
                    <Empty title="Nenhum imóvel encontrado" />
                  </TD>
                </TR>
              )}
            </TBody>
          </Table>
        </CardContent>
      </Card>
      <Modal open={open} onClose={() => setOpen(false)} title="Novo Imóvel">
        <form className="space-y-2" onSubmit={onCreate}>
          <div className="grid grid-cols-2 gap-2">
            <Input name="codigoInterno" placeholder="Código interno" />
            <Input name="tipo" placeholder="Tipo" />
            <Select name="finalidade" defaultValue="locacao">
              <option value="locacao">Locação</option>
              <option value="venda">Venda</option>
              <option value="ambos">Ambos</option>
            </Select>
            <Select name="status" defaultValue="disponivel">
              <option value="disponivel">Disponível</option>
              <option value="locado">Locado</option>
              <option value="vendido">Vendido</option>
              <option value="inativo">Inativo</option>
            </Select>
            <Input name="endereco" placeholder="Endereço" />
            <Input name="cep" placeholder="CEP" />
            <Input name="bairro" placeholder="Bairro" />
            <Input name="cidade" placeholder="Cidade" />
            <Input name="uf" placeholder="UF" />
            <Input name="valorAluguel" type="number" step="0.01" placeholder="Valor aluguel" />
            <Input name="valorVenda" type="number" step="0.01" placeholder="Valor venda" />
            <Input name="descricao" placeholder="Descrição" />
            <input name="fotos" type="file" multiple className="col-span-2" />
          </div>
          <div className="flex items-center justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancelar</Button>
            <Button type="submit">Salvar</Button>
          </div>
        </form>
      </Modal>
      <Modal open={!!edit} onClose={() => setEdit(null)} title="Editar Imóvel">
        {edit && (
          <form className="space-y-2" onSubmit={(e) => {
            e.preventDefault();
            const fd = new FormData(e.currentTarget as HTMLFormElement);
            const updated: Imovel = {
              ...edit,
              codigoInterno: String(fd.get("codigoInterno") || edit.codigoInterno),
              tipo: String(fd.get("tipo") || edit.tipo),
              finalidade: String(fd.get("finalidade") || edit.finalidade) as ImovelFinalidade,
              endereco: String(fd.get("endereco") || edit.endereco),
              cep: String(fd.get("cep") || edit.cep),
              bairro: String(fd.get("bairro") || edit.bairro),
              cidade: String(fd.get("cidade") || edit.cidade),
              uf: String(fd.get("uf") || edit.uf),
              descricao: String(fd.get("descricao") || edit.descricao),
              status: String(fd.get("status") || edit.status) as ImovelStatus,
              valorAluguel: Number(fd.get("valorAluguel") || edit.valorAluguel || 0),
              valorVenda: Number(fd.get("valorVenda") || edit.valorVenda || 0),
            };
            setItems((prev) => prev.map((p) => (p.id === edit.id ? updated : p)));
            setEdit(null);
          }}>
            <div className="grid grid-cols-2 gap-2">
              <Input name="codigoInterno" defaultValue={edit.codigoInterno} />
              <Input name="tipo" defaultValue={edit.tipo} />
              <Select name="finalidade" defaultValue={edit.finalidade}>
                <option value="locacao">Locação</option>
                <option value="venda">Venda</option>
                <option value="ambos">Ambos</option>
              </Select>
              <Select name="status" defaultValue={edit.status}>
                <option value="disponivel">Disponível</option>
                <option value="locado">Locado</option>
                <option value="vendido">Vendido</option>
                <option value="inativo">Inativo</option>
              </Select>
              <Input name="endereco" defaultValue={edit.endereco} />
              <Input name="cep" defaultValue={edit.cep} />
              <Input name="bairro" defaultValue={edit.bairro} />
              <Input name="cidade" defaultValue={edit.cidade} />
              <Input name="uf" defaultValue={edit.uf} />
              <Input name="valorAluguel" type="number" step="0.01" defaultValue={edit.valorAluguel} />
              <Input name="valorVenda" type="number" step="0.01" defaultValue={edit.valorVenda} />
              <Input name="descricao" defaultValue={edit.descricao} className="col-span-2" />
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
