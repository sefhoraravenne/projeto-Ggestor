
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../services/auth.service';
import { NotificationService } from '../../../services/notification.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, ReactiveFormsModule],
})
export class LoginComponent {
  // FIX: Add explicit type for injected FormBuilder.
  private fb: FormBuilder = inject(FormBuilder);
  private authService = inject(AuthService);
  private notificationService = inject(NotificationService);
  
  isLoading = signal(false);
  logo = 'assets/logoSr.png'; // Caminho padrão do Angular para assets

  loginForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required],
  });

  get email() { return this.loginForm.get('email'); }
  get password() { return this.loginForm.get('password'); }

  async onSubmit() {
    if (this.loginForm.invalid) {
      return;
    }
    this.isLoading.set(true);
    const { email, password } = this.loginForm.value;
    try {
        const success = await this.authService.login(email!, password!);
        if (!success) {
            this.notificationService.error('Falha no Login', 'Email ou senha inválidos.');
        }
    } catch (e) {
        this.notificationService.error('Erro', 'Ocorreu um erro ao tentar fazer login.');
    } finally {
        this.isLoading.set(false);
    }
  }
}