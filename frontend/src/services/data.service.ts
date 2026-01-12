
import { Injectable, signal } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs';
import { MOCK_USERS, MOCK_PROJECTS, MOCK_CHANGE_REQUESTS } from '../mocks/mock-data';
import { User } from '../models/user.model';
import { Project } from '../models/project.model';
import { ChangeRequest } from '../models/change-request.model';
import { LoggerService } from './logger.service';

@Injectable({
  providedIn: 'root',
})
export class DataService {
  private readonly SIMULATED_DELAY = 500;
  
  users = signal<User[]>([]);
  projects = signal<Project[]>([]);
  changeRequests = signal<ChangeRequest[]>([]);

  constructor(private logger: LoggerService) {
    this.initDb();
  }

  private initDb() {
    if (!localStorage.getItem('srempresas_users')) {
      localStorage.setItem('srempresas_users', JSON.stringify(MOCK_USERS));
    }
    if (!localStorage.getItem('srempresas_projects')) {
      localStorage.setItem('srempresas_projects', JSON.stringify(MOCK_PROJECTS));
    }
    if (!localStorage.getItem('srempresas_requests')) {
      localStorage.setItem('srempresas_requests', JSON.stringify(MOCK_CHANGE_REQUESTS));
    }
    this.users.set(JSON.parse(localStorage.getItem('srempresas_users')!));
    this.projects.set(JSON.parse(localStorage.getItem('srempresas_projects')!));
    this.changeRequests.set(JSON.parse(localStorage.getItem('srempresas_requests')!));
  }

  private saveData<T>(key: string, data: T[]) {
    localStorage.setItem(key, JSON.stringify(data));
    // This is a naive way to update signals, but works for this mock service.
    // In a real app, this would be handled by state management.
    if(key.includes('users')) this.users.set(data as any);
    if(key.includes('projects')) this.projects.set(data as any);
    if(key.includes('requests')) this.changeRequests.set(data as any);
  }

  private withDelay<T>(data: T): Observable<T> {
    return of(data).pipe(delay(this.SIMULATED_DELAY));
  }
  
  // Generic CRUD
  getAll<T>(key: 'users' | 'projects' | 'requests'): Observable<T[]> {
    const data = JSON.parse(localStorage.getItem(`srempresas_${key}`)!) || [];
    this.logger.info(`GET all from ${key}`, data);
    return this.withDelay(data);
  }

  getById<T extends {id: string}>(key: 'users' | 'projects' | 'requests', id: string): Observable<T | undefined> {
    const data: T[] = JSON.parse(localStorage.getItem(`srempresas_${key}`)!) || [];
    const item = data.find(i => i.id === id);
    this.logger.info(`GET by id from ${key}`, item);
    return this.withDelay(item);
  }

  create<T extends {id: string}>(key: 'users' | 'projects' | 'requests', item: Omit<T, 'id'>): Observable<T> {
    const data: T[] = JSON.parse(localStorage.getItem(`srempresas_${key}`)!) || [];
    const newItem = { ...item, id: `${key.slice(0, -1)}-${Date.now()}` } as T;
    data.push(newItem);
    this.saveData(`srempresas_${key}`, data);
    this.logger.info(`CREATE in ${key}`, newItem);
    return this.withDelay(newItem);
  }

  update<T extends {id: string}>(key: 'users' | 'projects' | 'requests', item: T): Observable<T> {
    let data: T[] = JSON.parse(localStorage.getItem(`srempresas_${key}`)!) || [];
    const index = data.findIndex(i => i.id === item.id);
    if (index > -1) {
      data[index] = item;
      this.saveData(`srempresas_${key}`, data);
      this.logger.info(`UPDATE in ${key}`, item);
      return this.withDelay(item);
    }
    throw new Error('Item not found for update');
  }

  delete<T extends {id: string}>(key: 'users' | 'projects' | 'requests', id: string): Observable<boolean> {
    let data: T[] = JSON.parse(localStorage.getItem(`srempresas_${key}`)!) || [];
    const initialLength = data.length;
    data = data.filter(i => i.id !== id);
    if(data.length < initialLength) {
      this.saveData(`srempresas_${key}`, data);
      this.logger.info(`DELETE from ${key}`, {id});
      return this.withDelay(true);
    }
    return this.withDelay(false);
  }
}
