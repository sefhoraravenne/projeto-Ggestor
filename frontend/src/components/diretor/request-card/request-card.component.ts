
import { ChangeDetectionStrategy, Component, computed, inject, input, output, signal } from '@angular/core';
import { ChangeRequest } from '../../../models/change-request.model';
import { formatDateToDDMMYYYY } from '../../../utils/date.utils';
import { CommonModule } from '@angular/common';
import { NotificationService } from '../../../services/notification.service';
import { ChangeRequestService } from '../../../services/change-request.service';
import { ProjectService } from '../../../services/project.service';
import { AuthService } from '../../../services/auth.service';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'app-request-card',
  templateUrl: './request-card.component.html',
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RequestCardComponent {
  request = input.required<ChangeRequest>();
  projectName = input.required<string>();
  requestedBy = input.required<string>();
  currentScrumMaster = input.required<string>();
  newScrumMaster = input.required<string>();
  
  requestUpdated = output<void>();

  private notificationService = inject(NotificationService);
  private changeRequestService = inject(ChangeRequestService);
  private projectService = inject(ProjectService);
  private authService = inject(AuthService);

  isProcessing = signal(false);

  formattedDataSolicitada = computed(() => formatDateToDDMMYYYY(this.request().dataSolicitada));
  formattedDataCriacao = computed(() => formatDateToDDMMYYYY(this.request().criadoEm));

  async approve() {
    const confirmed = await this.notificationService.confirm(
      'Aprovar Solicitação?',
      `Você tem certeza que deseja aprovar a troca do Scrum Master para o projeto ${this.projectName()}?`,
      'Sim, aprovar!'
    );

    if (confirmed) {
      this.isProcessing.set(true);
      try {
        const directorId = this.authService.currentUser()?.id;
        if (!directorId) {
          throw new Error('Diretor não autenticado.');
        }

        // Aprovar solicitação via API
        await firstValueFrom(this.changeRequestService.approveChangeRequest(this.request().id));
        
        this.notificationService.success('Aprovado!', 'A troca de Scrum Master foi aprovada com sucesso.');
        this.requestUpdated.emit();
      } catch (e) {
        this.notificationService.error('Erro', 'Não foi possível aprovar a solicitação.');
        console.error(e);
      } finally {
        this.isProcessing.set(false);
      }
    }
  }

  async reject() {
    const reason = await this.notificationService.prompt('Reprovar Solicitação', 'Por favor, insira o motivo da reprovação:');

    if (reason) {
      this.isProcessing.set(true);
      try {
        const directorId = this.authService.currentUser()?.id;
        if (!directorId) {
          throw new Error('Diretor não autenticado.');
        }
        
        // Reprovar solicitação via API
        await firstValueFrom(this.changeRequestService.rejectChangeRequest(this.request().id, reason));
        
        this.notificationService.success('Reprovado!', 'A solicitação foi reprovada com sucesso.');
        this.requestUpdated.emit();
      } catch (e) {
        this.notificationService.error('Erro', 'Não foi possível reprovar a solicitação.');
        console.error(e);
      } finally {
        this.isProcessing.set(false);
      }
    }
  }
}
