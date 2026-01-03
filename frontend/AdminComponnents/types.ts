export  type Company ={
    id?:string;
  raisonSociale:string;
email:string;
contact:string;
domaineActivite:string;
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
    id:string;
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
         id:string;
         nom_complet:string;
         idProgramme:string;
        //  prenom:string;
        //  email:string;
         niveau:string;
        //  competences:string;
         matricule:string;
        //  cv?:string;
         has_stage?:boolean;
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


