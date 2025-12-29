export type OffreStage = {
  id?: string;
  titre: string;
  description: string;
  duree: string;
  competencesRequises: string[];
  niveauDemande: 'L1' | 'L2' | 'L3';
  entreprise?: number;
}



export type Stage= {
  id: number;
  entrepriseName: string;
  titreOffre: string;
  statut: string;
  periode:string;
  noteEntreprise?: number;
  noteJury?: number;
  noteFinale?: number;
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