
import { ChangeDetectionStrategy, Component, inject, input, output, signal, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Project } from '../../../models/project.model';
import { User } from '../../../models/user.model';
import { changeRequestDateValidator } from '../../../utils/validators';
import { ChangeRequestService } from '../../../services/change-request.service';
import { NotificationService } from '../../../services/notification.service';
import { AuthService } from '../../../services/auth.service';
import { ChangeRequest } from '../../../models/change-request.model';

@Component({
  selector: 'app-solicitar-troca-modal',
  templateUrl: './solicitar-troca-modal.component.html',
  imports: [CommonModule, ReactiveFormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SolicitarTrocaModalComponent {
  project = input.required<Project>();
  scrumMasters = input.required<User[]>();
  previousRequests = input<ChangeRequest[]>([]);

  close = output<void>();
  requestSubmitted = output<void>();

  // FIX: Add explicit type for injected FormBuilder.
  private fb: FormBuilder = inject(FormBuilder);
  private changeRequestService = inject(ChangeRequestService);
  private notificationService = inject(NotificationService);
  private authService = inject(AuthService);

  isSubmitting = signal(false);

  form = this.fb.group({
    novoScrumMasterId: ['', Validators.required],
    dataSolicitada: ['', Validators.required],
    motivo: ['', Validators.required]
  });

  constructor() {
    // Atualizar validação quando previousRequests mudar
    effect(() => {
      const requests = this.previousRequests();
      const dataControl = this.form.get('dataSolicitada');
      if (dataControl) {
        dataControl.setValidators([
          Validators.required,
          changeRequestDateValidator(requests)
        ]);
        dataControl.updateValueAndValidity();
      }
    });
  }

  get dataSolicitada() {
    return this.form.get('dataSolicitada');
  }

  onSubmit() {
    if (this.form.invalid) {
      this.notificationService.error('Formulário Inválido', 'Por favor, preencha todos os campos corretamente.');
      return;
    }

    this.isSubmitting.set(true);
    const currentUser = this.authService.currentUser();
    if (!currentUser) {
        this.notificationService.error('Erro', 'Usuário não autenticado.');
        this.isSubmitting.set(false);
        return;
    }

    const { novoScrumMasterId, dataSolicitada, motivo } = this.form.value;
    
    // Convert date to ISO with UTC midday
    const isoDate = new Date(dataSolicitada!).toISOString();

    const newRequest = {
        projetoId: this.project().id,
        solicitadoPorGerenteId: currentUser.id,
        novoScrumMasterId: novoScrumMasterId!,
        dataSolicitada: isoDate,
        motivo: motivo!,
        status: 'PENDENTE' as const
    };

    this.changeRequestService.createChangeRequest(newRequest).subscribe({
        next: () => {
            this.notificationService.success('Sucesso!', 'Sua solicitação foi enviada para aprovação.');
            this.requestSubmitted.emit();
        },
        error: () => {
            this.notificationService.error('Erro', 'Não foi possível enviar sua solicitação.');
            this.isSubmitting.set(false);
        }
    });
  }

  closeModal() {
    this.close.emit();
  }
}
