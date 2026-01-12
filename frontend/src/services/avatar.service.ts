import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../environments/environment';
import { AuthService } from './auth.service';
import { Avatar } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AvatarService {
  private http = inject(HttpClient);
  private authService = inject(AuthService);

  private getHeaders(): HttpHeaders {
    const token = this.authService.getToken();
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
  }

  createAvatarFromFile(file: File): Observable<Avatar> {
    const formData = new FormData();
    formData.append('file', file);
    
    const token = this.authService.getToken();
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
      // Não definir Content-Type - deixar o browser definir com boundary
    });

    return this.http.post<Avatar>(`${environment.apiUrl}/avatars`, formData, {
      headers
    });
  }

  createAvatar(url: string, tipo: string = 'base64'): Observable<Avatar> {
    return this.http.post<Avatar>(`${environment.apiUrl}/avatars/base64`, {
      url,
      tipo
    }, {
      headers: this.getHeaders()
    });
  }

  getAvatar(id: string): Observable<Avatar> {
    return this.http.get<Avatar>(`${environment.apiUrl}/avatars/${id}`, {
      headers: this.getHeaders()
    });
  }

  updateAvatar(id: string, url: string, tipo?: string): Observable<Avatar> {
    return this.http.patch<Avatar>(`${environment.apiUrl}/avatars/${id}`, {
      url,
      tipo
    }, {
      headers: this.getHeaders()
    });
  }

  deleteAvatar(id: string): Observable<any> {
    return this.http.delete(`${environment.apiUrl}/avatars/${id}`, {
      headers: this.getHeaders()
    });
  }
}

