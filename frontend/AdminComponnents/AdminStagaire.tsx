import React, { useState, useEffect } from 'react';
import apiService from './apiserver';

import type { Stage } from './types';
import {
  Search,
  Filter,
  Eye,
  FileText,
  Download,
  CheckCircle,
  XCircle,
  Clock,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  X,
  Mail,
  Calendar,
  Building2,
  User,
  Award,
} from 'lucide-react';
// import { format } from 'date-fns';
// import { fr } from 'date-fns/locale';

export default function AdminStagaire() {
  const [internships, setInternships] = useState<Stage[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
//   const [statusFilter, setStatusFilter] = useState<InternshipStatus | ''>('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  
  const [showModal, setShowModal] = useState(false);
//   const [selectedInternship, setSelectedInternship] = useState<Stage | null>(null);
  const [showGradeModal, setShowGradeModal] = useState(false);
  const [juryGrade, setJuryGrade] = useState('');
  const [juryFeedback, setJuryFeedback] = useState('');

//   const statuses: { value: InternshipStatus; label: string; color: string; icon: any }[] = [
//     { value: 'PENDING', label: 'En attente', color: 'yellow', icon: Clock },
//     { value: 'APPROVED', label: 'Approuvé', color: 'blue', icon: CheckCircle },
//     { value: 'IN_PROGRESS', label: 'En cours', color: 'purple', icon: Clock },
//     { value: 'COMPLETED', label: 'Terminé', color: 'green', icon: CheckCircle },
//     { value: 'ARCHIVED', label: 'Archivé', color: 'gray', icon: FileText },
//     { value: 'CANCELLED', label: 'Annulé', color: 'red', icon: XCircle },
//   ];

  useEffect(() => {
    fetchInternships();
  }, [currentPage, searchTerm]);

  const fetchInternships = async () => {
    try {
      setLoading(true);
      const params: any = {
        page: currentPage,
        search: searchTerm || undefined,
      };
      
      const response = await apiService.getInternships(params);
      setInternships(response);
      console.log(response);
    //   setTotalPages(Math.ceil(response.count / 20));
    } catch (error) {
      console.error('Erreur lors du chargement des stages:', error);
    } finally {
      setLoading(false);
    }
  };

//   const handleView = (internship: Internship) => {
//     setSelectedInternship(internship);
//     setShowModal(true);
//   };

//   const handleSetGrade = (internship: Internship) => {
//     setSelectedInternship(internship);
//     // setJuryGrade(internship.jury_grade?.toString() || '');
//     // setJuryFeedback(internship.jury_feedback || '');
//     setShowGradeModal(true);
//   };

//   const handleSubmitGrade = async () => {
//     if (!selectedInternship) return;
    
//     const grade = parseFloat(juryGrade);
//     if (isNaN(grade) || grade < 0 || grade > 20) {
//       alert('La note doit être entre 0 et 20');
//       return;
//     }

    // try {
    //   await apiService.setJuryGrade(selectedInternship.id, grade, juryFeedback);
    //   setShowGradeModal(false);
    //   fetchInternships();
    //   alert('Note du jury enregistrée avec succès');
    // } catch (error) {
    //   console.error('Erreur lors de l\'enregistrement de la note:', error);
    //   alert('Erreur lors de l\'enregistrement de la note');
    // }
//   };

//   const handleSendReminder = async (internship: Internship) => {
//     // TODO: Implémenter l'envoi de relance
//     // alert(`Relance envoyée à ${internship.student.user.first_name} ${internship.student.user.last_name}`);
//   };

//   const getStatusInfo = (status: InternshipStatus) => {
//     return statuses.find((s) => s.value === status) || statuses[0];
//   };

//   const needsAttention = (internship: Internship) => {
//     return (
//       !internship.convention_submitted ||
//       (internship.status === 'COMPLETED' && !internship.attestation_submitted) ||
//       (internship.status === 'COMPLETED' && !internship.jury_grade)
//     );
//   };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Gestion des Stages</h1>
        <p className="text-gray-600 mt-1">
          Suivi des stages en cours et traitement des documents
        </p>
      </div>

      {/* Filtres */}
      <div className="bg-white rounded-lg shadow-md p-4 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Recherche */}
          <div className="md:col-span-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Rechercher un stage..."
                // value={searchTerm}
                // onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Filtre Statut */}
          <div>
            {/* <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as InternshipStatus | '')}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="">Tous les statuts</option>
              {statuses.map((status) => (
                <option key={status.value} value={status.value}>
                  {status.label}
                </option>
              ))}
            </select> */}
          </div>
        </div>
      </div>

      {/* Statistiques */}
      {/* <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-6">
        {statuses.map((status) => {
          const count = internships.filter((i) => i.status === status.value).length;
          const Icon = status.icon;
          return (
            <div key={status.value} className="bg-white rounded-lg shadow p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-600">{status.label}</p>
                  <p className="text-xl font-bold text-gray-900">{count}</p>
                </div>
                <Icon className={`w-8 h-8 text-${status.color}-600`} />
              </div>
            </div>
          );
        })}
      </div> */}

      {/* Alertes Documents Manquants */}
      {/* {internships.some((i) => needsAttention(i)) && (
        <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 mb-6">
          <div className="flex items-start">
            <AlertCircle className="w-5 h-5 text-orange-600 mt-0.5 mr-3" />
            <div>
              <h3 className="font-semibold text-orange-900">
                Documents manquants
              </h3>
              <p className="text-sm text-orange-800 mt-1">
                {internships.filter((i) => needsAttention(i)).length} stage(s) nécessite(nt) votre attention
              </p>
            </div>
          </div>
        </div>
      )} */}

      {/* Liste des Stages */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
          </div>
        ) : internships.length === 0 ? (
          <div className="text-center py-12">
            <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">Aucun stage trouvé</p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Étudiant
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Entreprise
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Période
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Statut
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Documents
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Notes
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {internships.map((internship) => {
                    // const statusInfo = getStatusInfo(internship.status);
                    // const StatusIcon = statusInfo.icon;
                    
                    return (
                      <tr
                        key={internship.id}
                        // className={`hover:bg-gray-50 ${needsAttention(internship) ? 'bg-orange-50' : ''}`}
                      >
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            {/* <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center"> */}
                                {internship.etudiant}
                              
                            {/* </div> */}
                            <div className="ml-4">
                              <div className="text-sm font-medium text-gray-900">
                                {/* {internship.student.user.first_name} {internship.student.user.last_name} */}
                              </div>
                              <div className="text-sm text-gray-500">
                                {/* {internship.student.student_id} */}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {internship.entreprise}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          <div>
                            {internship.periode}
                          </div>
                          <div>
                            {/* {format(new Date(internship.end_date), 'dd/MM/yyyy')} */}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span
                            className={`inline-flex items-center px-2 py-1 text-xs font-medium rounded-full`}
                          >
                            {/* <className="w-3 h-3 mr-1" /> */}
                            {internship.statut}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                          <div className="space-y-1">
                            <div className="flex items-center">
                              {internship.has_convention ? (
                                 <CheckCircle className="w-4 h-4 text-green-600 mr-1" /> 
                              ) : (
                                <XCircle className="w-4 h-4 text-red-600 mr-1" />
                               )} 
                              <span className={ 'text-red-600'}>
                                Convention
                              </span>
                            </div>
                            <div className="flex items-center">
                              {internship.has_attestation ? (
                                <CheckCircle className="w-4 h-4 text-green-600 mr-1" />
                              ) : ( 
                                <XCircle className="w-4 h-4 text-red-600 mr-1" />
                               )} 
                              <span className={ 'text-red-600'}>
                                Attestation
                              </span>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          <div className="space-y-1">
                            <div>
                              Entreprise: {internship.entreprise || '-'}/20
                            </div>
                            <div>
                              Jury: {'-'}/20
                            </div>
                            {/* {internship.final_grade && (
                              <div className="font-semibold text-primary-600">
                                Finale: {internship.final_grade}/20
                              </div>
                            )} */}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <div className="flex items-center justify-end space-x-2">
                            <button
                              onClick={() => {} 
                            //   handleView(internship)
                            }
                              className="text-blue-600 hover:text-blue-900"
                              title="Voir détails"
                            >
                              <Eye className="w-5 h-5" />
                            </button>
                            {/* {needsAttention(internship) && (
                              <button
                                onClick={() => handleSendReminder(internship)}
                                className="text-orange-600 hover:text-orange-900"
                                title="Envoyer une relance"
                              >
                                <Mail className="w-5 h-5" />
                              </button>
                            )} */}
                            {/* {internship.status === 'COMPLETED' && (
                              <button
                                onClick={() => handleSetGrade(internship)}
                                className="text-green-600 hover:text-green-900"
                                title="Saisir note jury"
                              >
                                <Award className="w-5 h-5" />
                              </button>
                            )} */}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="bg-white px-4 py-3 border-t border-gray-200 sm:px-6">
              <div className="flex items-center justify-between">
                <div className="text-sm text-gray-700">
                  Page <span className="font-medium">{currentPage}</span> sur{' '}
                  <span className="font-medium">{totalPages}</span>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    className="px-3 py-1 border border-gray-300 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                    disabled={currentPage === totalPages}
                    className="px-3 py-1 border border-gray-300 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </>
        )}
      </div>

    </div>
  );
}