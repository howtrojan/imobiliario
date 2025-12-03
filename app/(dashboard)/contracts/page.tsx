"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import type { ContratoLocacao, Imovel, Proprietario, Inquilino, Charge } from "@/types/models";
import { buildCharge, nextMonthCompetencia } from "@/lib/billing";
import { useCompany } from "@/components/providers/CompanyProvider";
import { demoOwners, demoProperties, demoTenants } from "@/lib/demo";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card, CardContent } from "@/components/ui/card";

export default function ContractsPage() {
  const [open, setOpen] = useState(false);
  const { companyId } = useCompany();
  const [properties] = useState<Imovel[]>(demoProperties.filter((p) => p.companyId === companyId));
  const [owners] = useState<Proprietario[]>(demoOwners.filter((o) => o.companyId === companyId));
  const [tenants] = useState<Inquilino[]>(demoTenants.filter((t) => t.companyId === companyId));
  const [activeContracts, setActiveContracts] = useState<ContratoLocacao[]>([]);
  const [charges, setCharges] = useState<Charge[]>([]);

  async function onCreate(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const payload: Omit<ContratoLocacao, "id"> = {
      companyId,
      imovelId: String(fd.get("imovelId") || ""),
      proprietarioId: String(fd.get("proprietarioId") || ""),
      inquilinoId: String(fd.get("inquilinoId") || ""),
      valorAluguel: Number(fd.get("valorAluguel") || 0),
      valorCondominio: Number(fd.get("valorCondominio") || 0),
      iptuCobradoDoInquilino: Boolean(fd.get("iptuCobradoDoInquilino")),
      taxaAdministracaoPercentual: Number(fd.get("taxaAdministracaoPercentual") || 10),
      diaVencimento: Number(fd.get("diaVencimento") || 5),
      dataInicio: String(fd.get("dataInicio") || new Date().toISOString()),
      dataFim: String(fd.get("dataFim") || ""),
      indiceReajuste: "IGPM",
      periodicidadeMeses: 12,
      tipoGarantia: "sem-garantia",
      valorCaucao: Number(fd.get("valorCaucao") || 0),
      multaPercentual: Number(fd.get("multaPercentual") || 0),
      jurosPercentualAoMes: Number(fd.get("jurosPercentualAoMes") || 0),
      desconto: Number(fd.get("desconto") || 0),
      status: "ativo",
      anexos: [],
    };
    const id = crypto.randomUUID();
    setActiveContracts((prev) => [{ id, ...payload }, ...prev]);
    const competencia = nextMonthCompetencia();
    setCharges((prev) => [ { id: crypto.randomUUID(), ...buildCharge({ id, ...payload }, competencia) }, ...prev ]);
    setOpen(false);
  }

  async function gerarProximoMes() {
    for (const c of activeContracts) {
      const competencia = nextMonthCompetencia();
      setCharges((prev) => [ { id: crypto.randomUUID(), ...buildCharge(c, competencia) }, ...prev ]);
    }
  }

  return (
    <section className="p-6">
      <PageHeader title="Contratos">
        <div className="flex items-center gap-2">
          <Button onClick={() => setOpen(true)}>Novo Contrato</Button>
          <Button variant="outline" onClick={gerarProximoMes}>Gerar cobranças (próx. mês)</Button>
        </div>
      </PageHeader>
      {activeContracts.length > 0 && (
        <Card className="mt-4">
          <CardContent>
            <Table>
              <THead>
                <TR>
                  <TH>Imóvel</TH>
                  <TH>Proprietário</TH>
                  <TH>Inquilino</TH>
                  <TH>Aluguel</TH>
                  <TH>Status</TH>
                </TR>
              </THead>
              <TBody>
                {activeContracts.map((c) => (
                  <TR key={c.id}>
                    <TD>{c.imovelId}</TD>
                    <TD>{c.proprietarioId}</TD>
                    <TD>{c.inquilinoId}</TD>
                    <TD>{`R$ ${c.valorAluguel.toLocaleString("pt-BR")}`}</TD>
                    <TD>{c.status}</TD>
                  </TR>
                ))}
              </TBody>
            </Table>
          </CardContent>
        </Card>
      )}
      {charges.length > 0 && (
        <Card className="mt-4">
          <CardContent className="p-4">
            <h2 className="text-lg font-semibold">Cobranças geradas (demo)</h2>
            <ul className="text-sm mt-2">
              {charges.map((c) => (
                <li key={c.id}>{c.competencia} • R$ {c.valorTotal.toLocaleString("pt-BR")} • {new Date(c.vencimento).toLocaleDateString("pt-BR")}</li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      <Modal open={open} onClose={() => setOpen(false)} title="Novo Contrato de Locação">
        <form className="space-y-2" onSubmit={onCreate}>
          <div className="grid grid-cols-2 gap-2">
            <Select name="imovelId">
              <option value="">Selecione o imóvel</option>
              {properties.map((p) => (
                <option key={p.id} value={p.id}>{p.codigoInterno} - {p.bairro}</option>
              ))}
            </Select>
            <Select name="proprietarioId">
              <option value="">Selecione o proprietário</option>
              {owners.map((o) => (
                <option key={o.id} value={o.id}>{o.nomeRazao}</option>
              ))}
            </Select>
            <Select name="inquilinoId">
              <option value="">Selecione o inquilino</option>
              {tenants.map((t) => (
                <option key={t.id} value={t.id}>{t.nomeRazao}</option>
              ))}
            </Select>
            <Input name="valorAluguel" type="number" step="0.01" placeholder="Valor aluguel" />
            <Input name="valorCondominio" type="number" step="0.01" placeholder="Valor condomínio" />
            <label className="flex items-center gap-2"><input type="checkbox" name="iptuCobradoDoInquilino" /> IPTU cobrado do inquilino</label>
            <Input name="taxaAdministracaoPercentual" type="number" step="0.01" placeholder="Taxa administração (%)" />
            <Input name="diaVencimento" type="number" placeholder="Dia vencimento" />
            <Input name="dataInicio" type="date" />
            <Input name="dataFim" type="date" />
            <Input name="valorCaucao" type="number" step="0.01" placeholder="Valor caução" />
            <Input name="multaPercentual" type="number" step="0.01" placeholder="Multa (%)" />
            <Input name="jurosPercentualAoMes" type="number" step="0.01" placeholder="Juros (%/mês)" />
            <Input name="desconto" type="number" step="0.01" placeholder="Desconto" />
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
