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
  SendReminderData,
  Teacher,
  StudentWithStage,
  CompanyDetailsType,
  TeacherDetails,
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








  //       `/internships/${id}/`,
  //       internshipData
  //     );
  //     return data;
  //   }
  /**
   * Supprimer un stage
   */

  private api: AxiosInstance;

  constructor() {
    this.api = axios.create({
      baseURL: API_URL,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Intercepteur pour injecter le token à chaque requête
    this.api.interceptors.request.use((config) => {
      const token = localStorage.getItem("access_token");
      if (token && config.headers) {
        config.headers['Authorization'] = `Bearer ${token}`;
      }
      return config;
    });
  }





  async assignTeacherToStudent(arg1: StudentWithStage[], id: number) {
    const payload = {
      students: arg1,
      teacher: id,
    };

    console.log("SEND JSON:", payload);

    const response = await this.api.post(
      `/assignerTeacherToStudents/`,
      payload,
      {
        headers: {
          'Content-Type': 'application/json', // ✅ essentiel
        },
      }
    );

    return response.data;
  }





  // Dans apiserver.ts

  async assignStudentsToOffer(offerId: any, studentIds: string[]) {
    const response = await this.api.post(`/offers/${offerId}/assign_students/`, {
      student_ids: studentIds
    });
    return response.data;
  }


  assignStudentsToStage(offerId: string, studentIds: string[]) {
    return this.api.post(`/stage/${offerId}/assign_students/`, {
      student_ids: studentIds
    });
  }


  async sendCVToCompany(data: { to: string[]; cc: string[]; cci: string[]; subject: string; body: string; students: string[] | number[]; }) {
    console.log("data ra39he ", data);
    const resp = await this.api.post('/sendEmailToEntreprise/', data)
    return resp;

  }

  async assignStudentsWithCompanyNameToStage(assignmentData: { studentIds: string[]; companyName: string; }) {
    if (!assignmentData.studentIds || assignmentData.studentIds.length === 0) {
      throw new Error("Vous devez sélectionner au moins un étudiant.");
    }

    const response = await this.api.post(
      `/assign_students_to_stage_with_company/`,
      assignmentData,
      {
        headers: {
          'Content-Type': 'application/json', // <- crucial pour DRF
        },
      }
    );

    return response.data;
  }

  async cancelStudentStage(studentId: number) {
    const res = await this.api.delete(`/stages/${studentId}/`)
    return res.data
  }

  // ========================================
  // GESTION DES TOKENS
  // ========================================

  private getTokens(): string | null {
    const tokens = localStorage.getItem('access_token');
    return tokens ? tokens : null;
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
    speciality?: string;
    semester?: string;


    specialite: string;
  }): Promise<PaginatedResponse<Student>> {
    const queryParams: any = {
      page: params?.page || 1,
    };

    // Ajouter les paramètres seulement s'ils ont une valeur
    if (params?.level) queryParams.level = params.level;
    if (params?.stage) queryParams.stage = params.stage;
    if (params?.search) queryParams.search = params.search;
    if (params?.speciality) queryParams.speciality = params.speciality;
    if (params?.semester) queryParams.semester = params.semester;
    if (params?.specialite) queryParams.specialite = params.specialite;

    if (params?.page_size) queryParams.page_size = params.page_size;

    const data = await this.api.get<PaginatedResponse<Student>>('/etudiants/', {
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

  async getCompanyDetails(id: string | number, params?: {
    // Intern filters
    annee?: number | string;
    niveau?: string;
    specialite?: string;
    page?: number;
    // Offer filters
    o_annee?: number | string;
    o_status?: string;
    o_remunerer?: string;
    o_page?: number;
    // General
    page_size?: number;
  }) {
    const { data } = await this.api.get<CompanyDetailsType>(`/entreprises/${id}/`, { params });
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

    } catch (err) {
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
  }): Promise<PaginatedResponse<Offer>> {
    const response = await this.api.get<PaginatedResponse<Offer>>('/offres/', { params });
    console.log(response);

    return response.data;
  }





  async updateOffer(
    id: number,
    data: Partial<Offer> // Partial permet de mettre à jour seulement certains champs
  ): Promise<{ message: string; offre: Offer }> {
    try {
      const response = await this.api.put<{ message: string; offre: Offer }>(
        `/offres/${id}/`,
        data, // <- IMPORTANT : envoyer directement l'objet
        {
          headers: {
            'Content-Type': 'application/json', // ✅ nécessaire pour Django REST Framework
          },
        }
      );

      return response.data;
    } catch (error: any) {
      console.error('Erreur lors de la mise à jour de l\'offre:', error);

      if (error.response) {
        // DRF peut renvoyer un objet ou une chaîne de détail
        const errorMessage =
          error.response.data?.error ||
          error.response.data?.detail ||
          JSON.stringify(error.response.data) ||
          'Erreur inconnue';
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
  /**
   * Récupérer une offre par ID
   */
  async getOffer(id: string | number) {
    const { data } = await this.api.get<Offer>(`/offres/${id}/`);
    return data;
  }

  /**
   * Créer une nouvelle offre
   */
  async createOffer(offerData: any) {
    const { data } = await this.api.post<Offer>('/offres/',
      offerData, {
      headers: {
        'Content-Type': 'application/json', // ✅ essentiel
      },
    }
    );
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
  // async getInternships(params?: {
  //   page?: number;
  //   status?: string;
  //   student?: string;
  //   page_size?: number;
  //   documentType?: string;
  //   matricule?:string;
  //   niveau?:string;
  //   specialty?:string;
  // }): Promise<PaginatedResponse<Stage>> {
  //   const queryParams: any = {
  //     page: params?.page || 1,
  //   };

  //   if (params?.status) queryParams.status = params.status;
  //   if (params?.student) queryParams.student = params.student;
  //   if (params?.page_size) queryParams.page_size = params.page_size;
  //   if (params?.matricule) queryParams.matricule = params.matricule;
  //   if (params?.niveau) queryParams.niveau = params.niveau;
  //   if (params?.specialty) queryParams.specialty = params.specialty;
  //   if (params?.documentType) queryParams.documentType = params.documentType;


  //   const { data } = await this.api.get<PaginatedResponse<Stage>>('/stages/', {
  //     params: queryParams,
  //   });

  //   return data;
  // }

  async getInternships(params?: {
    page?: number;
    status?: string;
    student?: string;
    page_size?: number;
    documentType?: string;
    matricule?: string;
    niveau?: string;
    speciality?: string;
    semester?: string; // Ajouter semester
    search?: string; // Ajouter search pour la recherche globale
  }): Promise<PaginatedResponse<Stage>> {
    const queryParams: any = {
      page: params?.page || 1,
    };

    if (params?.status) queryParams.status = params.status;
    if (params?.student) queryParams.student = params.student;
    if (params?.page_size) queryParams.page_size = params.page_size;
    if (params?.matricule) queryParams.matricule = params.matricule;
    if (params?.niveau) queryParams.niveau = params.niveau;
    if (params?.speciality) queryParams.speciality = params.speciality;
    if (params?.documentType) queryParams.documentType = params.documentType;
    if (params?.semester) queryParams.semester = params.semester; // Ajouter semester
    if (params?.search) queryParams.search = params.search; // Ajouter search

    const { data } = await this.api.get<PaginatedResponse<Stage>>('/stages/', {
      params: queryParams,
    });
    console.log("data", data);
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
  async getStudentsSpecialiteNiveau(specialite: string[], niveau: number) {

    const { data } = await this.api.post(`/getStudentsSpecialiteNiveau/${niveau}/`,
      {
        specialite
      }, {
      headers: {
        'Content-Type': 'application/json', // ✅ essentiel
      },
    }
    );
    console.log("vous  ", data);
    return data;

  }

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


  async cancelTeacherStage(teacherId: number) {
    const { data } = await this.api.post(`//`);
    return data;
  }
  async getEnseignants() {
    const { data } = await this.api.get<Teacher[]>(`/teachers/`);
    return data;
  }

  createTeacher(data: { nom: string; prenom: string }) {
    return this.api.post<Teacher>('/teachers/', data);
  }

  async getEnseignant(id: number) {
    const { data } = await this.api.get<TeacherDetails>(`/teachers/${id}/`);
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


  async uploadFileXl(file: File) {
    const formData = new FormData();
    formData.append('file', file);
    const { data } = await this.api.post('/importer_etudiants/', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return data;
  }

  async uploadFileXlTeacher(file: File) {
    const formData = new FormData();
    formData.append('file', file);
    const { data } = await this.api.post('/importer_Teacher/', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return data;
  }

  async importEntreprises(file: File) {
    const formData = new FormData();
    formData.append('file', file);

    const { data } = await this.api.post('/importer_Entreprise/', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return data;

  }


  async statistique_par_specialite(params = {}) {
    // params est un objet { semester: 'S4', specialite: 'DSI' }
    const res = await this.api.get('/statistique_par_specialite/', { params });
    return res.data;
  }

  async getYears() {
    const res = await this.api.get('/years/');
    return res.data;
  }



  async sendReminderWithBody(idStage: number, type: string, body: string) {

    if (type == 'attestation') {
      const data = await this.api.post(`/envoyeMessage/attestation/${idStage}/`, { body }, {
        headers: { 'Content-Type': 'application/json' },
      });
      console.log(data);
      return data;
    } else if (type == 'convention') {

      const { data } = await this.api.post(`/envoyeMessage/convention/${idStage}/`, { body }, {
        headers: { 'Content-Type': 'application/json' },
      });
      return data;

    }


  }

  getZip(params = {}) {
    return this.api.get(
      '/export_unplaced_students_cv/',
      {
        params,
        responseType: 'blob',
      }
    );
  }



  async importTeacher() {
    const res = await this.api.post('/teachers/', {

    });
    return res.data;
  }







}

// Exporter une instance unique (Singleton)
export const apiService = new ApiService();
export default apiService;