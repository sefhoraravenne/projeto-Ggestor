
import { User } from '../models/user.model';
import { Project } from '../models/project.model';
import { ChangeRequest } from '../models/change-request.model';

const today = new Date();
const todayISO = new Date(today.setUTCHours(12, 0, 0, 0)).toISOString();

export const MOCK_USERS: User[] = [
  { id: 'user-1', nome: 'Alice Vianna', cargo: 'DIRETOR', email: 'diretor@srempresas.com', senha: 'password123', criadoEm: todayISO, avatarUrl: 'https://picsum.photos/id/1005/200/200' },
  { id: 'user-2', nome: 'Bruno Costa', cargo: 'DIRETOR', email: 'diretor2@srempresas.com', senha: 'password123', criadoEm: todayISO, avatarUrl: 'https://picsum.photos/id/1011/200/200' },
  { id: 'user-3', nome: 'Carlos Eduardo', cargo: 'GERENTE_DELIVERY', email: 'gerente@srempresas.com', senha: 'password123', criadoEm: todayISO, avatarUrl: 'https://picsum.photos/id/1025/200/200' },
  { id: 'user-4', nome: 'Daniela Lima', cargo: 'GERENTE_DELIVERY', email: 'gerente2@srempresas.com', senha: 'password123', criadoEm: todayISO, avatarUrl: 'https://picsum.photos/id/1027/200/200' },
  { id: 'user-5', nome: 'Eduardo Faria', cargo: 'GERENTE_DELIVERY', email: 'gerente3@srempresas.com', senha: 'password123', criadoEm: todayISO, avatarUrl: 'https://picsum.photos/id/1028/200/200' },
  { id: 'user-6', nome: 'Fernanda Souza', cargo: 'SCRUM_MASTER', criadoEm: todayISO, avatarUrl: 'https://picsum.photos/id/1040/200/200' },
  { id: 'user-7', nome: 'Gabriel Martins', cargo: 'SCRUM_MASTER', criadoEm: todayISO, avatarUrl: 'https://picsum.photos/id/1055/200/200' },
  { id: 'user-8', nome: 'Heloisa Pereira', cargo: 'SCRUM_MASTER', criadoEm: todayISO, avatarUrl: 'https://picsum.photos/id/1065/200/200' },
];

export const MOCK_PROJECTS: Project[] = [
  { id: 'proj-1', titulo: 'Projeto Phoenix', detalhes: 'Desenvolvimento do novo sistema de e-commerce.', gerenteDeliveryIds: ['user-3'], scrumMasterId: 'user-6', dataCriacao: todayISO },
  { id: 'proj-2', titulo: 'Projeto Titan', detalhes: 'Migração de infraestrutura para a nuvem.', gerenteDeliveryIds: ['user-4'], scrumMasterId: 'user-7', dataCriacao: todayISO },
  { id: 'proj-3', titulo: 'Projeto Orion', detalhes: 'Implantação de sistema de CRM.', gerenteDeliveryIds: ['user-3', 'user-5'], scrumMasterId: 'user-8', dataCriacao: todayISO },
  { id: 'proj-4', titulo: 'Projeto Vega', detalhes: 'App mobile para clientes B2C.', gerenteDeliveryIds: ['user-4'], scrumMasterId: 'user-6', dataCriacao: todayISO },
];

export const MOCK_CHANGE_REQUESTS: ChangeRequest[] = [
  { 
    id: 'req-1', 
    projetoId: 'proj-1', 
    solicitadoPorGerenteId: 'user-3', 
    novoScrumMasterId: 'user-7', 
    dataSolicitada: new Date(new Date().setDate(today.getDate() + 15)).toISOString(),
    motivo: 'O Scrum Master atual está de férias programadas para o período crítico do projeto.',
    status: 'PENDENTE',
    criadoEm: todayISO
  },
  { 
    id: 'req-2', 
    projetoId: 'proj-2', 
    solicitadoPorGerenteId: 'user-4', 
    novoScrumMasterId: 'user-8', 
    dataSolicitada: new Date(new Date().setDate(today.getDate() + 20)).toISOString(),
    motivo: 'Necessidade de um perfil com mais experiência em projetos de infraestrutura.',
    status: 'APROVADO',
    aprovadoPorDiretorId: 'user-1',
    criadoEm: new Date(new Date().setDate(today.getDate() - 5)).toISOString()
  },
  { 
    id: 'req-3', 
    projetoId: 'proj-4', 
    solicitadoPorGerenteId: 'user-4', 
    novoScrumMasterId: 'user-8', 
    dataSolicitada: new Date(new Date().setDate(today.getDate() + 18)).toISOString(),
    motivo: 'Conflito de alocação com outro projeto prioritário.',
    status: 'REPROVADO',
    motivoReprovacao: 'O Scrum Master solicitado não tem disponibilidade na data. Por favor, escolha outro profissional.',
    aprovadoPorDiretorId: 'user-2',
    criadoEm: new Date(new Date().setDate(today.getDate() - 2)).toISOString()
  },
];
