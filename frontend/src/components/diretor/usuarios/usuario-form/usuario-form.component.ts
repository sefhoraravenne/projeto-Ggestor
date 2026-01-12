
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { UserService } from '../../../../services/user.service';
import { NotificationService } from '../../../../services/notification.service';
import { CommonModule } from '@angular/common';
import { SpinnerComponent } from '../../../shared/spinner/spinner.component';
import { Role } from '../../../../models/role.model';
import { User } from '../../../../models/user.model';

@Component({
  selector: 'app-usuario-form',
  templateUrl: './usuario-form.component.html',
  imports: [CommonModule, ReactiveFormsModule, RouterLink, SpinnerComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UsuarioFormComponent {
  // FIX: Add explicit types for injected services.
  private fb: FormBuilder = inject(FormBuilder);
  private route: ActivatedRoute = inject(ActivatedRoute);
  private router: Router = inject(Router);
  private userService = inject(UserService);
  private notificationService = inject(NotificationService);
  private cdr = inject(ChangeDetectorRef);

  form = this.fb.group({
    nome: ['', Validators.required],
    email: [''],
    cargo: ['SCRUM_MASTER' as Role, Validators.required],
    senha: [''],
  });

  isLoading = signal(true);
  isEditMode = signal(false);
  userId: string | null = null;
  
  roles: Role[] = ['DIRETOR', 'GERENTE_DELIVERY', 'SCRUM_MASTER'];

  constructor() {
    this.route.paramMap.subscribe(params => {
        this.userId = params.get('id');
        if (this.userId) {
            this.isEditMode.set(true);
            this.loadUserData(this.userId);
        } else {
            this.isLoading.set(false);
            // Aplicar validações iniciais para modo de criação
            setTimeout(() => {
                const cargo = this.form.get('cargo')?.value as Role;
                this.updateValidators(cargo);
            }, 0);
        }
    });

    // Configurar validações quando o cargo muda
    this.form.get('cargo')?.valueChanges.subscribe(cargo => {
        this.updateValidators(cargo as Role);
        this.formUpdateTrigger.update(v => v + 1);
        this.cdr.markForCheck();
    });

    // Garantir que a validação seja aplicada quando a senha muda
    this.form.get('senha')?.valueChanges.subscribe(() => {
        const cargo = this.form.get('cargo')?.value as Role;
        if (cargo !== 'SCRUM_MASTER') {
            const senhaControl = this.form.get('senha');
            if (senhaControl) {
                // Reaplicar validadores para garantir que estão ativos
                const isEdit = this.isEditMode();
                if (!isEdit) {
                    senhaControl.setValidators([Validators.required, Validators.minLength(6)]);
                } else {
                    senhaControl.setValidators([
                        (control) => {
                            const value = control.value;
                            if (!value || (typeof value === 'string' && value.trim().length === 0)) {
                                return null;
                            }
                            if (typeof value === 'string' && value.length < 6) {
                                return { minlength: { requiredLength: 6, actualLength: value.length } };
                            }
                            return null;
                        }
                    ]);
                }
                senhaControl.updateValueAndValidity();
                this.formUpdateTrigger.update(v => v + 1);
                this.cdr.markForCheck();
            }
        }
    });

    // Aplicar validações iniciais
    this.updateValidators('SCRUM_MASTER');
  }

  private updateValidators(cargo: Role) {
    const emailControl = this.form.get('email');
    const senhaControl = this.form.get('senha');

    if(cargo === 'SCRUM_MASTER') {
        emailControl?.clearValidators();
        senhaControl?.clearValidators();
        emailControl?.setValue('');
        senhaControl?.setValue('');
    } else {
        emailControl?.setValidators([Validators.required, Validators.email]);
        const isEdit = this.isEditMode();
        if (!isEdit) {
             // No modo de criação, senha é obrigatória e deve ter pelo menos 6 caracteres
             senhaControl?.setValidators([Validators.required, Validators.minLength(6)]);
             console.log('✅ Validação aplicada: senha obrigatória com mínimo de 6 caracteres (criação)');
        } else {
            // No modo de edição, se a senha for preenchida, deve ter pelo menos 6 caracteres
            // Usar validação customizada para permitir vazio mas validar se preenchido
            senhaControl?.setValidators([
                (control) => {
                    const value = control.value;
                    if (!value || (typeof value === 'string' && value.trim().length === 0)) {
                        return null; // Vazio é válido no modo de edição
                    }
                    if (typeof value === 'string' && value.length < 6) {
                        return { minlength: { requiredLength: 6, actualLength: value.length } };
                    }
                    return null;
                }
            ]);
            console.log('✅ Validação aplicada: senha opcional mas mínimo de 6 caracteres se preenchida (edição)');
        }
    }
    emailControl?.updateValueAndValidity({ emitEvent: false });
    senhaControl?.updateValueAndValidity({ emitEvent: false });
    console.log('🔍 Senha control após atualização:', {
        value: senhaControl?.value,
        invalid: senhaControl?.invalid,
        errors: senhaControl?.errors
    });
  }

  loadUserData(id: string) {
    this.userService.getUser(id).subscribe(user => {
        if(user) {
            this.form.patchValue(user);
            // Após carregar os dados, atualizar as validações baseadas no cargo
            const cargo = this.form.get('cargo')?.value as Role;
            this.updateValidators(cargo);
        }
        this.isLoading.set(false);
    });
  }

  // Signal para forçar atualização quando necessário
  private formUpdateTrigger = signal(0);

  isFormDisabled = computed(() => {
    // Forçar reavaliação
    this.formUpdateTrigger();
    
    if (this.form.invalid) {
      return true;
    }
    
    const cargo = this.form.get('cargo')?.value;
    if (cargo === 'SCRUM_MASTER') {
      return false;
    }
    
    const senhaControl = this.form.get('senha');
    const senha = senhaControl?.value || '';
    
    // Se o control está inválido, desabilitar
    if (senhaControl?.invalid) {
      return true;
    }
    
    // Validação adicional: verificar o valor diretamente
    if (!this.isEditMode()) {
      // No modo de criação, senha é obrigatória e deve ter pelo menos 6 caracteres
      if (!senha || typeof senha !== 'string' || senha.length < 6) {
        return true;
      }
    } else {
      // No modo de edição, se a senha for preenchida, deve ter pelo menos 6 caracteres
      if (senha && typeof senha === 'string' && senha.length > 0 && senha.length < 6) {
        return true;
      }
    }
    
    return false;
  });

  onSubmit() {
    console.log('📝 Submetendo formulário de usuário');
    console.log('Form value:', this.form.value);
    console.log('Form valid:', this.form.valid);
    console.log('Form errors:', this.form.errors);
    console.log('Cargo selecionado:', this.form.get('cargo')?.value);
    console.log('Senha errors:', this.form.get('senha')?.errors);
    console.log('isFormDisabled:', this.isFormDisabled());

    // Marcar todos os campos como touched para exibir erros
    this.form.markAllAsTouched();

    // BLOQUEAR se o formulário estiver desabilitado
    if (this.isFormDisabled()) {
      console.log('❌ Formulário desabilitado - bloqueando envio');
      this.notificationService.error('Formulário Inválido', 'Por favor, corrija os erros antes de salvar.');
      return;
    }

    // Validar apenas campos relevantes baseado no cargo
    const cargo = this.form.get('cargo')?.value;
    const nome = this.form.get('nome')?.value;
    
    if (!nome || !cargo) {
      console.log('❌ Nome ou cargo não preenchidos');
      this.notificationService.error('Formulário Inválido', 'Nome e cargo são obrigatórios.');
      return;
    }

    if (cargo !== 'SCRUM_MASTER') {
      const email = this.form.get('email')?.value;
      const emailControl = this.form.get('email');
      if (!email || emailControl?.invalid) {
        console.log('❌ Email inválido ou não preenchido');
        this.notificationService.error('Formulário Inválido', 'Email é obrigatório e deve ser válido.');
        return;
      }
      
      // Validar senha - SEMPRE verificar o valor diretamente
      const senhaControl = this.form.get('senha');
      const senha = senhaControl?.value || '';
      
      // Primeiro, atualizar a validação para garantir que está correta
      senhaControl?.updateValueAndValidity();
      
      // Verificar se o control está inválido
      if (senhaControl?.invalid) {
        console.log('❌ Senha inválida (control invalid):', senhaControl.errors);
        if (senhaControl.errors?.['required']) {
          this.notificationService.error('Formulário Inválido', 'A senha é obrigatória e deve ter pelo menos 6 caracteres.');
        } else if (senhaControl.errors?.['minlength']) {
          this.notificationService.error('Formulário Inválido', 'A senha deve ter pelo menos 6 caracteres.');
        } else {
          this.notificationService.error('Formulário Inválido', 'A senha deve ter pelo menos 6 caracteres.');
        }
        return;
      }
      
      // Validação adicional no onSubmit - SEMPRE verificar o valor diretamente
      if (!this.isEditMode()) {
        // No modo de criação, senha é obrigatória e deve ter pelo menos 6 caracteres
        if (!senha || typeof senha !== 'string' || senha.trim().length === 0) {
          console.log('❌ Senha não preenchida:', senha);
          this.notificationService.error('Formulário Inválido', 'A senha é obrigatória e deve ter pelo menos 6 caracteres.');
          return;
        }
        if (senha.length < 6) {
          console.log('❌ Senha com menos de 6 caracteres:', senha.length);
          this.notificationService.error('Formulário Inválido', 'A senha deve ter pelo menos 6 caracteres.');
          return;
        }
      } else {
        // No modo de edição, se a senha for preenchida, deve ter pelo menos 6 caracteres
        if (senha && typeof senha === 'string' && senha.trim().length > 0) {
          if (senha.length < 6) {
            console.log('❌ Senha com menos de 6 caracteres:', senha.length);
            this.notificationService.error('Formulário Inválido', 'A senha deve ter pelo menos 6 caracteres.');
            return;
          }
        }
      }
    }
    
    this.isLoading.set(true);
    let formData: any = {
      nome: this.form.get('nome')?.value,
      cargo: this.form.get('cargo')?.value,
    };

    // Adicionar email e senha apenas se não for Scrum Master
    if (formData.cargo !== 'SCRUM_MASTER') {
      formData.email = this.form.get('email')?.value;
      const senha = this.form.get('senha')?.value;
      if (senha || !this.isEditMode()) {
        formData.senha = senha;
      }
    }
    
    console.log('📤 Dados a serem enviados:', formData);

    const operation$ = this.isEditMode() && this.userId
      ? this.userService.updateUser(this.userId, formData as Partial<User>)
      : this.userService.createUser(formData as any);

    operation$.subscribe({
      next: (result) => {
        console.log('✅ Usuário salvo com sucesso:', result);
        this.notificationService.success('Sucesso!', `Usuário ${this.isEditMode() ? 'atualizado' : 'criado'} com sucesso.`);
        this.router.navigate(['/diretor']); // Redirecionar para dashboard
      },
      error: (error) => {
        console.error('❌ Erro ao salvar usuário:', error);
        console.error('Erro completo:', JSON.stringify(error, null, 2));
        const errorMessage = error?.error?.message || error?.error?.error || 'Ocorreu um erro ao salvar o usuário.';
        this.notificationService.error('Erro!', errorMessage);
        this.isLoading.set(false);
      }
    });
  }
}
