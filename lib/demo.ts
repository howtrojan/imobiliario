import type { Imovel, Proprietario, Inquilino, ContratoLocacao, Charge, Payout } from "@/types/models";

export const demoCompanyId = "demo-company";

export const demoOwners: Proprietario[] = [
  { id: "own1", companyId: demoCompanyId, nomeRazao: "Maria Silva", cpfCnpj: "123.456.789-00", contatos: ["(11) 99999-0000"], dadosBancarios: { pix: "maria@pix" } },
];

export const demoTenants: Inquilino[] = [
  { id: "ten1", companyId: demoCompanyId, nomeRazao: "João Souza", cpfCnpj: "987.654.321-00", contatos: ["(11) 98888-0000"], status: "ativo" },
];

export const demoProperties: Imovel[] = [
  {
    id: "prop1",
    companyId: demoCompanyId,
    codigoInterno: "A-101",
    tipo: "Apartamento",
    finalidade: "locacao",
    endereco: "Rua A, 123",
    cep: "00000-000",
    bairro: "Centro",
    cidade: "São Paulo",
    uf: "SP",
    status: "disponivel",
    valorAluguel: 2500,
    dataCadastro: Date.now(),
  },
];

export const demoContracts: ContratoLocacao[] = [
  {
    id: "con1",
    companyId: demoCompanyId,
    imovelId: "prop1",
    proprietarioId: "own1",
    inquilinoId: "ten1",
    valorAluguel: 2500,
    valorCondominio: 450,
    iptuCobradoDoInquilino: false,
    taxaAdministracaoPercentual: 10,
    diaVencimento: 5,
    dataInicio: new Date().toISOString(),
    indiceReajuste: "IGPM",
    periodicidadeMeses: 12,
    status: "ativo",
  },
];

export const demoCharges: Charge[] = [
  {
    id: "chg1",
    companyId: demoCompanyId,
    contractId: "con1",
    tenantId: "ten1",
    ownerId: "own1",
    competencia: "2025-12",
    vencimento: new Date(new Date().getFullYear(), new Date().getMonth(), 5).toISOString(),
    valorAluguel: 2500,
    valorCondominio: 450,
    valorTotal: 2950,
    status: "Pendente",
  },
];

export const demoPayouts: Payout[] = [
  {
    id: "pay1",
    companyId: demoCompanyId,
    ownerId: "own1",
    periodo: "2025-11",
    chargesIncluidas: ["chg1"],
    valorBruto: 2950,
    totalTaxas: 250,
    valorLiquido: 2700,
    status: "Pendente",
  },
];

