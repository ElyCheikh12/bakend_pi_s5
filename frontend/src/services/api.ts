/**
 * Service API centralisé avec gestion automatique des tokens
 * et refresh token
 */
import axios, { AxiosInstance, AxiosError, InternalAxiosRequestConfig } from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api';

interface TokenResponse {
  access: string;
  refresh: string;
  user_type?: string;
}

class ApiService {
  private api: AxiosInstance;
  private refreshTokenPromise: Promise<string> | null = null;

  constructor() {
    this.api = axios.create({
      baseURL: API_URL,
      headers: {
        'Content-Type': 'application/json',
      },
      timeout: 30000,
    });

    this.setupInterceptors();
  }

  private setupInterceptors(): void {
    // Intercepteur de requête - Ajouter le token JWT
    this.api.interceptors.request.use(
      (config: InternalAxiosRequestConfig) => {
        const token = this.getAccessToken();
        if (token && config.headers) {
          config.headers['Authorization'] = `Bearer ${token}`;
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // Intercepteur de réponse - Gérer le refresh token
    this.api.interceptors.response.use(
      (response) => response,
      async (error: AxiosError) => {
        const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean };

        // Si erreur 401 et pas déjà tenté de refresh
        if (error.response?.status === 401 && !originalRequest._retry) {
          originalRequest._retry = true;

          try {
            const newAccessToken = await this.refreshAccessToken();
            
            // Réessayer la requête originale avec le nouveau token
            if (originalRequest.headers) {
              originalRequest.headers['Authorization'] = `Bearer ${newAccessToken}`;
            }
            return this.api(originalRequest);
          } catch (refreshError) {
            // Si le refresh échoue, déconnecter l'utilisateur
            this.clearAuth();
            window.location.href = '/login';
            return Promise.reject(refreshError);
          }
        }

        return Promise.reject(error);
      }
    );
  }

  // ========================================
  // GESTION DES TOKENS
  // ========================================

  getAccessToken(): string | null {
    return localStorage.getItem('access_token');
  }

  private getRefreshToken(): string | null {
    return localStorage.getItem('refresh_token');
  }

  private setTokens(tokens: TokenResponse): void {
    localStorage.setItem('access_token', tokens.access);
    localStorage.setItem('refresh_token', tokens.refresh);
    if (tokens.user_type) {
      localStorage.setItem('user_type', tokens.user_type);
    }
  }

  private clearAuth(): void {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    localStorage.removeItem('user_type');
    localStorage.removeItem('rememberedEmail');
  }

  private async refreshAccessToken(): Promise<string> {
    // Éviter les appels multiples simultanés
    if (this.refreshTokenPromise) {
      return this.refreshTokenPromise;
    }

    const refreshToken = this.getRefreshToken();
    if (!refreshToken) {
      throw new Error('No refresh token available');
    }

    this.refreshTokenPromise = (async () => {
      try {
        const response = await axios.post<TokenResponse>(`${API_URL}/api/token/refresh/`, {
          refresh: refreshToken,
        });

        const newTokens = response.data;
        this.setTokens(newTokens);
        return newTokens.access;
      } catch (error) {
        this.clearAuth();
        throw error;
      } finally {
        this.refreshTokenPromise = null;
      }
    })();

    return this.refreshTokenPromise;
  }

  // ========================================
  // MÉTHODES PUBLIQUES
  // ========================================

  async login(credentials: { username: string; password: string }): Promise<TokenResponse> {
    const response = await this.api.post<TokenResponse>('/api/token/', credentials);
    this.setTokens(response.data);
    return response.data;
  }

  logout(): void {
    this.clearAuth();
  }

  isAuthenticated(): boolean {
    return !!this.getAccessToken();
  }

  getUserType(): string | null {
    return localStorage.getItem('user_type');
  }

  // Méthode générique pour les requêtes
  get<T = any>(url: string, config?: any): Promise<T> {
    return this.api.get<T>(url, config).then((response) => response.data);
  }

  post<T = any>(url: string, data?: any, config?: any): Promise<T> {
    return this.api.post<T>(url, data, config).then((response) => response.data);
  }

  put<T = any>(url: string, data?: any, config?: any): Promise<T> {
    return this.api.put<T>(url, data, config).then((response) => response.data);
  }

  patch<T = any>(url: string, data?: any, config?: any): Promise<T> {
    return this.api.patch<T>(url, data, config).then((response) => response.data);
  }

  delete<T = any>(url: string, config?: any): Promise<T> {
    return this.api.delete<T>(url, config).then((response) => response.data);
  }

  // Pour les uploads de fichiers
  uploadFile<T = any>(url: string, formData: FormData, onUploadProgress?: (progress: number) => void): Promise<T> {
    return this.api.post<T>(url, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      onUploadProgress: (progressEvent) => {
        if (onUploadProgress && progressEvent.total) {
          const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
          onUploadProgress(percentCompleted);
        }
      },
    }).then((response) => response.data);
  }
}

// Export singleton instance
export const apiService = new ApiService();
export default apiService;
