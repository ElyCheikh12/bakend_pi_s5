import axios, { AxiosInstance, AxiosError, AxiosRequestConfig } from 'axios';
import type {
//   User,
//   AuthTokens,
  Student,
  Company,
  Offer,
  Stage,
  CompanyForm,
  PaginatedResponse,
//   InternshipOffer,
//   Internship,
//   Application,
//   Notification,
//   DashboardStats,
//   LoginForm,
//   RegisterForm,
//   PaginatedResponse,
//   ApiError,
} from './types';

// Configuration de base
const API_URL = import.meta.env.VITE_HOST;


/**
 * Service API principal
 * Gère toutes les requêtes vers le backend Django
 */
class ApiService {
  private api: AxiosInstance;

  constructor() {
    // Initialiser l'instance Axios
    this.api = axios.create({
      baseURL: API_URL,
    //   timeout: API_TIMEOUT,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Configurer les intercepteurs
    // this.setupInterceptors();
  }

  /**
   * Configuration des intercepteurs Axios
   */



//   private setupInterceptors(): void {
//     // Intercepteur de requête - Ajouter le token JWT
//     this.api.interceptors.request.use(
//       (config) => {
//         const tokens = this.getTokens();
//         if (tokens?.access) {
//           config.headers.Authorization = `Bearer ${tokens.access}`;
//         }
//         return config;
//       },
//       (error) => {
//         return Promise.reject(error);
//       }
//     );

//     // Intercepteur de réponse - Gérer le refresh token
//     this.api.interceptors.response.use(
//       (response) => response,
//       async (error: AxiosError) => {
//         const originalRequest = error.config as AxiosRequestConfig & { _retry?: boolean };

//         // Si erreur 401 et pas déjà tenté de refresh
//         if (error.response?.status === 401 && !originalRequest._retry) {
//           originalRequest._retry = true;

//           try {
//             const tokens = this.getTokens();
//             // if (tokens?.refresh) {
//             //   // Tenter de rafraîchir le token
//             //   const { data } = await axios.post(`${API_URL}/auth/token/refresh/`, {
//             //     refresh: tokens.refresh,
//             //   });

//             //   // Sauvegarder le nouveau token
//             //   const newTokens = { ...tokens, access: data.access };
//             //   this.setTokens(newTokens);

//             //   // Réessayer la requête originale avec le nouveau token
//             //   if (originalRequest.headers) {
//             //     originalRequest.headers.Authorization = `Bearer ${data.access}`;
//             //   }
//             //   return this.api(originalRequest);
//             // }
//           } catch (refreshError) {
//             // Si le refresh échoue, déconnecter l'utilisateur
//             this.clearAuth();
//             window.location.href = '/login';
//             return Promise.reject(refreshError);
//           }
//         }

//         return Promise.reject(error);
//       }
//     );
//   }

  // ========================================
  // GESTION DES TOKENS
  // ========================================

  private getTokens(): string | null {
    const tokens = localStorage.getItem('tokens');
    return tokens ? JSON.parse(tokens) : null;
  }

//   private setTokens(tokens: AuthTokens): void {
//     localStorage.setItem('tokens', JSON.stringify(tokens));
//   }

  private clearAuth(): void {
    localStorage.removeItem('tokens');
    localStorage.removeItem('user');
  }

  // ========================================
  // AUTHENTIFICATION
  // ========================================

  /**
   * Connexion utilisateur
   */
//   async login(credentials: LoginForm) {
//     const { data } = await this.api.post<{ user: User; tokens: AuthTokens }>(
//       '/auth/login/',
//       credentials
//     );
//     this.setTokens(data.tokens);
//     localStorage.setItem('user', JSON.stringify(data.user));
//     return data;
//   }

  /**
   * Inscription utilisateur
   */
//   async register(userData: RegisterForm) {
//     const { data } = await this.api.post<{ user: User; tokens: AuthTokens }>(
//       '/auth/register/',
//       userData
//     );
//     this.setTokens(data.tokens);
//     localStorage.setItem('user', JSON.stringify(data.user));
//     return data;
//   }

  /**
   * Déconnexion utilisateur
   */
//   async logout() {
//     const tokens = this.getTokens();
//     if (tokens?.refresh) {
//       try {
//         await this.api.post('/auth/logout/', { refresh: tokens.refresh });
//       } catch (error) {
//         console.error('Erreur lors de la déconnexion:', error);
//       }
//     }
//     this.clearAuth();
//   }

  /**
   * Rafraîchir le token d'accès
   */
  async refreshToken(refresh: string) {
    const { data } = await this.api.post<{ access: string }>(
      '/auth/token/refresh/',
      { refresh }
    );
    return data;
  }

  // ========================================
  // ÉTUDIANTS
  // ========================================

  /**
   * Récupérer la liste des étudiants avec filtres
   */
async getStudents(params?: {
  page?: number;
  level?: string;
  stage?: string;
  search?: string;
  page_size?: number;
}): Promise<PaginatedResponse<Student>> {
  const queryParams: any = {
    page: params?.page || 1,
  };

  // Ajouter les paramètres seulement s'ils ont une valeur
  if (params?.level) queryParams.level = params.level;
  if (params?.stage) queryParams.stage = params.stage;
  if (params?.search) queryParams.search = params.search;
  if (params?.page_size) queryParams.page_size = params.page_size;

  const  data = await this.api.get<PaginatedResponse<Student>>('/etudiants/', {
    params: queryParams,
  });
  console.log(data)
  return data.data;
}

 

  /**
   * Créer un nouvel étudiant
   */
  async createStudent(studentData: any) {
    const { data } = await this.api.post<Student>('/students/', studentData);
    return data;
  }

  /**
   * Mettre à jour un étudiant
   */
  async updateStudent(id: string, studentData: Partial<Student>) {
    const { data } = await this.api.patch<Student>(`/students/${id}/`, studentData);
    return data;
  }

  /**
   * Supprimer un étudiant
   */
  async deleteStudent(id: string) {
    await this.api.delete(`/students/${id}/`);
  }

  /**
   * Upload du CV d'un étudiant
   */
  async uploadCV(id: string, file: File) {
    const formData = new FormData();
    formData.append('cv', file);

    const { data } = await this.api.post(`/students/${id}/upload_cv/`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return data;
  }

  /**
   * Récupérer l'historique des stages d'un étudiant
   */
//   async getStudentInternships(id: string) {
//     const { data } = await this.api.get<Internship[]>(
//       `/students/${id}/internship_history/`
//     );
//     return data;
//   }

  // ========================================
  // ENTREPRISES
  // ========================================

  /**
   * Récupérer la liste des entreprises avec filtres
   */
 async getCompanies(params?: {
    page?: number;
    search?: string;
    sector?: string;
    city?: string;
    is_verified?: boolean;
    limit?: number;
    sortBy?: string;
    sortOrder?: string;
  }) {
    const { data } = await this.api.get<PaginatedResponse<Company>>('/entreprises/', {
      params,
    });
    return data;
  }

  /**
   * Récupérer une entreprise par ID
   */
  async getCompany(id: string) {
    const { data } = await this.api.get<Company>(`/entreprises/${id}/`);
    return data;
  }

  /**
   * Créer une nouvelle entreprise
   */
  async createCompany(companyData: any) {
    try {
         const { data } = await this.api.post<CompanyForm>('/entreprises/', companyData);
    return data;

    }catch (err) {
        console.log(err);
    }
   
  }

  /**
   * Mettre à jour une entreprise
   */
  async updateCompany(id: string, companyData: Partial<Company>) {
    const { data } = await this.api.patch<Company>(`/companies/${id}/`, companyData);
    return data;
  }

  /**
   * Supprimer une entreprise
   */
  async deleteCompany(id: string) {
    await this.api.delete(`/companies/${id}/`);
  }

  /**
   * Récupérer les étudiants en stage dans une entreprise
   */
  async getCompanyStudents(id: string) {
    const { data } = await this.api.get<Student[]>(`/companies/${id}/students/`);
    return data;
  }

  // ========================================
  // OFFRES DE STAGE
  // ========================================

  /**
   * Récupérer la liste des offres avec filtres
   */
async getOffers(params?: {
  page?: number;
  page_size?: number;
  search?: string;
  entreprise?: number;
  niveau?: string;
  status?: string;
  ordering?: string;
}): Promise<PaginatedResponse<Offer>>{
  const response = await this.api.get<PaginatedResponse<Offer>>('/offres/', { params });
  console.log(response);
  
     return response.data;
}

async updateOfferStatus(id: number, status: 'public' | 'prive'): Promise<{message: string; offre: Offer}> {
  try {
    const response = await this.api.put<{message: string; offre: Offer}>(
      `/offres/${id}/status/`, {
       status 
  });
    return response.data;
  } catch (error: any) {
    console.error('Erreur lors de la mise à jour du statut:', error);
    
    if (error.response) {
      const errorMessage = error.response.data?.error || error.response.data?.detail || 'Erreur inconnue';
      throw new Error(`Erreur ${error.response.status}: ${errorMessage}`);
    } else if (error.request) {
      throw new Error('Pas de réponse du serveur. Vérifiez votre connexion.');
    } else {
      throw new Error('Erreur de configuration de la requête.');
    }
  }
}

async deleteOffer(id: number): Promise<void> {
  try {
    await this.api.delete(`/offres/${id}/`);
  } catch (error: any) {
    console.error('Erreur lors de la suppression:', error);
    
    if (error.response) {
      const errorMessage = error.response.data?.error || error.response.data?.detail || 'Erreur inconnue';
      throw new Error(`Erreur ${error.response.status}: ${errorMessage}`);
    } else if (error.request) {
      throw new Error('Pas de réponse du serveur. Vérifiez votre connexion.');
    } else {
      throw new Error('Erreur de configuration de la requête.');
    }
  }
}


async getEntreprises(): Promise<Array<{ id: number; raisonSociale: string }>> {
  const response = await this.api.get('/entreprises_reaison_id/');
  return response.data;
}



  /**
   * Récupérer une offre par ID
   */
  // async getOffer(id: string) {
  //   const { data } = await this.api.get<Offer>(`/offers/${id}/`);
  //   return data;
  // }

  /**
   * Créer une nouvelle offre
   */
  async createOffer(offerData: any) {
    const { data } = await this.api.post<Offer>('/offers/', offerData);
    return data;
  }

  /**
   * Mettre à jour une offre
   */
//   async updateOffer(id: string, offerData: Partial<InternshipOffer>) {
//     const { data } = await this.api.patch<InternshipOffer>(
//       `/offers/${id}/`,
//       offerData
//     );
//     return data;
//   }

  /**
   * Supprimer une offre
   */

  /**
   * Récupérer les candidatures pour une offre
   */
//   async getOfferApplications(id: string) {
//     const { data } = await this.api.get<Application[]>(
//       `/offers/${id}/applications/`
//     );
//     return data;
//   }

  // ========================================
  // STAGES
  // ========================================

  /**
   * Récupérer la liste des stages avec filtres
   */
async getInternships(params?: {
  page?: number;
  search?: string;
  status?: string;
  student?: string;
  page_size?: number;
  matricule?:string;
}): Promise<PaginatedResponse<Stage>> {
  const queryParams: any = {
    page: params?.page || 1,
  };

  if (params?.search) queryParams.search = params.search;
  if (params?.status) queryParams.status = params.status;
  if (params?.student) queryParams.student = params.student;
  if (params?.page_size) queryParams.page_size = params.page_size;
  if (params?.matricule) queryParams.matricule = params.matricule;
  

  const { data } = await this.api.get<PaginatedResponse<Stage>>('/stages/', {
    params: queryParams,
  });
  
  return data;
}

  /**
   * Récupérer un stage par ID
   */
  async getInternship(id: string) {
    const { data } = await this.api.get<Stage>(`/stages/${id}/`);
    return data;
  }

  /**
   * Créer un nouveau stage
   */
//   async createInternship(internshipData: any) {
//     const { data } = await this.api.post<>('/internships/', internshipData);
//     return data;
//   }

  /**
   * Mettre à jour un stage
   */
//   async updateInternship(id: string, internshipData: Partial<Internship>) {
//     const { data } = await this.api.patch<Internship>(
//       `/internships/${id}/`,
//       internshipData
//     );
//     return data;
//   }

  /**
   * Supprimer un stage
   */
  async deleteInternship(id: string) {
    await this.api.delete(`/internships/${id}/`);
  }

  /**
   * Soumettre une convention de stage
   */
  async submitConvention(id: string, file: File) {
    const formData = new FormData();
    formData.append('file', file);

    const { data } = await this.api.post(
      `/internships/${id}/submit_convention/`,
      formData,
      {
        headers: { 'Content-Type': 'multipart/form-data' },
      }
    );
    return data;
  }

  /**
   * Soumettre une attestation de stage
   */
  async submitAttestation(id: string, file: File) {
    const formData = new FormData();
    formData.append('file', file);

    const { data } = await this.api.post(
      `/internships/${id}/submit_attestation/`,
      formData,
      {
        headers: { 'Content-Type': 'multipart/form-data' },
      }
    );
    return data;
  }

  /**
   * Évaluer un stage (entreprise)
   */
  async evaluateInternship(id: string, grade: number, feedback: string) {
    const { data } = await this.api.post(`/internships/${id}/evaluate/`, {
      grade,
      feedback,
    });
    return data;
  }

  /**
   * Définir la note du jury (admin)
   */
  async setJuryGrade(id: string, grade: number, feedback: string) {
    const { data } = await this.api.post(`/internships/${id}/set_jury_grade/`, {
      grade,
      feedback,
    });
    return data;
  }

  // ========================================
  // CANDIDATURES
  // ========================================

  /**
   * Récupérer la liste des candidatures
   */
//   async getApplications(params?: {
//     page?: number;
//     status?: string;
//     student?: string;
//     offer?: string;
//   }) {
//     const { data } = await this.api.get<PaginatedResponse<Application>>(
//       '/applications/',
//       { params }
//     );
//     return data;
//   }

  /**
   * Récupérer une candidature par ID
   */
//   async getApplication(id: string) {
//     const { data } = await this.api.get<Application>(`/applications/${id}/`);
//     return data;
//   }

  /**
   * Créer une nouvelle candidature
   */
//   async createApplication(applicationData: { offer_id: string; cover_letter: string }) {
//     const { data } = await this.api.post<Application>(
//       '/applications/',
//       applicationData
//     );
//     return data;
//   }

  /**
   * Accepter une candidature
   */
//   async acceptApplication(id: string) {
//     const { data } = await this.api.post(`/applications/${id}/accept/`);
//     return data;
//   }

  /**
   * Refuser une candidature
   */
//   async rejectApplication(id: string) {
//     const { data } = await this.api.post(`/applications/${id}/reject/`);
//     return data;
//   }

  // ========================================
  // NOTIFICATIONS
  // ========================================

  /**
   * Récupérer les notifications de l'utilisateur
   */
//   async getNotifications(params?: { page?: number; is_read?: boolean }) {
//     const { data } = await this.api.get<PaginatedResponse<Notification>>(
//       '/notifications/',
//       { params }
//     );
//     return data;
//   }

  /**
   * Marquer une notification comme lue
   */
  async markAsRead(id: string) {
    const { data } = await this.api.post(`/notifications/${id}/mark_as_read/`);
    return data;
  }

  /**
   * Marquer toutes les notifications comme lues
   */
  async markAllAsRead() {
    const { data } = await this.api.post('/notifications/mark_all_as_read/');
    return data;
  }

  // ========================================
  // DASHBOARD & STATISTIQUES
  // ========================================

  /**
   * Récupérer les statistiques du tableau de bord
   */
//   async getDashboardStats() {
//     const { data } = await this.api.get<DashboardStats>('/dashboard/stats/');
//     return data;
//   }

  // ========================================
  // UTILITAIRES
  // ========================================

  /**
   * Télécharger un fichier
   */
  async downloadFile(url: string, filename?: string) {
    try {
      const response = await this.api.get(url, {
        responseType: 'blob',
      });

      // Créer un lien de téléchargement
      const blob = new Blob([response.data]);
      const downloadUrl = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = downloadUrl;
      link.download = filename || 'download';
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(downloadUrl);
    } catch (error) {
      console.error('Erreur lors du téléchargement:', error);
      throw error;
    }
  }

  /**
   * Upload générique de fichier
   */
  async uploadFile(endpoint: string, file: File, fieldName: string = 'file') {
    const formData = new FormData();
    formData.append(fieldName, file);

    const { data } = await this.api.post(endpoint, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return data;
  }

  /**
   * Recherche globale
   */
  async search(query: string, type?: string) {
    const { data } = await this.api.get('/search/', {
      params: { q: query, type },
    });
    return data;
  }

  // ========================================
  // GESTION DES ERREURS
  // ========================================

  /**
   * Extraire le message d'erreur de la réponse API
   */


//   static getErrorMessage(error: any): string {
//     if (axios.isAxiosError(error)) {
//       const axiosError = error as AxiosError<ApiError>;
      
//       // Message d'erreur du serveur
//       if (axiosError.response?.data) {
//         const data = axiosError.response.data;
        
//         // Si c'est un objet d'erreurs de validation
//         if (typeof data === 'object' && !data.detail) {
//           const errors = Object.entries(data)
//             .map(([key, value]) => `${key}: ${value}`)
//             .join(', ');
//           return errors;
//         }
        
//         // Si c'est un message simple
//         if (data.detail) {
//           return data.detail;
//         }
//       }
      
//       // Message d'erreur HTTP standard
//       if (axiosError.response?.status) {
//         const status = axiosError.response.status;
//         if (status === 401) return 'Non autorisé. Veuillez vous connecter.';
//         if (status === 403) return 'Accès refusé.';
//         if (status === 404) return 'Ressource non trouvée.';
//         if (status === 500) return 'Erreur serveur. Veuillez réessayer.';
//       }
      
//       // Erreur réseau
//       if (axiosError.message === 'Network Error') {
//         return 'Erreur réseau. Vérifiez votre connexion.';
//       }
      
//       return axiosError.message;
//     }
    
//     return 'Une erreur inconnue est survenue.';
//   }

  /**
   * Vérifier si l'utilisateur est authentifié
   */
//   isAuthenticated(): boolean {
//     return !!this.getTokens()?.access;
//   }

  /**
   * Récupérer l'utilisateur actuel depuis le localStorage
   */
//   getCurrentUser(): User | null {
//     const user = localStorage.getItem('user');
//     return user ? JSON.parse(user) : null;
//   }
}

// Exporter une instance unique (Singleton)
export const apiService = new ApiService();
export default apiService;