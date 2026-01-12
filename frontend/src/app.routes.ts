
import { Routes } from '@angular/router';
import { LoginComponent } from './components/auth/login/login.component';
import { DiretorLayoutComponent } from './components/layouts/diretor-layout/diretor-layout.component';
import { GerenteLayoutComponent } from './components/layouts/gerente-layout/gerente-layout.component';
import { authGuard } from './guards/auth.guard';
import { roleGuard } from './guards/role.guard';
import { DiretorDashboardComponent } from './components/diretor/dashboard/diretor-dashboard.component';
import { ProjetosListComponent } from './components/diretor/projetos/projetos-list/projetos-list.component';
import { ProjetoFormComponent } from './components/diretor/projetos/projeto-form/projeto-form.component';
import { UsuariosListComponent } from './components/diretor/usuarios/usuarios-list/usuarios-list.component';
import { UsuarioFormComponent } from './components/diretor/usuarios/usuario-form/usuario-form.component';
import { GerenteDashboardComponent } from './components/gerente/dashboard/gerente-dashboard.component';
import { HistoricoGerenteComponent } from './components/gerente/historico/historico-gerente.component';

export const APP_ROUTES: Routes = [
  { path: 'login', component: LoginComponent },
  {
    path: 'diretor',
    component: DiretorLayoutComponent,
    canActivate: [authGuard, roleGuard],
    data: { roles: ['DIRETOR'] },
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: DiretorDashboardComponent },
      { path: 'projetos', component: ProjetosListComponent },
      { path: 'projetos/novo', component: ProjetoFormComponent },
      { path: 'projetos/editar/:id', component: ProjetoFormComponent },
      { path: 'usuarios', component: UsuariosListComponent },
      { path: 'usuarios/novo', component: UsuarioFormComponent },
      { path: 'usuarios/editar/:id', component: UsuarioFormComponent },
    ],
  },
  {
    path: 'gerente',
    component: GerenteLayoutComponent,
    canActivate: [authGuard, roleGuard],
    data: { roles: ['GERENTE_DELIVERY'] },
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: GerenteDashboardComponent },
      { path: 'historico', component: HistoricoGerenteComponent },
    ],
  },
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: '**', redirectTo: '/login' },
];
