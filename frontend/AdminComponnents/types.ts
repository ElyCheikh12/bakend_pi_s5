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


export  type Offer= {
    id?:string;
    titre:string;
    description:string;
    duree:string;
    competencesRequises:string;
    niveauDemande:string;
    entreprise:string;
    }

export  type Stage= {
    id?:string;
    etudiant:string;
    entreprise:string;
    statut:string;
    periode:string;
    noteEntreprise?:string;
    noteJury?:string;
    noteFinale?:string;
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
    id?:string;
      nom:string;
        prenom:string;
        email:string;
        niveau:string;
        competences:string;
        cv?:string;
}



