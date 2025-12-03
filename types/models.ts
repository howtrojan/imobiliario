export type Role =
  | "admin"
  | "manager"
  | "attendant"
  | "broker"
  | "owner"
  | "tenant";

export interface Company {
  id: string;
  nomeFantasia: string;
  razaoSocial: string;
  cnpj: string;
  endereco: string;
  contatos: string[];
  dadosBancarios?: {
    banco?: string;
    agencia?: string;
    conta?: string;
    tipoConta?: string;
    pix?: string;
  };
  createdAt: number;
}

export interface UserProfile {
  id: string;
  companyId: string;
  nome: string;
  email: string;
  role: Role;
  createdAt: number;
}

export type ImovelFinalidade = "locacao" | "venda" | "ambos";
export type ImovelStatus = "disponivel" | "locado" | "vendido" | "inativo";

export interface Imovel {
  id: string;
  companyId: string;
  codigoInterno: string;
  tipo: string;
  finalidade: ImovelFinalidade;
  endereco: string;
  cep: string;
  bairro: string;
  cidade: string;
  uf: string;
  condominio?: {
    nome?: string;
    cnpj?: string;
    valor?: number;
  };
  caracteristicas?: {
    metragem?: number;
    quartos?: number;
    suites?: number;
    banheiros?: number;
    vagas?: number;
    mobiliado?: boolean;
    anoConstrucao?: number;
  };
  descricao?: string;
  status: ImovelStatus;
  valorAluguel?: number;
  valorVenda?: number;
  taxaCondominio?: number;
  iptu?: number;
  fotos?: string[]; // URLs no Storage
  dataCadastro: number;
  corretorResponsavelId?: string;
}

export interface Proprietario {
  id: string;
  companyId: string;
  nomeRazao: string;
  cpfCnpj: string;
  contatos: string[];
  endereco?: string;
  dadosBancarios?: {
    banco?: string;
    agencia?: string;
    conta?: string;
    tipoConta?: string;
    pix?: string;
  };
  observacoes?: string;
}

export interface Inquilino {
  id: string;
  companyId: string;
  nomeRazao: string;
  cpfCnpj: string;
  contatos: string[];
  endereco?: string;
  dadosProfissionais?: string;
  renda?: number;
  documentos?: string[]; // URLs no Storage
  observacoes?: string;
  status: "ativo" | "inativo";
}

export type GarantiaTipo = "fiador" | "caucao" | "seguro-fianca" | "sem-garantia";
export type ReajusteIndice = "IGPM" | "IPCA" | "OUTRO";

export interface ContratoLocacao {
  id: string;
  companyId: string;
  imovelId: string;
  proprietarioId: string;
  inquilinoId: string;
  valorAluguel: number;
  valorCondominio?: number;
  iptuCobradoDoInquilino?: boolean;
  taxaAdministracaoPercentual: number; // % sobre aluguel
  diaVencimento: number; // 1..31
  dataInicio: string; // ISO
  dataFim?: string; // ISO
  indiceReajuste: ReajusteIndice;
  periodicidadeMeses: number; // tipicamente 12
  tipoGarantia?: GarantiaTipo;
  valorCaucao?: number;
  multaPercentual?: number;
  jurosPercentualAoMes?: number;
  desconto?: number;
  status: "ativo" | "encerrado" | "renovado";
  anexos?: string[]; // URLs de documentos
}

export interface Charge {
  id: string;
  companyId: string;
  contractId: string;
  tenantId: string;
  ownerId: string;
  competencia: string; // YYYY-MM
  vencimento: string; // ISO
  valorAluguel: number;
  valorCondominio?: number;
  iptu?: number;
  outrosLancamentos?: number;
  desconto?: number;
  multa?: number;
  juros?: number;
  valorTotal: number;
  status: "Pendente" | "Pago" | "Atrasado" | "Cancelado";
  dataPagamento?: string; // ISO
  valorPago?: number;
  usuarioLancouId?: string;
  observacoes?: string;
  externo?: {
    provider?: string;
    externalChargeId?: string;
    boletoUrl?: string;
    pixUrl?: string;
  };
}

export interface Payout {
  id: string;
  companyId: string;
  ownerId: string;
  periodo: string; // YYYY-MM
  chargesIncluidas: string[]; // charge ids
  valorBruto: number;
  totalTaxas: number;
  valorLiquido: number;
  status: "Pendente" | "Repassado";
  dataRepasse?: string; // ISO
  forma?: "Transferencia" | "PIX";
}

export interface Lead {
  id: string;
  companyId: string;
  nome: string;
  contato: string;
  canal: string;
  interesse: {
    modalidade: "aluguel" | "venda";
    tipoImovel?: string;
    bairros?: string[];
  };
  status: "Novo" | "Em contato" | "Visita agendada" | "Proposta" | "Fechado" | "Perdido";
  corretorResponsavelId?: string;
  observacoes?: string;
}

