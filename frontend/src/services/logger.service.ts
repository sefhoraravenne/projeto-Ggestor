
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class LoggerService {
  log(message: string, data?: unknown) {
    console.log(`[LOG] ${message}`, data || '');
  }

  info(message: string, data?: unknown) {
    console.info(`[INFO] ${message}`, data || '');
  }

  error(message: string, error?: unknown) {
    console.error(`[ERROR] ${message}`, error || '');
  }
}
