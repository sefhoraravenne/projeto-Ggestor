import { Role } from './role.model';

export interface Avatar {
  id: string;
  url: string;
  tipo?: string;
  criadoEm: string;
}

export interface User {
  id: string;
  nome: string;
  cargo: Role;
  email?: string;
  senha?: string;
  avatarId?: string;
  avatar?: Avatar;
  criadoEm: string; // ISO
}
