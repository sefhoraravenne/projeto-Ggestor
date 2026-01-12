
import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Project } from '../../../models/project.model';
import { ChangeRequest } from '../../../models/change-request.model';

@Component({
  selector: 'app-projeto-card-gerente',
  templateUrl: './projeto-card-gerente.component.html',
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjetoCardGerenteComponent {
  project = input.required<Project>();
  lastRequest = input<ChangeRequest | undefined>();
  scrumMasterName = input.required<string>();
  
  changeRequest = output<void>();
  
  requestChange() {
    this.changeRequest.emit();
  }
}
