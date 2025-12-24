
export type UserRole = 'etudiant' | 'entreprise' | 'admin';

export interface Student {
  interestedOffers: any;
  id: string;
  nom: string;
  prenom: string;
  email: string;
  niveau: 'L1' | 'L2' | 'L3' | 'M1' | 'M2';
  competences: string[];
  cv?: string;
  academicRanking?: number;
  hasInternship?: boolean;
  field?: string;
}
export interface StudentIntersed {
  nom: string;
 
  cv?: string;
 
}

export interface Company {
  id: string;
  // name: string;
  raisonSociale: string;
  email: string;
  contact: string;
  domaineActivite: string;
  internCount?: number;
}

export interface InternshipOffer {
  id?: string;
  entreprise: string;
  titre: string;
  description: string;
  duree: string;
  competencesRequises: string[];
  niveauDemande: string;
  
}

export enum InternshipStatus {
  PENDING = 'En attente',
  ONGOING = 'En cours',
  FINISHED = 'Terminé',
  ARCHIVED = 'Archivé'
}

export interface InternshipRecord {
  id: string;
  studentId: string;
  companyId: string;
  offerId: string;
  status: InternshipStatus;
  conventionUrl?: string;
  attestationUrl?: string;
  reportUrl?: string;
  companyGrade?: number;
  juryGrade?: number;
  finalGrade?: number;
  startDate: string;
  endDate: string;
}

export interface Notification {
  id: string;
  recipientId: string;
  message: string;
  date: string;
  read: boolean;
}
