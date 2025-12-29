import axios, { AxiosInstance, AxiosError, AxiosRequestConfig } from 'axios';
import type {
//   User,
//   AuthTokens,
  Etudiant,
  Entreprise,
  OffreStage,
  Stage,
  EntrepriseForm,
  EtudiantOffer,
  PaginatedResponse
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
    const token = this.getTokens(); // Récupère ton token (string)

this.api = axios.create({
  baseURL: API_URL,
  // timeout: API_TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`, // <-- syntaxe correcte
  },
});


    // Configurer les intercepteurs
    // this.setupInterceptors();
  }

  /**
   * Configuration des intercepteurs Axios
   */




  private getTokens(): string | null {
    const tokens = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzY3MzkxMTc0LCJpYXQiOjE3NjY3ODYzNzQsImp0aSI6ImQ4ZTRiMzFiZWJiYzQwYjliOWNhN2I4OTJhNDljMTMyIiwidXNlcl9pZCI6MTMsInVzZXJfdHlwZSI6ImVudHJlcHJpc2UifQ.z8RkHpORp8oozjDFobU04d9YcsActjnQ_Dq3mnmJZw8";
    return tokens ? tokens : null;
  }

//   private setTokens(tokens: AuthTokens): void {
//     localStorage.setItem('tokens', JSON.stringify(tokens));
//   }

  private clearAuth(): void {
    localStorage.removeItem('tokens');
    localStorage.removeItem('user');
  }

  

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
  async getStudents(id:string) {
    const { data } = await this.api.get<EtudiantOffer[]>(`/entreprise/etudiantIntersedOffre/${id}/`
);
    return data;
  }

  /**
   * Récupérer un étudiant par ID
   */
  async getStudent(id: string) {
    const { data } = await this.api.get<Etudiant>(`/students/${id}/`);
    return data;
  }

  
  async accepteStudents(id: string ) {
    const { data } = await this.api.post<Etudiant>(`/entreprise/acceptedStudentsOffre/${id}/`);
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
  search?: string;
  level?: string;
  status?: string;
}) {
  const token = localStorage.getItem('access_token');

  const { data } = await this.api.get<OffreStage[]>(
    '/entreprise/offers/',
    {
      params
    }
  );

  return data;
}




  /**
   * Récupérer une offre par ID
   */
  async getOffer(id: string) {
    const { data } = await this.api.get<OffreStage>(`/entreprise/offers/${id}/`);
    return data;
  }

  /**
   * Créer une nouvelle offre
   */
  async createOffer(offerData: any) {
     
   
    const { data } = await this.api.post<OffreStage>('/entreprise/offers/', offerData  );
    console.log(data);
    return data;
    
    
  }

  async updateOffer(offerData: any) {
    const { data } = await this.api.put<OffreStage>('/entreprise/offers/', offerData);
    return data;
  }


  async deleteOffer(id: string) {
    await this.api.delete(`/offers/${id}/`);
  }


  async getInternships() {
    const { data } = await this.api.get<PaginatedResponse<Stage>>(
      'entreprise/stages/',
    );
    console.log(data);
    return data;
  }


  async handleAddNote(id:string , note:number){
        const { data } = await this.api.put<EntrepriseForm>(
      `entreprise/addnoteEntreprise/${id}/`,{note}
    );
  }

  
  async updateProfile(entreprise: EntrepriseForm){
    const { data } = await this.api.put<EntrepriseForm>(
      'entreprise/entreprise/',entreprise
    );
    return data;
  }

  async getEntreprise() {
    
       const { data } = await this.api.get<EntrepriseForm>(
      'entreprise/entreprise/',
    );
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

}
export const apiService = new ApiService();
export default apiService;

function PaginatedResponseStage<T>(arg0: string) {
  throw new Error('Function not implemented.');
}
