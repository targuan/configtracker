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
    const config = await firstValueFrom(
      this.http.get<AppConfig>('/config.json')
    );
    this.config.set(config);
  }

  getBackendUrl(): string {
    const config = this.config();
    if (!config) {
      throw new Error('Configuration has not been loaded');
    }
    return config.backendUrl;
  }
}
