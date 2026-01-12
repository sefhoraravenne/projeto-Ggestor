
export interface ScrumMaster {
  id: string;
  nome: string;
  email?: string;
  cargo: string;
}

export interface Project {
  id: string;
  titulo: string;
  detalhes: string;
  gerenteDeliveryIds: string[];
  scrumMasterId?: string;
  scrumMaster?: ScrumMaster; // Objeto do scrum master quando vem do backend
  motivoTroca?: string | null;
  dataCriacao: string; // ISO
}
