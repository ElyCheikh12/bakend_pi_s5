export interface PaginatedResponse<T> {
  results: T[];
  pagination: {
    count: number;
    total_pages: number;
    current_page: number;
    page_size: number;
    has_next: boolean;
    has_previous: boolean;
    next_page_number: number | null;
    previous_page_number: number | null;
  };
}

export type OffreStage = {
  id?: string;
  sujet_Stage: string;
  description: string;
  duree: string;
  technologie: string[];
  niveauDemande: 'L1' | 'L2' | 'L3';
  entreprise?: number;
}


export interface Experience {
  titre: string;
  current: boolean;
  date_debut: string;
  date_fin: string | null;
  description: string;
}

export interface EtudiantProfil {
  prenom: string;
  nom: string;
  email: string;
  title: string;
  photo: string;
  cv: string;
  competences: string[];
  experiences: Experience[];
  description_generale: string;
  
share_token:string;
 
}


// types.ts
export interface Experience {
  id?: number;
  titre: string;
  description: string;
  date_debut: string; // Format: YYYY-MM-DD
  date_fin: string | null;
  current: boolean;
}

export interface Etudiant {
  id: number;
  photo: File | string;       // utilisé pour l'upload
  photoPreview?: string;      // utilisé pour l'affichage dans <img>
  nom: string;
  prenom: string;
  email: string;
  niveau: string;
  competences: string[];
  description_generale: string;
  cv: string;
  experiences: Experience[];
   has_stage: boolean;
   idEtdData: number;
   
share_token:string;
}


// export type Stage= {
//   id: number;
//   entrepriseName: string;
//   titreOffre: string;
//   statut: string;
//   periode:string;
//   noteEntreprise?: number;
//   noteJury?: number;
//   noteFinale?: number;
// }

export  type Stage= {
    id:string;
    entreprise_nom:string;
    titreOffre:string;
    statut:string;
    periode:string;
    noteEntreprise?:number;
    noteJury?:number;
    noteFinale?:number;
    has_convention:boolean;
    has_attestation:boolean;
    enseignant?:string,
    commentaire:string;
    remunerer:boolean;
    plage_paiement:string;
    sujet_stage:string;
    nom_responsable_entrprise:string;
    contact_entrprise:string;
    attestation_url:string;
    convention_url:string;
}


// export type Etudiant ={
//   id: string;
//   nom: string;
//   prenom: string;
//   email: string;
//   niveau: string;
//   competences: string[];
//   cv?: string;
// }


export interface Experience {
  company: string;
  role: string;
  period: string;
  description: string;
  status: 'Current' | 'Previous' | string;
}

export interface PortfolioData {
  name: string;
  title: string;
  bio: string[];
  expertise: string[];
  experiences: Experience[];
}