export type Company = {
  id?: string;
  Entreprise_d_accueil: string,
  Nom_premiere_personne_responsable: string,
  tel: string,
  email: string,
  fonction: string,
  commentaire: string,
  accord_Convention: string,

}




export type OfferDetails = {
  id: number;
  sujet_Stage: string;
  description: string;
  niveauDemande: string;  // "1", "2", "3"
  annee?: number;
  status?: string;
  remunerer?: string;
}

export type CompanyDetailsType = {
  id: number;
  Entreprise_d_accueil: string;
  Nom_premiere_personne_responsable: string;
  tel: string;
  email: string;
  fonction: string;
  commentaire: string;
  accord_Convention: string;
  nombre_offres: number;
  total_stagiaires: number;
  offres_details: {
    results: OfferDetails[];
    pagination: {
      count: number;
      total_pages: number;
      current_page: number;
      page_size: number;
      has_next: boolean;
      has_previous: boolean;
    };
  };
  stagiaires_details: {
    results: {
      id: number;
      nom: string;
      annee: number;
      niveau: string;
      specialite: string;
      sujet: string;
      note: number | null;
      statut: string;
    }[];
    pagination: {
      count: number;
      total_pages: number;
      current_page: number;
      page_size: number;
      has_next: boolean;
      has_previous: boolean;
    };
  };
  statistiques_annuelles: {
    offres: { annee_val: number | null; count: number }[];
    stagiaires_breakdown: {
      annee: number;
      total: number;
      niveaux: { niveau: string; count: number }[];
      moyenne_note: number;
    }[];
  };
  filtres_disponibles: {
    specialtes: string[];
    annees: number[];
    niveaux: string[];
  };
}




export type CompanyForm = {
  raisonSociale: string;
  email: string;
  contact: string;
  domaineActivite: string;
  user_type: string;
  password: string;
}


export type Offer = {
  id: number;
  sujet_Stage: string;
  description: string;
  duree: string;
  technologie: string[];
  confirmation_stage: boolean;
  delivrables_attendus: string;
  nbre_stagaire: number;
  remunerer: string;
  comment_Postuler: string;
  commentaires: string;
  domaine: string[]; // <-- tableau au lieu de string
  niveauDemande: string;
  status: 'Prive' | 'Public';
  entreprise?: string;
}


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

export type Stage = {
  id: number;
  etudiant: string;
  entreprise: string;
  matricule: string;
  idProgramme: string;
  niveau: string;
  statut: string;
  periode: string;
  noteEntreprise?: number;
  noteJury?: number;
  noteFinale?: number;
  has_convention: boolean;
  has_attestation: boolean;
  convention_url: string;
  attestation_url: string;
  remunerer: boolean;
  sujet_stage: string;
  enseignant: string;
  contact_entrprise: string;
  nom_responsable_entrprise: string;
  idEtdData: number;
  annee?: string;
}

export type StudentWithStage = {
  idStage: number;
  idStudent: number;
}

export type Internship = {
  id: number;
  student_id: number;
  offer_id: number;
  start_date: string;
  end_date: string;
  status: 'pending' | 'approved' | 'completed' | 'rejected';
}



export type Student = {
  id: number;
  nom_complet: string;
  idProgramme: string;
  niveau: string;
  matricule: string;
  has_stage?: boolean;
  share_token: string;
  stage_id?: number;
}

export type Teacher = {
  id: number;
  nom: string;
  prenom: string;
}

export type TeacherDetails = {
  enseignant: string;
  total_stages_encadres: number;
  details_par_annee: Array<{
    annee: string;
    nombre_stages: number;
  }>;
}


export type Entreprise_raison_id = {
  id: number;
  raisonSociale: string
}



export interface SendReminderData {
  stageId: number;
  studentId: number;
  documentType: 'convention' | 'attestation';
  email: string;
  studentName: string;
}


