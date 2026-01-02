import React, { useState, useEffect, useCallback, useMemo } from 'react';
import apiService from './apiserver';
import type { Stage, PaginatedResponse } from './types';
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
  ChevronsLeft,
  ChevronsRight,
  X,
  Mail,
  Calendar,
  Building2,
  User,
  Award,
  RefreshCw,
  Filter as FilterIcon,
  FileCheck,
  FileSignature,
  GraduationCap,
  Hash,
  Bell,
  ChevronDown,
  AlertTriangle,
  Send
} from 'lucide-react';
import { VerticalAlignBottom } from '@mui/icons-material';

// Interface pour les options de filtre
interface FilterOptions {
  search: string;
  status: string;
  student: string;
  matricule:string;
  specialty:string;
  niveau:string;
  documentType:string;
  page: number;
}

export default function AdminStagaire() {
  const [stagesData, setStagesData] = useState<PaginatedResponse<Stage> | null>(null);
  const [loading, setLoading] = useState(true);
    const [sendingReminders, setSendingReminders] = useState<Record<string, boolean>>({});

  const [filters, setFilters] = useState<FilterOptions>({
    search: '',
    status: '',
    student: '',
    matricule:'',
    specialty:'',
    niveau:'',
    documentType:'',
    page: 1
  });
  const [showFilters, setShowFilters] = useState(false);
  const [pageSize, setPageSize] = useState(10);


  {/* Ajoutez cet état pour gérer la modal */}
      const [selectedStage, setSelectedStage] = useState<Stage | null>(null);
      const [showReminderModal, setShowReminderModal] = useState(false);

    // Fonction pour ouvrir la modal
    const openReminderModal = (stage: Stage) => {
      console.log(stage);
      setSelectedStage(stage);
      setShowReminderModal(true);
    };

    // Fonction pour fermer la modal
    const closeReminderModal = () => {
      setShowReminderModal(false);
      setSelectedStage(null);
    };

  // Charger les stages avec debounce
  const fetchStages = useCallback(async () => {
    try {
      setLoading(true);
      const data = await apiService.getInternships({
        page: filters.page,
        status: filters.status || undefined,
        student: filters.student || undefined,
        search: filters.search || undefined,
        matricule:filters.matricule ||undefined,
        specialty:filters.specialty ||undefined,
        niveau:filters.niveau ||undefined,
        documentType:filters.documentType ||undefined,
        page_size: pageSize
      });
      console.log(data);
      
      setStagesData(data);
    } catch (error) {
      console.error('Erreur lors du chargement des stages:', error);
    } finally {
      setLoading(false);
    }
  }, [filters, pageSize]);

  // Debounced search effect
  useEffect(() => {
    const timer = setTimeout(() => {
      fetchStages();
    }, 300); // Debounce de 300ms

    return () => clearTimeout(timer);
  }, [filters, fetchStages, pageSize]);

  const handleView = (stage: Stage) => {
    console.log('Voir stage:', stage);
    // Implémentez la logique de visualisation détaillée
  };

  const handleDownloadConvention = (stage: Stage) => {
    if (stage.has_convention) {
      // Logique de téléchargement de la convention
      console.log('Télécharger convention pour:', stage.id);
    }
  };

  const handleDownloadAttestation = (stage: Stage) => {
    if (stage.has_attestation) {
      // Logique de téléchargement de l'attestation
      console.log('Télécharger attestation pour:', stage.id);
    }
  };

  const handlePageChange = (page: number) => {
    setFilters(prev => ({ ...prev, page }));
  };

  const handleFilterChange = (key: keyof FilterOptions, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value, page: 1 }));
  };

  const handleResetFilters = () => {
    setFilters({
      search: '',
      status: '',
      student: '',
      matricule:'',
      specialty:'',
      niveau:'',
      page: 1,
      documentType:''
    });
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchStages();
  };

  // Constantes et mémoïsation
  const statuses = useMemo(() => [
    { value: 'En attente', label: 'En attente', icon: Clock, color: 'bg-yellow-100 text-yellow-800' },
    { value: 'En cours', label: 'En cours', icon: AlertCircle, color: 'bg-blue-100 text-blue-800' },
    { value: 'Terminé', label: 'Terminé', icon: CheckCircle, color: 'bg-green-100 text-green-800' },
    { value: 'Archivé', label: 'Archivé', icon: FileCheck, color: 'bg-gray-100 text-gray-800' }
  ], []);

  const stages = stagesData?.results || [];
  const pagination = stagesData?.pagination;

  // Calcul des statistiques
  const stats = useMemo(() => {
    if (!stagesData) return null;
    
    const byStatus = stages.reduce((acc, stage) => {
      acc[stage.statut] = (acc[stage.statut] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    
    const withConvention = stages.filter(s => s.has_convention).length;
    const withAttestation = stages.filter(s => s.has_attestation).length;
    
    return {
      total: pagination?.count || 0,
      byStatus,
      withConvention,
      withAttestation,
      onPage: stages.length
    };
  }, [stagesData, stages, pagination]);

  // Fonction pour obtenir les informations de statut
  const getStatusInfo = (status: string) => {
    const statusObj = statuses.find(s => s.value === status);
    return statusObj || { 
      value: status, 
      label: status, 
      icon: AlertCircle, 
      color: 'bg-gray-100 text-gray-800' 
    };
  };

  // Fonction pour formater la note
  const formatNote = (note: number | null) => {
    return note !== null && note !== undefined ? `${note}/20` : '-';
  };

  // Fonction pour vérifier si un stage nécessite une attention
  const needsAttention = (stage: Stage) => {
    return stage.statut === 'En attente' && !stage.has_convention;
  };


  const handleSendReminderFromModal = async (documentType:'attestation'| 'convention') => {
  if (!selectedStage) return;
  
  try {
    // Mettre à jour l'état d'envoi
    setSendingReminders(prev => ({ ...prev, [`${selectedStage.id}-${documentType}`]: true }));
    
    // Appeler l'API pour envoyer le rappel
    await apiService.sendReminder(
      selectedStage.id,
      documentType
    );
    
    // Afficher un message de succès
    alert(`Rappel envoyé à ${selectedStage.etudiant} pour la ${documentType === 'convention' ? 'convention' : 'attestation'}`);
    
    // Fermer la modal
    closeReminderModal();
    
  } catch (error) {
    console.error('Erreur lors de l\'envoi du rappel:', error);
    alert('Erreur lors de l\'envoi du rappel');
  } finally {
    // Réinitialiser l'état d'envoi
    setSendingReminders(prev => ({ ...prev, [`${selectedStage.id}-${documentType}`]: false }));
  }
};

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header avec statistiques */}
        <div className="mb-6">
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2 flex items-center">
                  <FileText className="w-8 h-8 mr-3 text-blue-600" />
                  Gestion des Stages
                </h1>
                <p className="text-gray-600">
                  Suivi des stages en cours et traitement des documents
                </p>
              </div>
              <div className="mt-4 md:mt-0">
                <div className="grid grid-cols-4 gap-3">
                 
                 
                 
                  
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Formulaire de recherche et filtres */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm mb-6">
          <form onSubmit={handleSearch}>
            <div className="p-4">
              <div className="flex flex-col md:flex-row gap-3">
                <div className="flex-1">
                  {/* <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="text"
                      placeholder="Rechercher par matricule étudiant, entreprise..."
                      value={filters.matricule}
                      onChange={(e) => handleFilterChange('matricule', e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all hover:border-gray-400"
                      disabled={loading}
                    />
                  </div> */}
                </div>
                
                <div className="flex items-center gap-2">
                  <button 
                    type="button"
                    onClick={() => setShowFilters(!showFilters)}
                    className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-all disabled:opacity-50"
                    disabled={loading}
                  >
                    <FilterIcon size={18} />
                    Filtres
                  </button>
                  <button 
                    type="button"
                    onClick={handleResetFilters}
                    className="flex items-center gap-2 px-4 py-2.5 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-all disabled:opacity-50"
                    disabled={loading}
                  >
                    <RefreshCw size={18} />
                    Réinitialiser
                  </button>
                </div>
              </div>

              {/* Filtres étendus */}
              {showFilters && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        <span className="flex items-center gap-2">
                          {/* <Hash className="w-4 h-4" /> */}
                          Matricule étudiant
                        </span>
                      </label>
                      <input
                        type="text"
                        placeholder="matricule"
                        value={filters.matricule}
                        onChange={(e) => handleFilterChange('matricule', e.target.value)}
                        className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none disabled:opacity-50"
                        disabled={loading}
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        <span className="flex items-center gap-2">
                          {/* <Hash className="w-4 h-4" /> */}
                          Specialite
                        </span>
                      </label>
                      <input
                        type="text"
                        placeholder="specialite"
                        value={filters.specialty}
                        onChange={(e) => handleFilterChange('specialty', e.target.value)}
                        className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none disabled:opacity-50"
                        disabled={loading}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        <span className="flex items-center gap-2">
                          {/* <Hash className="w-4 h-4" /> */}
                          Niveau
                        </span>
                      </label>
                      <input
                        type="text"
                        placeholder="niveau"
                        value={filters.niveau}
                        onChange={(e) => handleFilterChange('niveau', e.target.value)}
                        className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none disabled:opacity-50"
                        disabled={loading}
                      />
                    </div>

                    {/* <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        <span className="flex items-center gap-2">
                          <FileSignature className="w-4 h-4" />
                          Statut du stage
                        </span>
                      </label>
                      <select 
                        value={filters.status}
                        onChange={(e) => handleFilterChange('status', e.target.value)}
                        className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none disabled:opacity-50"
                        disabled={loading}
                      >
                        <option value="">Tous les statuts</option>
                        {statuses.map((status) => (
                          <option key={status.value} value={status.value}>
                            {status.label}
                          </option>
                        ))}
                      </select>
                    </div> */}

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Documents
                      </label>
                      <div className="flex gap-2">
                        <select
                        value={filters.documentType}
                        onChange={(e) => handleFilterChange('documentType', e.target.value)}
                        disabled={loading}
                        
                        className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none">
                          <option value="">Tous les documents</option>
                          <option value="has_convention">Avec convention signée</option>
                          <option value="without_convention">Sans convention signée</option>
                          <option value="without_attestation">Sans attestation signée</option>
                          <option value="has_attestation">Avec attestation</option>
                        </select>
                      </div>
                    </div>

                    <div className="flex items-end">
                      <button
                        type="submit"
                        className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                        disabled={loading}
                      >
                        {loading ? (
                          <>
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                            Chargement...
                          </>
                        ) : (
                          <>
                            <Search size={18} />
                            Appliquer
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </form>
        </div>

        {/* Tableau des stages */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-16">
              <div className="relative mb-4">
                <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-blue-500"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <FileText className="w-6 h-6 text-blue-500" />
                </div>
              </div>
              <p className="text-gray-600">Chargement des stages...</p>
            </div>
          ) : stages.length === 0 ? (
            <div className="text-center py-16">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 mb-4">
                <FileText className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-700 mb-2">
                Aucun stage trouvé
              </h3>
              <p className="text-gray-500 max-w-md mx-auto mb-6">
                {filters.search || filters.status || filters.student 
                  ? "Aucun résultat pour les critères sélectionnés"
                  : "Aucun stage dans la base de données"}
              </p>
              <button
                onClick={handleResetFilters}
                className="text-blue-600 hover:text-blue-700 font-medium px-4 py-2 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
              >
                Réinitialiser les filtres
              </button>
            </div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Étudiant
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Entreprise
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Specialite
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Statut
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Niveau
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Documents
                      </th>
                      
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {stages.map((stage) => {
                      const statusInfo = getStatusInfo(stage.statut);
                      const StatusIcon = statusInfo.icon;
                      const needsAtt = needsAttention(stage);
                      
                      return (
                        <tr 
                          key={stage.id} 
                          className={`hover:bg-gray-50 transition-colors`}
                        >
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                                <User className="w-4 h-4 text-blue-600" />
                              </div>
                              <div>
                                <div className="text-sm font-medium text-gray-900">
                                  {stage.etudiant}
                                </div>
                                <div className="text-xs text-gray-500">
                                  {stage.matricule}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              {/* <Building2 className="w-4 h-4 text-gray-400 mr-2" /> */}
                              {/* <span className="text-sm text-gray-900"> */}
                                {stage.entreprise}
                              {/* </span> */}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            <div className="flex items-center">
                              <Calendar className="w-4 h-4 text-gray-400 mr-2" />
                              <span>{stage.idProgramme}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`inline-flex items-center px-2.5 py-1 text-xs font-medium rounded-full ${statusInfo.color}`}>
                              <StatusIcon className="w-3 h-3 mr-1.5" />
                              {statusInfo.label}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm">
                            <div className="space-y-1.5">
                              {stage.niveau}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="space-y-2">
                              <div className="flex items-center">
                                {stage.has_convention ? (
                                  <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
                                ) : (
                                  <XCircle className="w-4 h-4 text-red-600 mr-2" />
                                )}
                                <span className={`text-sm ${stage.has_convention ? 'text-green-700' : 'text-red-700'}`}>
                                  Convention
                                </span>
                              </div>
                              <div className="flex items-center">
                                {stage.has_attestation ? (
                                  <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
                                ) : (
                                  <XCircle className="w-4 h-4 text-red-600 mr-2" />
                                )}
                                <span className={`text-sm ${stage.has_attestation ? 'text-green-700' : 'text-red-700'}`}>
                                  Attestation
                                </span>
                              </div>
                            </div>
                          </td>
                          
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex items-center gap-2">
                              <button
                                onClick={() => handleView(stage)}
                                className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
                                title="Voir détails"
                              >
                                <Eye className="w-5 h-5" />
                              </button>
                              
                              {stage.has_convention && (
                                <button
                                  onClick={() => handleDownloadConvention(stage)}
                                  className="p-2 text-gray-600 hover:text-green-600 hover:bg-green-50 rounded transition-colors"
                                  title="Télécharger convention"
                                >
                                  <Download className="w-5 h-5" />
                                </button>
                              )}
                              
                              {stage.has_attestation && (
                                <button
                                  onClick={() => handleDownloadAttestation(stage)}
                                  className="p-2 text-gray-600 hover:text-purple-600 hover:bg-purple-50 rounded transition-colors"
                                  title="Télécharger attestation"
                                >
                                  <FileText className="w-5 h-5" />
                                </button>
                              )}
 

                                <div className="relative">
                                <button
                                  onClick={() => openReminderModal(stage)}
                                  className="p-2 text-gray-600 hover:text-orange-600 hover:bg-orange-50 rounded transition-colors"
                                  title="Envoyer des rappels"
                                >
                                  <div className="flex items-center gap-1">
                                    <Bell className="w-5 h-5" />
                                  </div>
                                </button>
                              </div>
                              
                        </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              {pagination && pagination.total_pages >= 1 && (
                <div className="bg-gray-50 px-4 py-3 border-t border-gray-200">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="text-sm text-gray-700">
                        <span className="font-medium">Résultats :</span>{' '}
                        {((pagination.current_page - 1) * pagination.page_size) + 1} -{' '}
                        {Math.min(pagination.current_page * pagination.page_size, pagination.count)}{' '}
                        sur {pagination.count} stages
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-gray-600">Par page:</span>
                        <select 
                          value={pageSize}
                          onChange={(e) => {
                            setPageSize(Number(e.target.value));
                            setFilters(prev => ({ ...prev, page: 1 }));
                          }}
                          className="px-2 py-1 bg-white border border-gray-300 rounded text-gray-900 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm"
                          disabled={loading}
                        >
                          <option value="5">5</option>
                          <option value="10">10</option>
                          <option value="20">20</option>
                          <option value="50">50</option>
                        </select>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-1">
                      {/* First Page */}
                      <button
                        onClick={() => handlePageChange(1)}
                        disabled={pagination.current_page === 1}
                        className="p-2 border border-gray-300 rounded disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white transition-colors"
                        title="Première page"
                      >
                        <ChevronsLeft className="w-4 h-4" />
                      </button>
                      
                      {/* Previous Page */}
                      <button
                        onClick={() => handlePageChange(pagination.current_page - 1)}
                        disabled={pagination.current_page === 1}
                        className="p-2 border border-gray-300 rounded disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white transition-colors"
                        title="Page précédente"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      
                      {/* Page Numbers */}
                      {(() => {
                        const pages = [];
                        const maxVisible = 5;
                        let start = Math.max(1, pagination.current_page - Math.floor(maxVisible / 2));
                        let end = Math.min(pagination.total_pages, start + maxVisible - 1);
                        
                        if (end - start + 1 < maxVisible) {
                          start = Math.max(1, end - maxVisible + 1);
                        }
                        
                        for (let i = start; i <= end; i++) {
                          pages.push(
                            <button
                              key={i}
                              onClick={() => handlePageChange(i)}
                              className={`min-w-[40px] px-3 py-2 border text-sm transition-colors ${
                                pagination.current_page === i
                                  ? 'bg-blue-600 text-white border-blue-600'
                                  : 'border-gray-300 hover:bg-gray-50'
                              }`}
                            >
                              {i}
                            </button>
                          );
                        }
                        
                        if (start > 1) {
                          pages.unshift(
                            <span key="start-ellipsis" className="px-2 text-gray-500">
                              ...
                            </span>
                          );
                        }
                        
                        if (end < pagination.total_pages) {
                          pages.push(
                            <span key="end-ellipsis" className="px-2 text-gray-500">
                              ...
                            </span>
                          );
                        }
                        
                        return pages;
                      })()}
                      
                      {/* Next Page */}
                      <button
                        onClick={() => handlePageChange(pagination.current_page + 1)}
                        disabled={pagination.current_page === pagination.total_pages}
                        className="p-2 border border-gray-300 rounded disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white transition-colors"
                        title="Page suivante"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                      
                      {/* Last Page */}
                      <button
                        onClick={() => handlePageChange(pagination.total_pages)}
                        disabled={pagination.current_page === pagination.total_pages}
                        className="p-2 border border-gray-300 rounded disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white transition-colors"
                        title="Dernière page"
                      >
                        <ChevronsRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>



      
{showReminderModal && selectedStage && (
  <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
    <div className="bg-white rounded-xl shadow-xl max-w-md w-full">
      {/* En-tête de la modal */}
      <div className="flex items-center justify-between p-6 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
            <Bell className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">
              Gérer les documents
            </h3>
            <p className="text-sm text-gray-600">
              {selectedStage.etudiant} - {selectedStage.matricule}
            </p>
          </div>
        </div>
        <button
          onClick={closeReminderModal}
          className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
      
      {/* Corps de la modal */}
      <div className="p-6">
        {/* Résumé de l'état des documents */}
        <div className="mb-6 p-4 bg-gray-50 rounded-lg">
          <h4 className="font-medium text-gray-900 mb-2">État des documents</h4>
          <div className="grid grid-cols-2 gap-4">
            <div className={`flex items-center gap-2 p-2 rounded ${selectedStage.has_convention ? 'bg-green-50' : 'bg-red-50'}`}>
              {selectedStage.has_convention ? (
                <CheckCircle className="w-5 h-5 text-green-600" />
              ) : (
                <XCircle className="w-5 h-5 text-red-600" />
              )}
              <div>
                <div className="font-medium">Convention</div>
                <div className="text-sm">{selectedStage.has_convention ? 'Soumise' : 'Manquante'}</div>
              </div>
            </div>
            <div className={`flex items-center gap-2 p-2 rounded ${selectedStage.has_attestation ? 'bg-green-50' : 'bg-red-50'}`}>
              {selectedStage.has_attestation ? (
                <CheckCircle className="w-5 h-5 text-green-600" />
              ) : (
                <XCircle className="w-5 h-5 text-red-600" />
              )}
              <div>
                <div className="font-medium">Attestation</div>
                <div className="text-sm">{selectedStage.has_attestation ? 'Soumise' : 'Manquante'}</div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Options de rappel selon les 4 cas */}
        <div className="space-y-4">
          {/* CAS 1: Les deux documents manquent */}
          {!selectedStage.has_convention && !selectedStage.has_attestation && (
            <>
              <div className="border border-orange-200 rounded-lg p-4 bg-orange-50">
                <div className="flex items-center gap-3 mb-3">
                  <AlertTriangle className="w-6 h-6 text-orange-600" />
                  <h4 className="font-semibold text-orange-900">Les deux documents manquent</h4>
                </div>
                <p className="text-sm text-orange-800 mb-4">
                  L'étudiant n'a soumis ni la convention ni l'attestation.
                </p>
                <div className="space-y-2">
                  <button
                    onClick={() => handleSendReminderFromModal('convention')}
                    disabled={sendingReminders[`${selectedStage.id}-convention`]}
                    className="w-full flex items-center justify-between p-3 bg-orange-100 hover:bg-orange-200 rounded-lg transition-colors disabled:opacity-50"
                  >
                    <div className="flex items-center gap-3">
                      <FileSignature className="w-5 h-5 text-orange-600" />
                      <div className="text-left">
                        <div className="font-medium">Rappel pour convention</div>
                        <div className="text-sm text-orange-700">Envoyer un email de rappel</div>
                      </div>
                    </div>
                    {sendingReminders[`${selectedStage.id}-convention`] ? (
                      <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-orange-600"></div>
                    ) : (
                      <Send className="w-4 h-4 text-orange-600" />
                    )}
                  </button>
                  
                  <button
                    onClick={() => handleSendReminderFromModal('attestation')}
                    disabled={sendingReminders[`${selectedStage.id}-attestation`]}
                    className="w-full flex items-center justify-between p-3 bg-red-100 hover:bg-red-200 rounded-lg transition-colors disabled:opacity-50"
                  >
                    <div className="flex items-center gap-3">
                      <FileCheck className="w-5 h-5 text-red-600" />
                      <div className="text-left">
                        <div className="font-medium">Rappel pour attestation</div>
                        <div className="text-sm text-red-700">Envoyer un email de rappel</div>
                      </div>
                    </div>
                    {sendingReminders[`${selectedStage.id}-attestation`] ? (
                      <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-red-600"></div>
                    ) : (
                      <Send className="w-4 h-4 text-red-600" />
                    )}
                  </button>
                </div>
              </div>
            </>
          )}
          
          {/* CAS 2: Convention manque, attestation soumise */}
          {!selectedStage.has_convention && selectedStage.has_attestation && (
            <div className="border border-orange-200 rounded-lg p-4 bg-orange-50">
              <div className="flex items-center gap-3 mb-3">
                <FileSignature className="w-6 h-6 text-orange-600" />
                <h4 className="font-semibold text-orange-900">Convention manquante</h4>
              </div>
              <p className="text-sm text-orange-800 mb-4">
                L'attestation est soumise, mais la convention manque.
              </p>
              <button
                onClick={() => handleSendReminderFromModal('convention')}
                disabled={sendingReminders[`${selectedStage.id}-convention`]}
                className="w-full flex items-center justify-between p-3 bg-orange-100 hover:bg-orange-200 rounded-lg transition-colors disabled:opacity-50"
              >
                <div className="flex items-center gap-3">
                  <FileSignature className="w-5 h-5 text-orange-600" />
                  <div className="text-left">
                    <div className="font-medium">Envoyer un rappel</div>
                    <div className="text-sm text-orange-700">Pour la convention manquante</div>
                  </div>
                </div>
                {sendingReminders[`${selectedStage.id}-convention`] ? (
                  <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-orange-600"></div>
                ) : (
                  <Send className="w-4 h-4 text-orange-600" />
                )}
              </button>
            </div>
          )}
          
          {/* CAS 3: Convention soumise, attestation manque */}
          {selectedStage.has_convention && !selectedStage.has_attestation && (
            <div className="border border-red-200 rounded-lg p-4 bg-red-50">
              <div className="flex items-center gap-3 mb-3">
                <FileCheck className="w-6 h-6 text-red-600" />
                <h4 className="font-semibold text-red-900">Attestation manquante</h4>
              </div>
              <p className="text-sm text-red-800 mb-4">
                La convention est soumise, mais l'attestation manque.
              </p>
              <button
                onClick={() => handleSendReminderFromModal('attestation')}
                disabled={sendingReminders[`${selectedStage.id}-attestation`]}
                className="w-full flex items-center justify-between p-3 bg-red-100 hover:bg-red-200 rounded-lg transition-colors disabled:opacity-50"
              >
                <div className="flex items-center gap-3">
                  <FileCheck className="w-5 h-5 text-red-600" />
                  <div className="text-left">
                    <div className="font-medium">Envoyer un rappel</div>
                    <div className="text-sm text-red-700">Pour l'attestation manquante</div>
                  </div>
                </div>
                {sendingReminders[`${selectedStage.id}-attestation`] ? (
                  <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-red-600"></div>
                ) : (
                  <Send className="w-4 h-4 text-red-600" />
                )}
              </button>
            </div>
          )}
          
          {/* CAS 4: Les deux documents sont soumis */}
          {selectedStage.has_convention && selectedStage.has_attestation && (
            <div className="border border-green-200 rounded-lg p-4 bg-green-50">
              <div className="flex items-center gap-3 mb-3">
                <CheckCircle className="w-6 h-6 text-green-600" />
                <h4 className="font-semibold text-green-900">Tous les documents sont soumis</h4>
              </div>
              <p className="text-sm text-green-800 mb-4">
                L'étudiant a soumis tous les documents requis. Aucun rappel nécessaire.
              </p>
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-white rounded-lg border border-green-200">
                  <div className="flex items-center gap-2 mb-1">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span className="font-medium">Convention</span>
                  </div>
                  <div className="text-sm text-green-700">Document soumis</div>
                </div>
                <div className="p-3 bg-white rounded-lg border border-green-200">
                  <div className="flex items-center gap-2 mb-1">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span className="font-medium">Attestation</span>
                  </div>
                  <div className="text-sm text-green-700">Document soumis</div>
                </div>
              </div>
            </div>
          )}
        </div>
        
       
      </div>
      
      {/* Pied de la modal */}
      <div className="bg-gray-50 px-6 py-4 rounded-b-xl border-t border-gray-200">
        <div className="flex justify-between gap-3">
          <button
            onClick={() => {
              // Télécharger tous les documents disponibles
              if (selectedStage.has_convention) {
                handleDownloadConvention(selectedStage);
              }
              if (selectedStage.has_attestation) {
                handleDownloadAttestation(selectedStage);
              }
            }}
            disabled={!selectedStage.has_convention && !selectedStage.has_attestation}
            className="px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50 flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            Télécharger documents
          </button>
          
          <div className="flex gap-3">
            <button
              onClick={closeReminderModal}
              className="px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Fermer
            </button>
            
            {/* Bouton pour envoyer tous les rappels (si plusieurs disponibles) */}
            {(!selectedStage.has_convention ) && 
             (!selectedStage.has_attestation ) && (
              <button
                onClick={async () => {
                  if (!selectedStage.has_convention && selectedStage.statut === 'En attente') {
                    await handleSendReminderFromModal('convention');
                  }
                  if (!selectedStage.has_attestation && selectedStage.statut === 'Terminé') {
                    await handleSendReminderFromModal('attestation');
                  }
                }}
                disabled={
                  (sendingReminders[`${selectedStage.id}-convention`] && !selectedStage.has_convention) ||
                  (sendingReminders[`${selectedStage.id}-attestation`] && !selectedStage.has_attestation)
                }
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2 disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
                Envoyer tous
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  </div>
)}
    </div>
  );
}