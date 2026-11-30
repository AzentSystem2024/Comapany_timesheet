import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';

export interface IAppConfig {
  API_BASE_URL: string;
}

@Injectable({ providedIn: 'root' })
export class ConfigService {
  private config: IAppConfig | null = null;

  load(): Promise<void> {
    const injectedConfig = (window as any).__env;
    if (injectedConfig) {
      return this.setConfig(injectedConfig);
    }

    const configFile = environment.production
      ? '/assets/config.prod.json'
      : '/assets/config.dev.json';

    return fetch(configFile)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Runtime config request failed (${response.status}).`);
        }
        return response.json();
      })
      .then((config: IAppConfig) => this.setConfig(config))
      .catch((error) => {
        console.error('Runtime configuration could not be loaded.', error);
        throw error;
      });
  }

  get apiBaseUrl(): string {
    if (!this.config) {
      throw new Error('Runtime configuration has not been loaded.');
    }
    return this.config.API_BASE_URL;
  }

  private setConfig(config: IAppConfig): Promise<void> {
    if (!config || typeof config.API_BASE_URL !== 'string' || !config.API_BASE_URL.trim()) {
      return Promise.reject(new Error('Runtime config must define API_BASE_URL.'));
    }

    try {
      new URL(config.API_BASE_URL, window.location.origin);
    } catch {
      return Promise.reject(new Error('Runtime config API_BASE_URL must be a valid URL.'));
    }

    this.config = config;
    (window as any).__env = config;
    return Promise.resolve();
  }
}
