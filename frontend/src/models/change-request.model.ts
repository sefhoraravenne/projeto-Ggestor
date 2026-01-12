
export type RequestStatus = 'PENDENTE' | 'APROVADO' | 'REPROVADO';

export interface User {
  id: string;
  nome: string;
  email?: string;
  cargo: string;
}

export interface ChangeRequest {
  id: string;
  projetoId: string;
  solicitadoPorGerenteId: string;
  scrumMasterAnteriorId?: string;
  novoScrumMasterId: string;
  dataSolicitada: string; // ISO
  motivo: string;
  status: RequestStatus;
  criadoEm: string; // ISO
  motivoReprovacao?: string;
  aprovadoPorDiretorId?: string;
  scrumMasterAnterior?: User;
  novoScrumMaster?: User;
}
