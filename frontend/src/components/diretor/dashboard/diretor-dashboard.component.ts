
import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChangeRequestService } from '../../../services/change-request.service';
import { ChangeRequest, RequestStatus } from '../../../models/change-request.model';
import { RequestCardComponent } from '../request-card/request-card.component';
import { SpinnerComponent } from '../../shared/spinner/spinner.component';
import { AvatarUploaderComponent } from '../../shared/avatar-uploader/avatar-uploader.component';
import { AuthService } from '../../../services/auth.service';
import { User } from '../../../models/user.model';
import { forkJoin } from 'rxjs';
import { ProjectService } from '../../../services/project.service';
import { UserService } from '../../../services/user.service';
import { Project } from '../../../models/project.model';
import { formatDateToDDMMYYYY } from '../../../utils/date.utils';

@Component({
  selector: 'app-diretor-dashboard',
  templateUrl: './diretor-dashboard.component.html',
  imports: [CommonModule, RequestCardComponent, SpinnerComponent, AvatarUploaderComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DiretorDashboardComponent {
  private changeRequestService = inject(ChangeRequestService);
  private projectService = inject(ProjectService);
  private userService = inject(UserService);
  
  authService = inject(AuthService);
  currentUser = this.authService.currentUser;

  activeTab = signal<'PENDENTE' | 'APROVADO' | 'REPROVADO' | 'LOGS'>('PENDENTE');
  logsFilter = signal<string>(''); // Filtro para aba Logs
  
  // FIX: Use writable signals for data and a dedicated loading signal.
  requests = signal<ChangeRequest[]>([]);
  allRequests = signal<ChangeRequest[]>([]); // Para logs - todas as solicitações
  projects = signal<Project[]>([]);
  users = signal<User[]>([]);
  isLoading = signal(true);

  constructor() {
    this.loadData();
  }

  private loadData() {
    this.isLoading.set(true);
    const currentTab = this.activeTab();
    
    // Se for LOGS, buscar todas as solicitações
    // Para outras abas, buscar apenas do status específico
    const requestsObservable = currentTab === 'LOGS' 
      ? this.changeRequestService.getAllChangeRequests()
      : this.changeRequestService.getChangeRequestsByStatus(currentTab as RequestStatus);
    
    forkJoin({
      requests: requestsObservable,
      projects: this.projectService.getProjects(),
      users: this.userService.getUsers()
    }).subscribe({
      next: (data) => {
        if (currentTab === 'LOGS') {
          this.allRequests.set(data.requests);
        } else {
          this.requests.set(data.requests);
        }
        this.projects.set(data.projects);
        this.users.set(data.users);
        this.isLoading.set(false);
      },
      error: (error) => {
        console.error('Erro ao carregar dados:', error);
        this.isLoading.set(false);
      }
    });
  }

  filteredRequests = computed(() => {
    const tab = this.activeTab();
    let requests = tab === 'LOGS' ? this.allRequests() : this.requests().filter(req => req.status === tab);
    
    // Aplicar filtro na aba Logs
    if (tab === 'LOGS' && this.logsFilter()) {
      const filter = this.logsFilter().toLowerCase();
      requests = requests.filter(req => {
        const details = this.getRequestDetails(req);
        return (
          details.projectName.toLowerCase().includes(filter) ||
          details.requestedBy.toLowerCase().includes(filter) ||
          details.currentScrumMaster.toLowerCase().includes(filter) ||
          details.newScrumMaster.toLowerCase().includes(filter) ||
          req.motivo.toLowerCase().includes(filter) ||
          req.status.toLowerCase().includes(filter)
        );
      });
    }
    
    return requests;
  });

  // Retorna apenas a última solicitação de cada projeto (sem duplicatas)
  getLatestRequestsByProject(): ChangeRequest[] {
    const tab = this.activeTab();
    const requests = tab === 'LOGS' ? this.allRequests() : this.requests();
    
    // Filtrar por status
    const filtered = requests.filter(req => req.status === tab);
    
    // Agrupar por projeto e pegar apenas a mais recente de cada
    const projectMap = new Map<string, ChangeRequest>();
    
    filtered.forEach(req => {
      const existing = projectMap.get(req.projetoId);
      if (!existing || new Date(req.criadoEm) > new Date(existing.criadoEm)) {
        projectMap.set(req.projetoId, req);
      }
    });
    
    return Array.from(projectMap.values()).sort((a, b) => 
      new Date(b.criadoEm).getTime() - new Date(a.criadoEm).getTime()
    );
  }

  setTab(tab: 'PENDENTE' | 'APROVADO' | 'REPROVADO' | 'LOGS') {
    this.activeTab.set(tab);
    this.loadData(); // Recarregar dados ao mudar de aba
  }

  onAvatarChange(avatarId: string) {
    const user = this.currentUser();
    if (user) {
      // Atualizar usuário com novo avatarId
      this.userService.updateUser(user.id, { avatarId }).subscribe({
        next: (updatedUser) => {
          this.authService.updateCurrentUser(updatedUser);
        },
        error: (error) => {
          console.error('Erro ao atualizar avatar:', error);
        }
      });
    }
  }

  refreshRequests() {
    // FIX: Call loadData to refresh component state.
    this.loadData();
  }

  getRequestDetails(request: ChangeRequest) {
    const project = this.projects().find(p => p.id === request.projetoId);
    const requestedBy = this.users().find(u => u.id === request.solicitadoPorGerenteId);
    
    // Usar o scrumMasterAnterior que vem do backend (salvo quando a solicitação foi criada)
    let currentScrumMasterName = 'N/A';
    if (request.scrumMasterAnterior) {
      currentScrumMasterName = request.scrumMasterAnterior.nome;
    } else if (request.scrumMasterAnteriorId) {
      // Fallback: buscar na lista de usuários se o objeto não vier
      const scrumMasterAnterior = this.users().find(u => u.id === request.scrumMasterAnteriorId);
      currentScrumMasterName = scrumMasterAnterior?.nome ?? 'N/A';
    } else {
      // Se não houver scrumMasterAnterior, usar o SM atual do projeto (para solicitações pendentes)
      const currentScrumMaster = this.users().find(u => u.id === project?.scrumMasterId);
      currentScrumMasterName = currentScrumMaster?.nome ?? 'N/A';
    }
    
    // Usar o novoScrumMaster que vem do backend
    let newScrumMasterName = 'Desconhecido';
    if (request.novoScrumMaster) {
      newScrumMasterName = request.novoScrumMaster.nome;
    } else {
      // Fallback: buscar na lista de usuários se o objeto não vier
      const newScrumMaster = this.users().find(u => u.id === request.novoScrumMasterId);
      newScrumMasterName = newScrumMaster?.nome ?? 'Desconhecido';
    }
    
    return {
      projectName: project?.titulo ?? 'Desconhecido',
      requestedBy: requestedBy?.nome ?? 'Desconhecido',
      currentScrumMaster: currentScrumMasterName,
      newScrumMaster: newScrumMasterName
    }
  }

  formatDate(dateString: string): string {
    if (!dateString) return 'N/A';
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch (e) {
      return 'N/A';
    }
  }

  getProject(projetoId: string): Project | undefined {
    return this.projects().find(p => p.id === projetoId);
  }

  getAprovadoPor(aprovadoPorDiretorId?: string): User | undefined {
    if (!aprovadoPorDiretorId) return undefined;
    return this.users().find(u => u.id === aprovadoPorDiretorId);
  }
}
