
import { ChangeDetectionStrategy, Component, inject, signal, effect } from '@angular/core';
import { ProjectService } from '../../../../services/project.service';
import { ModalService } from '../../../../services/modal.service';
import { CommonModule } from '@angular/common';
import { SpinnerComponent } from '../../../shared/spinner/spinner.component';
import { formatDateToDDMMYYYY } from '../../../../utils/date.utils';
import { NotificationService } from '../../../../services/notification.service';
import { Project } from '../../../../models/project.model';

@Component({
  selector: 'app-projetos-list',
  templateUrl: './projetos-list.component.html',
  imports: [CommonModule, SpinnerComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjetosListComponent {
  private projectService = inject(ProjectService);
  private notificationService = inject(NotificationService);
  private modalService = inject(ModalService);

  projects = signal<Project[]>([]);
  filteredProjects = signal<Project[]>([]);
  searchFilter = signal<string>('');
  isLoading = signal(true);

  
  constructor() {
    this.loadProjects();
    // Aplicar filtro quando searchFilter ou projects mudarem
    effect(() => {
      const filter = this.searchFilter().toLowerCase();
      const projects = this.projects();
      if (!filter) {
        this.filteredProjects.set(projects);
      } else {
        this.filteredProjects.set(
          projects.filter(p => 
            p.titulo.toLowerCase().includes(filter) ||
            p.detalhes.toLowerCase().includes(filter)
          )
        );
      }
    });
  }

  loadProjects() {
    this.isLoading.set(true);
    this.projectService.getProjects().subscribe({
        next: (data) => {
            this.projects.set(data);
            this.isLoading.set(false);
        },
        error: () => {
             this.notificationService.error('Erro', 'Não foi possível carregar os projetos.');
             this.isLoading.set(false);
        }
    });
  }

  async deleteProject(project: Project) {
    const confirmed = await this.notificationService.confirm(
        'Deletar Projeto?',
        `Você tem certeza que deseja deletar o projeto "${project.titulo}"? Esta ação não pode ser desfeita.`
    );

    if (confirmed) {
        this.projectService.deleteProject(project.id).subscribe({
            next: () => {
                this.notificationService.success('Sucesso', 'Projeto deletado com sucesso.');
                this.loadProjects();
            },
            error: () => {
                this.notificationService.error('Erro', 'Não foi possível deletar o projeto.');
            }
        });
    }
  }

  formatDate(iso: string) {
    return formatDateToDDMMYYYY(iso);
  }

  async openProjectModal(project?: Project) {
    console.log('📝 Abrindo modal de projeto', project ? 'edição' : 'criação');
    const result = await this.modalService.openProjectForm(project);
    
    if (result.isConfirmed && result.value) {
      console.log('📤 Dados do formulário:', result.value);
      this.isLoading.set(true);
      
      // Preparar dados no formato esperado pelo backend
      // Backend espera gerenteDeliveryId (string), não array
      const projectData: any = {
        titulo: result.value.titulo,
        detalhes: result.value.detalhes,
        gerenteDeliveryId: result.value.gerenteDeliveryId, // String direta
        scrumMasterId: result.value.scrumMasterId || undefined,
        motivoTroca: result.value.motivoTroca || undefined,
      };
      
      console.log('📤 Dados preparados para envio:', projectData);
      
      const operation$ = project
        ? this.projectService.updateProject(project.id, projectData)
        : this.projectService.createProject(projectData);

      operation$.subscribe({
        next: () => {
          console.log('✅ Projeto salvo com sucesso');
          this.notificationService.success('Sucesso!', `Projeto ${project ? 'atualizado' : 'criado'} com sucesso.`);
          this.loadProjects();
        },
        error: (error) => {
          console.error('❌ Erro ao salvar projeto:', error);
          console.error('❌ Detalhes do erro:', JSON.stringify(error, null, 2));
          const errorMessage = error?.error?.message || error?.error?.error || 'Ocorreu um erro ao salvar o projeto.';
          this.notificationService.error('Erro!', errorMessage);
          this.isLoading.set(false);
        }
      });
    }
  }
}
