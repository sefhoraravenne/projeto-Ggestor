import { Injectable, signal, WritableSignal } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { User } from '../models/user.model';
import { LoggerService } from './logger.service';
import { firstValueFrom, catchError, of } from 'rxjs';
import { environment } from '../environments/environment';

const CURRENT_USER_KEY = 'srempresas_current_user';
const TOKEN_KEY = 'srempresas_token';

interface LoginResponse {
  access_token: string;
  user: User;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  currentUser: WritableSignal<User | null> = signal(null);

  constructor(
    private http: HttpClient,
    private router: Router,
    private logger: LoggerService
  ) {
    const storedUser = localStorage.getItem(CURRENT_USER_KEY);
    const storedToken = localStorage.getItem(TOKEN_KEY);
    
    if (storedUser && storedToken) {
      this.currentUser.set(JSON.parse(storedUser));
    }
  }

  isAuthenticated(): boolean {
    return !!this.currentUser() && !!localStorage.getItem(TOKEN_KEY);
  }

  getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  async login(email: string, senha: string): Promise<boolean> {
    try {
      const response = await firstValueFrom(
        this.http.post<LoginResponse>(`${environment.apiUrl}/auth/login`, {
          email,
          senha,
        }).pipe(
          catchError((error) => {
            this.logger.error('Login failed', { email, error });
            throw error;
          })
        )
      );

      if (response.user) {
        if (response.user.cargo === 'SCRUM_MASTER') {
          this.logger.error('Login attempt by Scrum Master', { email });
          return false;
        }

        this.currentUser.set(response.user);
        localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(response.user));
        localStorage.setItem(TOKEN_KEY, response.access_token);
        this.logger.info('Login successful', response.user);

        if (response.user.cargo === 'DIRETOR') {
          this.router.navigate(['/diretor']);
        } else if (response.user.cargo === 'GERENTE_DELIVERY') {
          this.router.navigate(['/gerente']);
        }
        return true;
      }

      return false;
    } catch (error: any) {
      this.logger.error('Login failed', { email, error });
      return false;
    }
  }

  logout() {
    this.currentUser.set(null);
    localStorage.removeItem(CURRENT_USER_KEY);
    localStorage.removeItem(TOKEN_KEY);
    this.router.navigate(['/login']);
    this.logger.info('User logged out');
  }

  updateCurrentUser(user: User) {
    this.currentUser.set(user);
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
  }
}
