
import { Student, Company, InternshipOffer, InternshipStatus, InternshipRecord } from './types';

// export const MOCK_STUDENTS: Student[] = [
//   { id: 's1', firstName: 'Alice', lastName: 'Dupont', email: 'alice@univ.fr', level: 'L3', skills: ['React', 'TypeScript', 'Tailwind'], cvUrl: '#', academicRanking: 1, hasInternship: true, field: 'Informatique' },
//   { id: 's2', firstName: 'Bob', lastName: 'Martin', email: 'bob@univ.fr', level: 'L2', skills: ['Python', 'SQL', 'Data Analysis'], cvUrl: '#', academicRanking: 5, hasInternship: false, field: 'Data Science' },
//   { id: 's3', firstName: 'Charlie', lastName: 'Lemoine', email: 'charlie@univ.fr', level: 'L3', skills: ['Java', 'Spring Boot', 'Docker'], cvUrl: '#', academicRanking: 2, hasInternship: false, field: 'Génie Logiciel' },
//   { id: 's4', firstName: 'David', lastName: 'Vasseur', email: 'david@univ.fr', level: 'M1', skills: ['UX Design', 'Figma', 'Prototyping'], cvUrl: '#', academicRanking: 3, hasInternship: true, field: 'Design' },
// ];

// export const MOCK_COMPANIES: Company[] = [
//   { id: 'c1', raisonSociale: 'TechCorp Solutions', email: 'contact@techcorp.com', contact: 'Marc Durand', internCount: 2 },
//   { id: 'c2', raisonSociale: 'Innovate SA', email: 'hr@innovate.fr', contact: 'Julie Morel', internCount: 1 },
// ];

// export const MOCK_OFFERS: InternshipOffer[] = [
//   {
    
    
//     titre: 'Développeur Frontend React',
//     description: 'Nous recherchons un stagiaire passionné par le Web Moderne pour travailler sur notre nouvelle plateforme SaaS.',
//     duree: '6 mois',
//     competencesRequises: ['React', 'Tailwind', 'Vite'],
//     niveauDemande: 'L3/M1',
//     entreprise: 'TechCorp Solutions',},
//   {
//     titre: 'Analyste Data Junior',
//     description: 'Aidez notre équipe marketing à analyser les comportements d\'achat des utilisateurs.',
//     duree: '4 mois',
//     competencesRequises: ['Python', 'Pandas', 'Excel'],
//     niveauDemande: 'L2+',
//     entreprise: 'data@innovate.fr',
//   }
// ];

export const MOCK_RECORDS: InternshipRecord[] = [
  {
    id: 'r1',
    studentId: 's1',
    companyId: 'c1',
    offerId: 'o1',
    status: InternshipStatus.ONGOING,
    conventionUrl: 'signed_conv_s1.pdf',
    startDate: '2024-04-01',
    endDate: '2024-09-30'
  },
  {
    id: 'r2',
    studentId: 's4',
    companyId: 'c1',
    offerId: 'o3',
    status: InternshipStatus.FINISHED,
    conventionUrl: 'signed_conv_s4.pdf',
    attestationUrl: 'attestation_s4.pdf',
    companyGrade: 18,
    juryGrade: 17,
    finalGrade: 17.5,
    startDate: '2023-09-01',
    endDate: '2024-02-28'
  }
];
