
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ProjectService } from '../../../../services/project.service';
import { UserService } from '../../../../services/user.service';
import { NotificationService } from '../../../../services/notification.service';
import { User } from '../../../../models/user.model';
import { CommonModule } from '@angular/common';
import { forkJoin, of } from 'rxjs';
import { switchMap, take } from 'rxjs/operators';
import { SpinnerComponent } from '../../../shared/spinner/spinner.component';
import { Project } from '../../../../models/project.model';

@Component({
  selector: 'app-projeto-form',
  templateUrl: './projeto-form.component.html',
  imports: [CommonModule, ReactiveFormsModule, RouterLink, SpinnerComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjetoFormComponent {
  private fb: FormBuilder = inject(FormBuilder);
  private route: ActivatedRoute = inject(ActivatedRoute);
  private router: Router = inject(Router);
  private projectService = inject(ProjectService);
  private userService = inject(UserService);
  private notificationService = inject(NotificationService);

  form = this.fb.group({
    titulo: ['', Validators.required],
    detalhes: [''],
    gerenteDeliveryId: ['', Validators.required], // Mudado para select simples
    scrumMasterId: [''],
    motivoTroca: [''],
  });

  isLoading = signal(true);
  isEditMode = signal(false);
  projectId: string | null = null;
  
  gerentes = signal<User[]>([]);
  scrumMasters = signal<User[]>([]);

  constructor() {
    const users$ = this.userService.getUsers().pipe(take(1));
    const project$ = this.route.paramMap.pipe(
        take(1),
        switchMap(params => {
            this.projectId = params.get('id');
            if (this.projectId) {
                this.isEditMode.set(true);
                return this.projectService.getProject(this.projectId);
            }
            return of(null);
        })
    );

    forkJoin({ users: users$, project: project$ }).subscribe(({ users, project }) => {
        const gerentes = users.filter(u => u.cargo === 'GERENTE_DELIVERY');
        this.gerentes.set(gerentes);
        this.scrumMasters.set(users.filter(u => u.cargo === 'SCRUM_MASTER'));
        
        if (project) {
            this.form.patchValue({
                titulo: project.titulo,
                detalhes: project.detalhes,
                gerenteDeliveryId: project.gerenteDeliveryIds?.[0] || '', // Pegar primeiro gerente
                scrumMasterId: project.scrumMasterId || '',
                motivoTroca: project.motivoTroca
            });
        }
        
        this.isLoading.set(false);
    });
  }

  onSubmit() {
    console.log('📝 Submetendo formulário de projeto');
    console.log('Form value:', this.form.value);
    console.log('Form valid:', this.form.valid);
    console.log('Form errors:', this.form.errors);

    if (this.form.invalid) {
      console.log('❌ Formulário inválido');
      this.notificationService.error('Formulário Inválido', 'Por favor, preencha todos os campos obrigatórios.');
      return;
    }
    
    this.isLoading.set(true);
    const formValue = this.form.getRawValue();
    console.log('Form raw value:', formValue);

    // Preparar dados para o backend (que espera gerenteDeliveryId, não gerenteDeliveryIds)
    const projectData: any = {
      titulo: formValue.titulo,
      detalhes: formValue.detalhes,
      gerenteDeliveryId: formValue.gerenteDeliveryId, // Backend espera ID único, não array
      scrumMasterId: formValue.scrumMasterId || undefined,
      motivoTroca: formValue.motivoTroca || undefined,
    };

    console.log('📤 Dados a serem enviados:', projectData);

    const operation$ = this.isEditMode() && this.projectId
      ? this.projectService.updateProject(this.projectId, projectData as Partial<Project>)
      : this.projectService.createProject(projectData as Omit<Project, 'id' | 'dataCriacao'>);

    operation$.subscribe({
      next: (result) => {
        console.log('✅ Projeto salvo com sucesso:', result);
        this.notificationService.success('Sucesso!', `Projeto ${this.isEditMode() ? 'atualizado' : 'criado'} com sucesso.`);
        this.router.navigate(['/diretor']); // Redirecionar para dashboard
      },
      error: (error) => {
        console.error('❌ Erro ao salvar projeto:', error);
        console.error('Erro completo:', JSON.stringify(error, null, 2));
        const errorMessage = error?.error?.message || error?.error?.error || 'Ocorreu um erro ao salvar o projeto.';
        this.notificationService.error('Erro!', errorMessage);
        this.isLoading.set(false);
      }
    });
  }
}