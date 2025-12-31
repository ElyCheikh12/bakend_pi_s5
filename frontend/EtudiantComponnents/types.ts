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
  titre: string;
  description: string;
  duree: string;
  competencesRequises: string[];
  niveauDemande: 'L1' | 'L2' | 'L3';
  entreprise?: number;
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
    entrepriseName:string;
    titreOffre:string;
    statut:string;
    periode:string;
    noteEntreprise?:number;
    noteJury?:number;
    noteFinale?:number;
    has_convention:boolean;
    has_attestation:boolean;
}


export type Etudiant ={
  id: string;
  nom: string;
  prenom: string;
  email: string;
  niveau: string;
  competences: string[];
  cv?: string;
}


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