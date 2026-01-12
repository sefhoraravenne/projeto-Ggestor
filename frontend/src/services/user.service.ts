import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { User } from '../models/user.model';
import { Observable } from 'rxjs';
import { environment } from '../environments/environment';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private http = inject(HttpClient);
  private authService = inject(AuthService);

  private getHeaders(): HttpHeaders {
    const token = this.authService.getToken();
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
  }

  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(`${environment.apiUrl}/users`, {
      headers: this.getHeaders()
    });
  }

  getUser(id: string): Observable<User> {
    return this.http.get<User>(`${environment.apiUrl}/users/${id}`, {
      headers: this.getHeaders()
    });
  }

  createUser(user: Omit<User, 'id' | 'criadoEm'>): Observable<User> {
    return this.http.post<User>(`${environment.apiUrl}/users`, user, {
      headers: this.getHeaders()
    });
  }

  updateUser(id: string, user: Partial<User>): Observable<User> {
    return this.http.patch<User>(`${environment.apiUrl}/users/${id}`, user, {
      headers: this.getHeaders()
    });
  }

  deleteUser(id: string): Observable<any> {
    return this.http.delete(`${environment.apiUrl}/users/${id}`, {
      headers: this.getHeaders()
    });
  }

  getScrumMasters(): Observable<User[]> {
    return this.http.get<User[]>(`${environment.apiUrl}/users/scrum-masters`, {
      headers: this.getHeaders()
    });
  }
}
