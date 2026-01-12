import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChangeRequestService } from '../../../services/change-request.service';
import { ChangeRequest } from '../../../models/change-request.model';
import { SpinnerComponent } from '../../shared/spinner/spinner.component';
import { AuthService } from '../../../services/auth.service';
import { UserService } from '../../../services/user.service';
import { ProjectService } from '../../../services/project.service';
import { forkJoin, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Project } from '../../../models/project.model';
import { User } from '../../../models/user.model';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-historico-gerente',
  templateUrl: './historico-gerente.component.html',
  imports: [CommonModule, SpinnerComponent, FormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HistoricoGerenteComponent {
  private changeRequestService = inject(ChangeRequestService);
  private projectService = inject(ProjectService);
  private userService = inject(UserService);
  
  authService = inject(AuthService);
  currentUser = this.authService.currentUser;

  requests = signal<ChangeRequest[]>([]);
  projects = signal<Project[]>([]);
  users = signal<User[]>([]);
  isLoading = signal(true);
  historicoFilter = signal<string>('');

  constructor() {
    this.loadData();
  }

  private loadData() {
    this.isLoading.set(true);
    
    forkJoin({
      requests: this.changeRequestService.getChangeRequests(),
      projects: this.projectService.getProjects(),
      users: this.userService.getUsers().pipe(
        catchError(() => of([])) // Gerente pode não ter permissão, retornar array vazio
      )
    }).subscribe({
      next: (data) => {
        this.requests.set(data.requests);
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

  filteredHistorico = computed(() => {
    const requests = this.requests();
    const filterText = this.historicoFilter().toLowerCase();
    
    if (!filterText) {
      return requests;
    }
    
    return requests.filter(req => {
      const project = this.projects().find(p => p.id === req.projetoId);
      const projectName = project?.titulo || '';
      const scrumMasterAnterior = req.scrumMasterAnterior?.nome || '';
      const novoScrumMaster = req.novoScrumMaster?.nome || '';
      
      return (
        projectName.toLowerCase().includes(filterText) ||
        scrumMasterAnterior.toLowerCase().includes(filterText) ||
        novoScrumMaster.toLowerCase().includes(filterText) ||
        req.motivo.toLowerCase().includes(filterText) ||
        req.status.toLowerCase().includes(filterText)
      );
    });
  });

  getRequestDetails(request: ChangeRequest) {
    const project = this.projects().find(p => p.id === request.projetoId);
    
    let currentScrumMasterName = 'N/A';
    if (request.scrumMasterAnterior) {
      currentScrumMasterName = request.scrumMasterAnterior.nome;
    } else if (request.scrumMasterAnteriorId) {
      const scrumMasterAnterior = this.users().find(u => u.id === request.scrumMasterAnteriorId);
      currentScrumMasterName = scrumMasterAnterior?.nome ?? 'N/A';
    }
    
    let newScrumMasterName = 'Desconhecido';
    if (request.novoScrumMaster) {
      newScrumMasterName = request.novoScrumMaster.nome;
    } else {
      const newScrumMaster = this.users().find(u => u.id === request.novoScrumMasterId);
      newScrumMasterName = newScrumMaster?.nome ?? 'Desconhecido';
    }
    
    return {
      projectName: project?.titulo ?? 'Desconhecido',
      currentScrumMaster: currentScrumMasterName,
      newScrumMaster: newScrumMasterName
    };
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

  getAprovadoPor(aprovadoPorDiretorId?: string): User | undefined {
    if (!aprovadoPorDiretorId) return undefined;
    return this.users().find(u => u.id === aprovadoPorDiretorId);
  }
}

