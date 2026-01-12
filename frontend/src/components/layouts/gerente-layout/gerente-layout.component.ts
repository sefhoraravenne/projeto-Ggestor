
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from '../../shared/sidebar/sidebar.component';
import { AuthService } from '../../../services/auth.service';
import { UserService } from '../../../services/user.service';
import { inject } from '@angular/core';
import { AvatarUploaderComponent } from '../../shared/avatar-uploader/avatar-uploader.component';
import { User } from '../../../models/user.model';

@Component({
  selector: 'app-gerente-layout',
  templateUrl: './gerente-layout.component.html',
  imports: [RouterOutlet, SidebarComponent, AvatarUploaderComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GerenteLayoutComponent {
  authService = inject(AuthService);
  currentUser = this.authService.currentUser;

  private userService = inject(UserService);

  onAvatarChange(avatarId: string) {
    console.log('🖼️ Avatar alterado, novo avatarId:', avatarId);
    const user = this.currentUser();
    if (user) {
      console.log('👤 Atualizando usuário:', user.id, 'com avatarId:', avatarId);
      // Atualizar usuário com novo avatarId
      this.userService.updateUser(user.id, { avatarId }).subscribe({
        next: (updatedUser) => {
          console.log('✅ Usuário atualizado com sucesso:', updatedUser);
          console.log('🖼️ Avatar do usuário atualizado:', updatedUser.avatar);
          this.authService.updateCurrentUser(updatedUser);
        },
        error: (error) => {
          console.error('❌ Erro ao atualizar avatar:', error);
          console.error('❌ Detalhes do erro:', JSON.stringify(error, null, 2));
          if (error?.error?.message) {
            console.error('❌ Mensagem de erro:', error.error.message);
          }
        }
      });
    } else {
      console.error('❌ Usuário não encontrado');
    }
  }
}
