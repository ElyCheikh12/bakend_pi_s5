import axios, { AxiosInstance, AxiosError, AxiosRequestConfig } from 'axios';
import type {
    Etudiant,
  EtudiantProfil,
  Experience,
//   User,
//   AuthTokens,
  OffreStage,
  PaginatedResponse,
  Stage,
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
  headers: {
    'Content-Type': 'multipart/form-data',
    'Authorization': `Bearer ${token}`, // <-- syntaxe correcte
  },
});


    // Configurer les intercepteurs
    // this.setupInterceptors();
  }

   private getTokens(): string | null {
    const tokens = localStorage.getItem("access_token");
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

 
 




  

  
  async addExperiences(
  experiencesToSubmit: { titre: string; description: string; date_debut: string; date_fin: string; current: boolean; }[]
) {
  // Construire le payload à partir du paramètre
  const payload = {
    experiences: experiencesToSubmit.map(exp => ({
      titre: exp.titre.trim(),
      description: exp.description.trim(),
      date_debut: exp.date_debut,
      date_fin: exp.current ? null : exp.date_fin,
      current: exp.current
    }))
  };

  // Envoi POST
  const { data } = await this.api.post(
    '/etudiant/experiences/bulk_create/',
    payload, // <-- JSON envoyé
    {
      headers: { 'Content-Type': 'application/json' } // <-- obligatoire pour DRF
    }
  );

  console.log(data);
  return data;
}


 

 

 


 

  


  
async getOffers(page: number = 1) {
  const { data } = await this.api.get<PaginatedResponse<OffreStage>>(
    '/etudiant/offers/',
    {
      params: { page } // <-- envoi de la page au backend
    }
  );

  console.log('Offres API:', data);
  return data;
}




async getStages(
) {
  const token = localStorage.getItem('access_token');

  const { data } = await this.api.get<PaginatedResponse<Stage>>(
    '/etudiant/stages/'
  );
  console.log(data);

  return data;
}


async handelUpdte(student: FormData) {
    const { data } = await this.api.put(
    '/etudiant/profil/' ,student
  );

  return data;

}

async handelProfil() {
    const { data } = await this.api.get<Etudiant>(
    '/etudiant/profil/'
  );

  console.log('Profil API:', data);

  return data;

}

async handelProfilPartage() {
    const { data } = await this.api.get<EtudiantProfil>(
    '/etudiant/profilPartage/1/'
  );

  console.log('test:', data);

  return data;

}


async handlePostuler(id: string) {
  const { data } = await this.api.post(
    `/etudiant/postuleroffre/${id}/`
  );
  return data;
}

  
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

 


 


 


 
 async uploadDocument (formData: FormData) {
           
        const response =await this.api.post('/etudiant/uploadFileAttestationConvention/' , formData)
        console.log(response);
        return response;      
         
 }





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

  


  async createExperience(experienceData: Omit<Experience, 'id'>) {
    const response = await fetch('/api/experiences/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      },
      body: JSON.stringify(experienceData)
    });
    if (!response.ok) throw new Error('Erreur lors de la création');
    return response.json();
  }

  async updateExperience(id: number, experienceData: Partial<Experience>) {
    const response = await fetch(`/api/experiences/${id}/`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      },
      body: JSON.stringify(experienceData)
    });
    if (!response.ok) throw new Error('Erreur lors de la mise à jour');
    return response.json();
  }

  async deleteExperience(id: number) {
    const response = await fetch(`/api/experiences/${id}/`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    });
    if (!response.ok) throw new Error('Erreur lors de la suppression');
    return response.ok;
  }


}
export const apiService = new ApiService();
export default apiService;