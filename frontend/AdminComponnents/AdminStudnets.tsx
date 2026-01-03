import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import apiService from './apiserver';
import type { Student, PaginatedResponse } from './types';
import {
  Search,
  Filter,
  Eye,
  Download,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Mail,
  Users,
  RefreshCw,
  Filter as FilterIcon,
  FileCheck,
  FileX,
  User,
  CheckCircle,
  AlertCircle,
  UserCheck,
  X,
  Building
} from 'lucide-react';

// Interface pour les options de filtre
interface FilterOptions {
  level: string;
  stage: string;
  search: string;
  page: number;
  specialite: string;
}

export default function AdminStudents() {
  const [studentsData, setStudentsData] = useState<PaginatedResponse<Student> | null>(null);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState<FilterOptions>({
    level: '',
    stage: '',
    search: '',
    specialite: '',
    page: 1
  });
  const [showFilters, setShowFilters] = useState(false);
  const [pageSize, setPageSize] = useState(10);
  
  // États pour la sélection multiple
  const [selectedStudents, setSelectedStudents] = useState<Set<string>>(new Set());
  const [selectAllOnPage, setSelectAllOnPage] = useState(false);
  
  // États pour la modale d'assignation
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [companyName, setCompanyName] = useState('');
  const [assignLoading, setAssignLoading] = useState(false);

  // Charger les étudiants avec debounce
  const fetchStudents = useCallback(async () => {
    try {
      setLoading(true);
      const data = await apiService.getStudents({
        page: filters.page,
        level: filters.level || undefined,
        stage: filters.stage || undefined,
        search: filters.search || undefined,
        page_size: pageSize,
        specialite: filters.specialite
      });
      
      setStudentsData(data);
    } catch (error) {
      console.error('Erreur lors du chargement des étudiants:', error);
    } finally {
      setLoading(false);
    }
  }, [filters, pageSize]);

  // Debounced search effect
  useEffect(() => {
    const timer = setTimeout(() => {
      fetchStudents();
    }, 300); // Debounce de 300ms

    return () => clearTimeout(timer);
  }, [filters, fetchStudents, pageSize]);

  // Réinitialiser la sélection quand la page change
  useEffect(() => {
    setSelectedStudents(new Set());
    setSelectAllOnPage(false);
  }, [filters.page, pageSize]);

  const handleView = (student: Student) => {
    console.log('Voir étudiant:', student);
  };

  const handleDownloadCV = (cvUrl: string) => {
    window.open(cvUrl, '_blank');
  };

  const handlePageChange = (page: number) => {
    setFilters(prev => ({ ...prev, page }));
  };

  const handleFilterChange = (key: keyof FilterOptions, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value, page: 1 }));
  };

  const handleResetFilters = () => {
    setFilters({
      level: '',
      stage: '',
      search: '',
      specialite: '',
      page: 1
    });
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchStudents();
  };

  // Gestion de la sélection multiple
  const toggleStudentSelection = (studentId: string, hasStage: boolean) => {
    if (hasStage) return; // Ne pas sélectionner si déjà en stage
    
    setSelectedStudents(prev => {
      const newSet = new Set(prev);
      if (newSet.has(studentId)) {
        newSet.delete(studentId);
      } else {
        newSet.add(studentId);
      }
      return newSet;
    });
  };

  const toggleSelectAllOnPage = () => {
    if (!studentsData?.results) return;
    
    const studentsOnPage = studentsData.results;
    const eligibleStudents = studentsOnPage.filter(s => !s.has_stage);
    
    if (selectAllOnPage) {
      // Désélectionner tous
      setSelectedStudents(prev => {
        const newSet = new Set(prev);
        eligibleStudents.forEach(s => newSet.delete(s.id));
        return newSet;
      });
    } else {
      // Sélectionner tous les éligibles
      setSelectedStudents(prev => {
        const newSet = new Set(prev);
        eligibleStudents.forEach(s => newSet.add(s.id));
        return newSet;
      });
    }
    
    setSelectAllOnPage(!selectAllOnPage);
  };

  // Ouvrir la modale d'assignation
  const openAssignModal = () => {
    if (selectedStudents.size === 0) return;
    setShowAssignModal(true);
    setCompanyName('');
  };

  // Fermer la modale
  const closeAssignModal = () => {
    setShowAssignModal(false);
    setCompanyName('');
  };

  // Assigner les étudiants en stage
  const assignToStage = async () => {
    if (selectedStudents.size === 0 || !companyName.trim()) return;
    
    try {
      setAssignLoading(true);
      
      // Préparer les données pour l'API
      const assignmentData = {
        studentIds: Array.from(selectedStudents),
        companyName: companyName.trim()
      };
      
      // Appeler l'API pour assigner les étudiants en stage avec le nom de l'entreprise
      await apiService.assignStudentsWithCompanyNameToStage(assignmentData);
      
      // Simuler un appel API (à remplacer par votre vraie API)
      console.log('Assignation en stage:', assignmentData);
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simulation
      
      // Rafraîchir la liste
      await fetchStudents();
      
      // Réinitialiser
      setSelectedStudents(new Set());
      setSelectAllOnPage(false);
      closeAssignModal();
      
      alert(`${selectedStudents.size} étudiant(s) assigné(s) en stage chez ${companyName}!`);
    } catch (error) {
      console.error('Erreur lors de l\'assignation en stage:', error);
      alert('Erreur lors de l\'assignation en stage');
    } finally {
      setAssignLoading(false);
    }
  };

  // Constantes et mémoïsation
  const levels = useMemo(() => ['L1', 'L2', 'L3'], []);
  const specialite = useMemo(() => ['DSI', 'RSS', 'DWM'], []);
  const stageStatuses = useMemo(() => [
    { value: 'true', label: 'En stage', icon: FileCheck },
    { value: 'false', label: 'Pas de stage', icon: FileX }
  ], []);

  const students = studentsData?.results || [];
  const pagination = studentsData?.pagination;
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  // Calcul des statistiques
  const stats = useMemo(() => {
    if (!studentsData) return null;
    
    const byLevel = students.reduce((acc, student) => {
      acc[student.niveau] = (acc[student.niveau] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    
    return {
      total: pagination?.count || 0,
      byLevel,
      onPage: students.length
    };
  }, [studentsData, students, pagination]);

  const fileInputRef = useRef(null);

  const handleClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = async (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedFile(file);
      console.log("Fichier sélectionné :", file.name);
      setUploading(true);
      try {
        const response = await apiService.uploadFileXl(file);
        console.log("Upload réussi :", response);
        alert("Fichier importé avec succès !");
        fetchStudents(); // Recharger les étudiants après l'import
      } catch (error) {
        console.error("Erreur lors de l'upload :", error);
        alert("Erreur lors de l'import du fichier !");
      } finally {
        setUploading(false);
      }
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
                  <Users className="w-8 h-8 mr-3 text-blue-600" />
                  Gestion des Étudiants
                </h1>
                <p className="text-gray-600">
                  Suivi des étudiants et de leur statut de stage
                </p>
              </div>
              <div className="mt-4 md:mt-0">


               <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
  <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-5 flex flex-col items-center justify-center text-center hover:shadow-lg transition-shadow duration-200">
    {/* Bouton de sélection */}
    <button
      type="button"
      onClick={handleClick}
      className={`w-full sm:w-auto bg-blue-500 text-white font-semibold px-5 py-2 rounded-lg shadow hover:bg-blue-600 disabled:bg-blue-300 disabled:cursor-not-allowed transition-colors duration-200`}
      disabled={uploading}
    >
      {uploading ? (
        <span className="flex items-center justify-center gap-2">
          <svg
            className="w-4 h-4 animate-spin text-white"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            ></circle>
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8v8H4z"
            ></path>
          </svg>
          Importation...
        </span>
      ) : (
        "Sélectionner un fichier"
      )}
    </button>

    {/* Input hidden */}
    <input
      type="file"
      ref={fileInputRef}
      onChange={handleFileChange}
      className="hidden"
      accept=".xls,.xlsx"
    />

    {/* Fichier sélectionné */}
    {selectedFile && (
      <p className="mt-3 text-sm text-gray-700 truncate w-full">
        Fichier sélectionné : <span className="font-medium">{selectedFile.name}</span>
      </p>
    )}
  </div>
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
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="text"
                      placeholder="Rechercher par nom, prénom ou email..."
                      value={filters.search}
                      onChange={(e) => handleFilterChange('search', e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all hover:border-gray-400"
                      disabled={loading}
                    />
                  </div>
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
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Niveau d'étude
                      </label>
                     <input
                        type="text"
                        value={filters.level}
                        onChange={(e) => handleFilterChange('level', e.target.value)}
                        className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none disabled:opacity-50"
                        placeholder="Entrez le niveau d'étude"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Par Spécialité
                      </label>
                      <input
                        type="text"
                        value={filters.specialite}
                        onChange={(e) => handleFilterChange('specialite', e.target.value)}
                        className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none disabled:opacity-50"
                        placeholder="Entrez la spécialité"
                      />
                      {/* <select 
                        value={filters.specialite}
                        onChange={(e) => handleFilterChange('specialite', e.target.value)}
                        className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none disabled:opacity-50"
                        disabled={loading}
                      >
                        <option value="">Toutes les spécialités</option>
                        {specialite.map((level) => (
                          <option key={level} value={level}>{level}</option>
                        ))}
                      </select> */}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Statut de stage
                      </label>
                      <select 
                        value={filters.stage}
                        onChange={(e) => handleFilterChange('stage', e.target.value)}
                        className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none disabled:opacity-50"
                        disabled={loading}
                      >
                        <option value="">Tous les statuts</option>
                        {stageStatuses.map((status) => (
                          <option key={status.value} value={String(status.value)}>{status.label}</option>
                        ))}
                      </select>
                    </div>

                    <div className="flex items-end">
                      <button
                        type="submit"
                        className="w-full md:w-auto flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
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

        {/* Tableau */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
            <div>
              <h2 className="font-bold text-gray-800">
                Liste des Étudiants ({students.length})
              </h2>
              {/* <p className="text-sm text-gray-500 mt-1">
                {selectedStudents.size > 0 && `${selectedStudents.size} sélectionné(s)`}
              </p> */}
            </div>

            {selectedStudents.size > 0 && (
              <div className="flex items-center gap-3">
                <button
                  onClick={openAssignModal}
                className="w-full md:w-auto flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <UserCheck className="w-4 h-4" />
                  Assigner au stage ({selectedStudents.size})
                </button>
             
                <button
                  onClick={() => setSelectedStudents(new Set())}
                  className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Annuler
                </button>
              </div>
            )}
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center py-16">
              <div className="relative mb-4">
                <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-blue-500"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <Users className="w-6 h-6 text-blue-500" />
                </div>
              </div>
              <p className="text-gray-600">Chargement des étudiants...</p>
            </div>
          ) : students.length === 0 ? (
            <div className="text-center py-16">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 mb-4">
                <User className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-700 mb-2">
                Aucun étudiant trouvé
              </h3>
              <p className="text-gray-500 max-w-md mx-auto mb-6">
                {filters.search || filters.level || filters.stage 
                  ? "Aucun résultat pour les critères sélectionnés"
                  : "Aucun étudiant dans la base de données"}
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
                        <div className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            checked={selectAllOnPage && students.some(s => !s.has_stage)}
                            onChange={toggleSelectAllOnPage}
                            className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                            disabled={students.every(s => s.has_stage)}
                            title={students.every(s => s.has_stage) 
                              ? "Tous les étudiants de cette page sont déjà en stage" 
                              : "Sélectionner tous les étudiants éligibles de cette page"}
                          />
                          Étudiant
                        </div>
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Niveau
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Spécialité
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Statut de stage
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {students.map((student) => {
                      const isSelected = selectedStudents.has(student.id);
                      const isInStage = student.has_stage;
                      
                      return (
                        <tr 
                          key={student.id} 
                          className={`
                      transition-colors 
                      ${isSelected ? 'bg-blue-50' : ''}
                      ${student.has_stage ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'hover:bg-gray-50'}
                    `}
                        >
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center gap-3">
                              <input
                                type="checkbox"
                                checked={isSelected}
                                onChange={() => toggleStudentSelection(student.id, isInStage)}
                                disabled={isInStage}
                                className={`h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 ${
                                  isInStage ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'
                                }`}
                                title={isInStage ? "Cet étudiant est déjà en stage" : "Sélectionner cet étudiant"}
                              />
                              <div>
                                <div className="text-sm font-medium text-gray-900">
                                  {student.nom_complet}
                                  {/* {isSelected && (
                                    <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-800">
                                      Sélectionné
                                    </span>
                                  )} */}
                                </div>
                                <div className="text-sm text-gray-500">
                                  {student.matricule || 'Sans matricule'}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">
                              {student.niveau}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className="px-2 py-1 text-xs font-medium rounded-full">
                              {student.idProgramme}
                            </span>
                          </td>
                          
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center gap-2">
                              {isInStage ? (
                                <>
                                  <CheckCircle className="w-4 h-4 text-green-600" />
                                  <span className="text-sm font-medium text-green-700">
                                    En Stage
                                  </span>
                                </>
                              ) : (
                                <>
                                  <AlertCircle className="w-4 h-4 text-gray-500" />
                                  <span className="text-sm font-medium text-gray-700">
                                    Pas En stage
                                  </span>
                                </>
                              )}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => handleView(student)}
                                className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
                                title="Voir détails"
                              >
                                <Eye className="w-5 h-5" />
                              </button>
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
                        sur {pagination.count} étudiants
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
                          <option value="2">2</option>
                          <option value="5">5</option>
                          <option value="10">10</option>
                          <option value="20">20</option>
                          <option value="50">50</option>
                        </select>
                      </div>
                      
                      {selectedStudents.size > 0 && (
                        <div className="text-sm text-blue-600 font-medium">
                          {selectedStudents.size} sélectionné(s)
                        </div>
                      )}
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

      {/* Modale d'assignation */}
      {showAssignModal && (
  <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
    <div className="bg-white rounded-xl shadow-lg w-full max-w-md animate-fadeIn">
      <div className="p-6">

        {/* En-tête */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-100 rounded-lg">
              <UserCheck className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900">Assigner au stage</h3>
              <p className="text-sm text-gray-600">{selectedStudents.size} étudiant(s) sélectionné(s)</p>
            </div>
          </div>
          <button onClick={closeAssignModal} className="p-2 text-gray-400 hover:text-gray-600 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Nom de l'entreprise */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-2">
            <Building className="w-4 h-4 text-gray-500" />
            Nom de l'entreprise
          </label>
          <input
            type="text"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            placeholder="Ex: Société ABC"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg text-gray-900 focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
            autoFocus
          />
        </div>

        {/* Étudiants sélectionnés */}
        <details className="mb-4 border-t border-gray-200 pt-2">
          <summary className="flex justify-between cursor-pointer text-sm font-medium text-gray-700">
            Voir les étudiants ({selectedStudents.size})
            <ChevronRight className="w-4 h-4 group-open:rotate-90 transition-transform" />
          </summary>
          <ul className="mt-2 max-h-40 overflow-y-auto text-sm space-y-2">
            {students.filter(s => selectedStudents.has(s.id)).map(student => (
              <li key={student.id} className="flex justify-between py-2 px-3 bg-gray-50 rounded">
                <span className="font-medium text-gray-700">{student.nom_complet}</span>
                <span className="text-xs text-gray-500">{student.niveau}</span>
              </li>
            ))}
          </ul>
        </details>

        {/* Boutons */}
        <div className="flex gap-3">
          <button
            onClick={closeAssignModal}
            disabled={assignLoading}
            className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Annuler
          </button>
          <button
            onClick={assignToStage}
            disabled={!companyName.trim() || assignLoading}
            className="w-full md:w-auto flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {assignLoading ? (
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
            ) : (
              <>
                <UserCheck className="w-4 h-4" />
                Confirmer
              </>
            )}
          </button>
        </div>

      </div>
    </div>
  </div>
)}

    </div>
  );
}