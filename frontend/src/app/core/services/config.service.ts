import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';

export interface AppConfig {
  backendUrl: string;
}

@Injectable({
  providedIn: 'root'
})
export class ConfigService {

  private readonly http = inject(HttpClient);

  readonly config = signal<AppConfig | null>(null);

  async loadConfig(): Promise<void> {
    try {
      const config = await firstValueFrom(
        this.http.get<AppConfig>('/config.json')
      );
      this.config.set(config);
    } catch (error) {
      console.error('Failed to load configuration:', error);
      // Set default config if loading fails
      this.config.set({
        backendUrl: 'https://ct.hype-42.infra.targuan.fr/api'
      });
    }
  }

  getBackendUrl(): string {
    return this.config()?.backendUrl ?? 'https://ct.hype-42.infra.targuan.fr/api';
  }
}
