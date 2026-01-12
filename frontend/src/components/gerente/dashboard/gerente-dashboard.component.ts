
import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { forkJoin, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { ProjectService } from '../../../services/project.service';
import { ChangeRequestService } from '../../../services/change-request.service';
import { AuthService } from '../../../services/auth.service';
import { toSignal } from '@angular/core/rxjs-interop';
import { SpinnerComponent } from '../../shared/spinner/spinner.component';
import { ProjetoCardGerenteComponent } from '../projeto-card-gerente/projeto-card-gerente.component';
import { UserService } from '../../../services/user.service';
import { Project } from '../../../models/project.model';
import { ChangeRequest } from '../../../models/change-request.model';
import { User } from '../../../models/user.model';
import { SolicitarTrocaModalComponent } from '../solicitar-troca-modal/solicitar-troca-modal.component';

@Component({
  selector: 'app-gerente-dashboard',
  templateUrl: './gerente-dashboard.component.html',
  imports: [CommonModule, SpinnerComponent, ProjetoCardGerenteComponent, SolicitarTrocaModalComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GerenteDashboardComponent {
  private projectService = inject(ProjectService);
  private changeRequestService = inject(ChangeRequestService);
  authService = inject(AuthService);
  private userService = inject(UserService);

  currentUser = this.authService.currentUser;
  
  isModalOpen = signal(false);
  selectedProject = signal<Project | null>(null);

  private data$ = forkJoin({
    projects: this.projectService.getProjects().pipe(
      catchError(error => {
        console.error('❌ Erro ao carregar projetos:', error);
        return of([]);
      })
    ),
    requests: this.changeRequestService.getChangeRequests().pipe(
      catchError(error => {
        console.error('❌ Erro ao carregar solicitações:', error);
        return of([]);
      })
    ),
    users: this.userService.getUsers().pipe(
      catchError(error => {
        console.error('❌ Erro ao carregar usuários (pode ser 403 - sem permissão):', error);
        // Gerente não tem permissão para listar usuários, retornar array vazio
        return of([]);
      })
    ),
    scrumMasters: this.userService.getScrumMasters().pipe(
      catchError(error => {
        console.error('❌ Erro ao carregar scrum masters:', error);
        return of([]);
      })
    )
  });

  private dataState = toSignal(this.data$, { initialValue: { projects: [], requests: [], users: [], scrumMasters: [] } });

  isLoading = computed(() => !this.dataState());
  allProjects = computed(() => this.dataState().projects);
  allRequests = computed(() => this.dataState().requests);
  allUsers = computed(() => this.dataState().users);
  
  scrumMasters = computed(() => {
    // Usar scrum masters da requisição específica, ou filtrar da lista de usuários se disponível
    const fromEndpoint = this.dataState().scrumMasters || [];
    const fromUsers = this.allUsers().filter(u => u.cargo === 'SCRUM_MASTER');
    return fromEndpoint.length > 0 ? fromEndpoint : fromUsers;
  });

  managerProjects = computed(() => {
    const userId = this.currentUser()?.id;
    if (!userId) {
      console.log('❌ Usuário não encontrado no dashboard do gerente');
      return [];
    }
    
    console.log('👤 Usuário atual (gerente):', userId);
    console.log('📋 Total de projetos carregados:', this.allProjects().length);
    
    // Log detalhado de cada projeto
    this.allProjects().forEach((p, index) => {
      console.log(`📋 Projeto ${index + 1}:`, {
        id: p.id,
        titulo: p.titulo,
        gerenteDeliveryIds: p.gerenteDeliveryIds,
        gerenteDeliveryIds_tipo: typeof p.gerenteDeliveryIds,
        gerenteDeliveryIds_length: p.gerenteDeliveryIds?.length,
        userId: userId,
        userId_tipo: typeof userId,
        includes: p.gerenteDeliveryIds?.includes(userId)
      });
    });
    
    const filtered = this.allProjects().filter(p => {
      if (!p.gerenteDeliveryIds || !Array.isArray(p.gerenteDeliveryIds)) {
        console.log(`⚠️ Projeto ${p.titulo} não tem gerenteDeliveryIds válido:`, p.gerenteDeliveryIds);
        return false;
      }
      
      const includes = p.gerenteDeliveryIds.includes(userId);
      console.log(`🔍 Projeto "${p.titulo}": gerenteDeliveryIds=${JSON.stringify(p.gerenteDeliveryIds)}, userId=${userId}, includes? ${includes}`);
      return includes;
    });
    
    console.log(`✅ Projetos filtrados para o gerente ${userId}: ${filtered.length} de ${this.allProjects().length}`);
    if (filtered.length > 0) {
      console.log('✅ Projetos que serão exibidos:', filtered.map(p => p.titulo));
    } else {
      console.log('⚠️ Nenhum projeto encontrado para este gerente!');
    }
    
    return filtered;
  });

  getLastRequestForProject(projectId: string): ChangeRequest | undefined {
    return this.allRequests()
        .filter(r => r.projetoId === projectId)
        .sort((a, b) => new Date(b.criadoEm).getTime() - new Date(a.criadoEm).getTime())[0];
  }

  getScrumMasterName(project: Project): string {
    // Primeiro tentar usar o objeto scrumMaster que vem do backend
    if (project.scrumMaster?.nome) {
      return project.scrumMaster.nome;
    }
    // Se não tiver, tentar buscar na lista de usuários
    if (project.scrumMasterId) {
      const user = this.allUsers().find(u => u.id === project.scrumMasterId);
      if (user?.nome) {
        return user.nome;
      }
    }
    return 'Não definido';
  }

  getProjectRequests(projectId: string): ChangeRequest[] {
    return this.allRequests().filter(r => r.projetoId === projectId);
  }

  openChangeModal(project: Project) {
    this.selectedProject.set(project);
    this.isModalOpen.set(true);
  }

  closeModal() {
    this.isModalOpen.set(false);
    this.selectedProject.set(null);
  }
  
  handleRequestSubmitted() {
     // This is a mock refresh. In a real app, you might refetch or use a more robust state management solution.
    this.closeModal();
    this.changeRequestService.getChangeRequests().subscribe(requests => {
        // Since we cannot set a toSignal signal, this won't refresh the view automatically.
        // A more complex state management approach is needed for a real app. For now, the user has to refresh.
    });
  }

}
