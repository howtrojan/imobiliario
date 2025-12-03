import type { Charge, ContratoLocacao } from "@/types/models";

export function nextMonthCompetencia(date = new Date()): string {
  const d = new Date(date);
  d.setMonth(d.getMonth() + 1);
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  return `${yyyy}-${mm}`;
}

export function dueDateFrom(contract: ContratoLocacao, competencia: string): string {
  const [y, m] = competencia.split("-").map((x) => Number(x));
  const d = new Date(y, m - 1, Math.min(contract.diaVencimento, 28));
  return d.toISOString();
}

export function buildCharge(contract: ContratoLocacao, competencia: string): Omit<Charge, "id"> {
  const valorAluguel = contract.valorAluguel;
  const valorCondominio = contract.valorCondominio || 0;
  const iptu = contract.iptuCobradoDoInquilino ? 0 /* ajustar conforme regra */ : 0;
  const outros = 0;
  const desconto = contract.desconto || 0;
  const valorTotal = Math.max(0, valorAluguel + valorCondominio + iptu + outros - desconto);
  return {
    companyId: contract.companyId,
    contractId: contract.id,
    tenantId: contract.inquilinoId,
    ownerId: contract.proprietarioId,
    competencia,
    vencimento: dueDateFrom(contract, competencia),
    valorAluguel,
    valorCondominio,
    iptu,
    outrosLancamentos: outros,
    desconto,
    multa: 0,
    juros: 0,
    valorTotal,
    status: "Pendente",
  };
}

