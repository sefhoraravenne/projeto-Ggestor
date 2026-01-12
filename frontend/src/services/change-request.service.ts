import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { ChangeRequest, RequestStatus } from '../models/change-request.model';
import { Observable } from 'rxjs';
import { environment } from '../environments/environment';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class ChangeRequestService {
  private http = inject(HttpClient);
  private authService = inject(AuthService);

  private getHeaders(): HttpHeaders {
    const token = this.authService.getToken();
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
  }

  getChangeRequests(): Observable<ChangeRequest[]> {
    return this.http.get<ChangeRequest[]>(`${environment.apiUrl}/change/gerente`, {
      headers: this.getHeaders()
    });
  }

  getChangeRequestsByStatus(status: RequestStatus): Observable<ChangeRequest[]> {
    return this.http.get<ChangeRequest[]>(`${environment.apiUrl}/change/status/${status}`, {
      headers: this.getHeaders()
    });
  }

  getAllChangeRequests(): Observable<ChangeRequest[]> {
    return this.http.get<ChangeRequest[]>(`${environment.apiUrl}/change/all`, {
      headers: this.getHeaders()
    });
  }

  getChangeRequest(id: string): Observable<ChangeRequest> {
    // Como não há endpoint específico, vamos buscar de todas e filtrar
    return this.http.get<ChangeRequest>(`${environment.apiUrl}/change/gerente`, {
      headers: this.getHeaders()
    });
  }

  createChangeRequest(request: Omit<ChangeRequest, 'id' | 'criadoEm' | 'status'>): Observable<ChangeRequest> {
    const payload = {
      projetoId: request.projetoId,
      novoScrumMasterId: request.novoScrumMasterId,
      dataSolicitada: request.dataSolicitada,
      motivo: request.motivo,
    };
    
    return this.http.post<ChangeRequest>(`${environment.apiUrl}/change`, payload, {
      headers: this.getHeaders()
    });
  }

  approveChangeRequest(id: string): Observable<ChangeRequest> {
    return this.http.patch<ChangeRequest>(`${environment.apiUrl}/change/${id}/approve`, {}, {
      headers: this.getHeaders()
    });
  }

  rejectChangeRequest(id: string, motivoReprovacao: string): Observable<ChangeRequest> {
    return this.http.patch<ChangeRequest>(`${environment.apiUrl}/change/${id}/reject`, {
      motivoReprovacao
    }, {
      headers: this.getHeaders()
    });
  }
}
