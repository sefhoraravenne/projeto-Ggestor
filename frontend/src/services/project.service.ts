import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Project } from '../models/project.model';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from '../environments/environment';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class ProjectService {
  private http = inject(HttpClient);
  private authService = inject(AuthService);

  private getHeaders(): HttpHeaders {
    const token = this.authService.getToken();
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
  }

  getProjects(): Observable<Project[]> {
    console.log('📥 Buscando projetos do backend...');
    return this.http.get<any[]>(`${environment.apiUrl}/projects`, {
      headers: this.getHeaders()
    }).pipe(
      map((projects: any[]) => {
        console.log(`✅ Recebidos ${projects.length} projetos do backend (antes do mapeamento):`, projects);
        const mapped = projects.map(p => this.mapProjectFromBackend(p));
        console.log(`✅ ${mapped.length} projetos mapeados:`, mapped);
        return mapped;
      })
    );
  }

  getProject(id: string): Observable<Project> {
    return this.http.get<any>(`${environment.apiUrl}/projects/${id}`, {
      headers: this.getHeaders()
    }).pipe(
      map((p: any) => this.mapProjectFromBackend(p))
    );
  }

  createProject(project: Omit<Project, 'id' | 'dataCriacao'>): Observable<Project> {
    console.log('📤 Criando projeto:', project);
    
    // Ajustar formato para o backend (backend espera gerenteDeliveryId como string única)
    // Pode vir como gerenteDeliveryId (string) ou gerenteDeliveryIds (array)
    const gerenteId = (project as any).gerenteDeliveryId || project.gerenteDeliveryIds?.[0];
    
    const payload: any = {
      titulo: project.titulo,
      detalhes: project.detalhes,
      gerenteDeliveryId: gerenteId,
      scrumMasterId: project.scrumMasterId || undefined,
      motivoTroca: project.motivoTroca || undefined,
    };
    
    console.log('📤 Payload enviado:', payload);
    
    if (!payload.gerenteDeliveryId) {
      console.error('❌ gerenteDeliveryId não fornecido!');
    }
    
    return this.http.post<any>(`${environment.apiUrl}/projects`, payload, {
      headers: this.getHeaders()
    }).pipe(
      map((p: any) => {
        console.log('✅ Projeto criado:', p);
        console.log('🖼️ Gerente associado:', p.gerenteDelivery);
        return this.mapProjectFromBackend(p);
      })
    );
  }

  updateProject(id: string, project: Partial<Project>): Observable<Project> {
    console.log('📤 Atualizando projeto:', id, project);
    
    // Ajustar formato para o backend
    // Pode vir como gerenteDeliveryId (string) ou gerenteDeliveryIds (array)
    const gerenteId = (project as any).gerenteDeliveryId || project.gerenteDeliveryIds?.[0];
    
    const payload: any = {
      titulo: project.titulo,
      detalhes: project.detalhes,
      gerenteDeliveryId: gerenteId,
      scrumMasterId: project.scrumMasterId,
      motivoTroca: project.motivoTroca,
    };
    
    console.log('📤 Payload de atualização:', payload);
    
    return this.http.patch<any>(`${environment.apiUrl}/projects/${id}`, payload, {
      headers: this.getHeaders()
    }).pipe(
      map((p: any) => {
        console.log('✅ Projeto atualizado:', p);
        return this.mapProjectFromBackend(p);
      })
    );
  }

  private mapProjectFromBackend(backendProject: any): Project {
    // Extrair gerenteDeliveryId - pode vir como string ou como objeto de relação
    let gerenteDeliveryId: string | undefined;
    
    // Primeiro, verificar se vem diretamente como string
    if (backendProject.gerenteDeliveryId && typeof backendProject.gerenteDeliveryId === 'string') {
      gerenteDeliveryId = backendProject.gerenteDeliveryId;
    } 
    // Se não, verificar se vem como objeto de relação
    else if (backendProject.gerenteDelivery?.id) {
      gerenteDeliveryId = backendProject.gerenteDelivery.id;
    }
    // Se ainda não encontrou, verificar se o objeto gerenteDelivery existe mas sem id
    else if (backendProject.gerenteDelivery && typeof backendProject.gerenteDelivery === 'object') {
      // Tentar pegar o id de qualquer forma
      gerenteDeliveryId = backendProject.gerenteDelivery.id || backendProject.gerenteDeliveryId;
    }
    
    // Extrair scrumMaster - pode vir como objeto de relação
    const scrumMaster = backendProject.scrumMaster ? {
      id: backendProject.scrumMaster.id,
      nome: backendProject.scrumMaster.nome,
      email: backendProject.scrumMaster.email,
      cargo: backendProject.scrumMaster.cargo,
    } : undefined;
    
    console.log('🔄 Mapeando projeto do backend:', {
      id: backendProject.id,
      titulo: backendProject.titulo,
      scrumMasterId: backendProject.scrumMasterId,
      scrumMaster_objeto: backendProject.scrumMaster,
      scrumMaster_mapeado: scrumMaster
    });
    
    const result = {
      id: backendProject.id,
      titulo: backendProject.titulo,
      detalhes: backendProject.detalhes,
      gerenteDeliveryIds: gerenteDeliveryId ? [gerenteDeliveryId] : [],
      scrumMasterId: backendProject.scrumMasterId,
      scrumMaster: scrumMaster, // Incluir objeto do scrum master
      motivoTroca: backendProject.motivoTroca,
      dataCriacao: backendProject.dataCriacao,
    };
    
    console.log('✅ Projeto mapeado:', result);
    return result;
  }

  deleteProject(id: string): Observable<any> {
    return this.http.delete(`${environment.apiUrl}/projects/${id}`, {
      headers: this.getHeaders()
    });
  }
}
