export  type Company ={
    id?:string;
Entreprise_d_accueil:string,
Nom_premiere_personne_responsable:string,
tel:string,
email:string,
fonction:string,
commentaire:string,
accord_Convention:string,

}




export  type OfferDetails= {
  id: number;
  sujet_Stage: string;
  description: string;
  niveauDemande: string;  // "1", "2", "3"
  status: 'Prive' | 'Public';
}

export  type CompanyDetailsType = {
  id: number;
  Entreprise_d_accueil: string;
  Nom_premiere_personne_responsable: string;
  tel: string;
  email: string;
  fonction: string;
  commentaire: string;
  accord_Convention: string;
  nombre_offres: number;           // nombre total d'offres publiées
  offres_details: OfferDetails[];  // liste des offres avec détails
}




export  type CompanyForm ={
  raisonSociale:string;
email:string;
contact:string;
domaineActivite:string;
user_type:string;
password:string;
}


export interface Offer {
  id: number;
  sujet_Stage: string;
  entreprise: string;
  duree: string;
 
  email:string;
  niveauDemande: string;
  remunerer: boolean;
  technologie: string[];
  status: string;
  domaine:string;
  created_at?: string;
  updated_at?: string;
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

export  type Stage= {
    id:number;
    etudiant:string;
    entreprise:string;
    matricule:string;
    idProgramme:string;
    niveau:string;
    statut:string;
    periode:string;
    noteEntreprise?:number;
    noteJury?:number;
    noteFinale?:number;
    has_convention:boolean;
    has_attestation:boolean;
    convention_url:string;
    attestation_url:string;
    remunerer:boolean;
    sujet_stage:string;
    enseignant:string;
    contact_entrprise:string;
    nom_responsable_entrprise:string;
     idEtdData:number;
     annee?:string;
}

export  type StudentWithStage = {
  idStage: number;
  idStudent: number;
}

export  type Internship= {
    id: number;
    student_id: number;
    offer_id: number;
    start_date: string;
    end_date: string;
    status: 'pending' | 'approved' | 'completed' | 'rejected';
}



export  type Student ={
         id:number;
         nom_complet:string;
         idProgramme:string;
         niveau:string;
         matricule:string;
         has_stage?:boolean;
         share_token:string;
}

export  type Teacher= {
  id: number;
  nom: string;
  prenom: string;
}

export  type TeacherDetails = {
  enseignant: string;
  total_stages_encadres: number;
  details_par_annee: Array<{
    annee: string;
    nombre_stages: number;
  }>;
}


export  type Entreprise_raison_id ={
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


