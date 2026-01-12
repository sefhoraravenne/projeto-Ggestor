
import { ChangeDetectionStrategy, Component, output, input, computed } from '@angular/core';
import { NotificationService } from '../../../services/notification.service';
import { AvatarService } from '../../../services/avatar.service';
import { inject } from '@angular/core';
import { Avatar } from '../../../models/user.model';

@Component({
  selector: 'app-avatar-uploader',
  templateUrl: './avatar-uploader.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AvatarUploaderComponent {
  private notificationService = inject(NotificationService);
  private avatarService = inject(AvatarService);
  
  avatar = input<Avatar | undefined>();
  avatarChange = output<string>(); // Emite o avatarId

  avatarUrl = computed(() => {
    const avatar = this.avatar();
    return avatar?.url || 'https://picsum.photos/200';
  });

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      const file = input.files[0];
      if (file.size > 5 * 1024 * 1024) { // 5MB
        this.notificationService.error('Arquivo muito grande', 'Por favor, selecione uma imagem menor que 5MB.');
        return;
      }
      
      // Validar tipo de arquivo
      const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg', 'image/gif', 'image/webp'];
      if (!allowedTypes.includes(file.type)) {
        this.notificationService.error('Tipo inválido', 'Por favor, selecione apenas imagens (JPG, PNG, GIF, WEBP).');
        return;
      }

      // Fazer upload do arquivo
      this.avatarService.createAvatarFromFile(file).subscribe({
        next: (avatar) => {
          this.avatarChange.emit(avatar.id);
          this.notificationService.success('Avatar atualizado', 'Seu avatar foi atualizado com sucesso!');
        },
        error: (error) => {
          console.error('Erro ao criar avatar:', error);
          const errorMessage = error?.error?.message || 'Não foi possível atualizar o avatar.';
          this.notificationService.error('Erro', errorMessage);
        }
      });
    }
  }
}
