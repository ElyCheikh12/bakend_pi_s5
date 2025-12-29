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

export type OffreStageForm = {
  titre: string;
  description: string;
  duree: string;
  competencesRequises: string[];
  niveauDemande: 'L1' | 'L2' | 'L3';
  entreprise?: number;
}



export type Entreprise = {
  id: number;
  raisonSociale: string;
  email: string;
  contact: string;
  domaineActivite: string;
  user: number;
}

export type EntrepriseForm = {
  raisonSociale: string;
  email: string;
  contact: string;
  domaineActivite: string;
}



export type Etudiant ={
  id: string;
  nom: string;
  prenom: string;
  email: string;
//   niveau: 'L1' | 'L2' | 'L3';
  competences: string[];
  cv?: string;
}

export type EtudiantOffer ={
  id: string;
  nom: string;
  idEtd:string;
  prenom: string;
  email: string;
//   niveau: 'L1' | 'L2' | 'L3';
  competences: string[];
  cv?: string;
}



// interface OffreStage {
//   id: number;
//   titre: string;
// }

// export type Stage= {
//   id: number;
//   name: number;
//   etudiantDetails?: Etudiant;
//   offre: number;
//   offreDetails?: OffreStage;
//   statut: 'En attente' | 'En cours' | 'Terminé' | 'Archivé';
//   noteEntreprise?: number;
//   noteJury?: number;
//   noteFinale?: number;
// }

export type Stage= {
  id: number;
  name: number;
  matricule:string;
  titreOffre: string;
  periode:string;
  statut: string;
  noteEntreprise?: number;
}