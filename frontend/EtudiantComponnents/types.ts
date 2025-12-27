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
