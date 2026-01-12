
import { ChangeDetectionStrategy, Component, inject, signal, effect } from '@angular/core';
import { UserService } from '../../../../services/user.service';
import { NotificationService } from '../../../../services/notification.service';
import { ModalService } from '../../../../services/modal.service';
import { User } from '../../../../models/user.model';
import { CommonModule } from '@angular/common';
import { SpinnerComponent } from '../../../shared/spinner/spinner.component';
import { formatDateToDDMMYYYY } from '../../../../utils/date.utils';

@Component({
  selector: 'app-usuarios-list',
  templateUrl: './usuarios-list.component.html',
  imports: [CommonModule, SpinnerComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UsuariosListComponent {
  private userService = inject(UserService);
  private notificationService = inject(NotificationService);
  private modalService = inject(ModalService);
  
  users = signal<User[]>([]);
  filteredUsers = signal<User[]>([]);
  searchFilter = signal<string>('');
  isLoading = signal(true);

  constructor() {
    this.loadUsers();
    // Aplicar filtro quando searchFilter ou users mudarem
    effect(() => {
      const filter = this.searchFilter().toLowerCase();
      const users = this.users();
      if (!filter) {
        this.filteredUsers.set(users);
      } else {
        this.filteredUsers.set(
          users.filter(u => 
            u.nome.toLowerCase().includes(filter) ||
            (u.email && u.email.toLowerCase().includes(filter)) ||
            u.cargo.toLowerCase().includes(filter)
          )
        );
      }
    });
  }
  
  loadUsers() {
    this.isLoading.set(true);
    this.userService.getUsers().subscribe({
        next: (data) => {
            this.users.set(data);
            this.isLoading.set(false);
        },
        error: () => {
             this.notificationService.error('Erro', 'Não foi possível carregar os usuários.');
             this.isLoading.set(false);
        }
    });
  }

  async deleteUser(user: User) {
    const confirmed = await this.notificationService.confirm(
        'Deletar Usuário?',
        `Você tem certeza que deseja deletar o usuário "${user.nome}"? Esta ação não pode ser desfeita.`
    );

    if (confirmed) {
        this.userService.deleteUser(user.id).subscribe({
            next: () => {
                this.notificationService.success('Sucesso', 'Usuário deletado com sucesso.');
                this.loadUsers();
            },
            error: () => {
                this.notificationService.error('Erro', 'Não foi possível deletar o usuário.');
            }
        });
    }
  }

  formatDate(iso: string) {
    return formatDateToDDMMYYYY(iso);
  }

  formatRole(role: string) {
    return role.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase());
  }

  async openUserModal(user?: User) {
    console.log('📝 Abrindo modal de usuário', user ? 'edição' : 'criação');
    const result = await this.modalService.openUserForm(user);
    
    if (result.isConfirmed && result.value) {
      console.log('📤 Dados do formulário:', result.value);
      this.isLoading.set(true);
      
      const operation$ = user
        ? this.userService.updateUser(user.id, result.value)
        : this.userService.createUser(result.value);

      operation$.subscribe({
        next: () => {
          console.log('✅ Usuário salvo com sucesso');
          this.notificationService.success('Sucesso!', `Usuário ${user ? 'atualizado' : 'criado'} com sucesso.`);
          this.loadUsers();
        },
        error: (error) => {
          console.error('❌ Erro ao salvar usuário:', error);
          const errorMessage = error?.error?.message || error?.error?.error || 'Ocorreu um erro ao salvar o usuário.';
          this.notificationService.error('Erro!', errorMessage);
          this.isLoading.set(false);
        }
      });
    }
  }
}
