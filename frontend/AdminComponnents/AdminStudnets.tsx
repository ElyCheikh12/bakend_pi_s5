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
  User
} from 'lucide-react';

// Interface pour les options de filtre
interface FilterOptions {
  level: string;
  stage: string;
  search: string;
  page: number;
  specialite:string;
}

export default function AdminStudents() {
  const [studentsData, setStudentsData] = useState<PaginatedResponse<Student> | null>(null);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState<FilterOptions>({
    level: '',
    stage: '',
    search: '',
    specialite:'',
    page: 1
  });
  const [showFilters, setShowFilters] = useState(false);
  const [pageSize, setPageSize] = useState(10);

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
        specialite:filters.specialite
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

  const handleView = (student: Student) => {
    // Implémentez la logique de visualisation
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
      specialite:'',
      page: 1
    });
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchStudents();
  };

  // Constantes et mémoïsation
  const levels = useMemo(() => ['L1', 'L2', 'L3'], []);
  const specialite = useMemo(() => ['DSI', 'RSS', 'DWM'], []);
  const stageStatuses = useMemo(() => [
    { value: 'En stage', label: 'En stage', icon: FileCheck },
    { value: 'Pas de stage', label: 'Pas de stage', icon: FileX }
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
    
    // const withStage = students.filter(s => s.stage_status === 'En stage').length;
    
    return {
      total: pagination?.count || 0,
      byLevel,
      // withStage,
      onPage: students.length
    };
  }, [studentsData, students, pagination]);

   const fileInputRef = useRef(null);

  const handleClick = () => {
    fileInputRef.current.click(); // Ouvre la fenêtre de sélection de fichier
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
                 <div className="grid grid-cols-3 gap-3">
      <div className="bg-blue-50 rounded-lg p-3 flex flex-col items-center justify-center">
        <button
          type="button"
          onClick={handleClick}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
          disabled={uploading}
        >
          {uploading ? "Importation..." : "Sélectionner un fichier"}
        </button>
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
          accept=".xls,.xlsx" // facultatif : pour limiter aux fichiers Excel
        />
        {selectedFile && (
          <p className="mt-2 text-sm text-gray-700">
            Fichier sélectionné : {selectedFile.name}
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
                      <select 
                        value={filters.level}
                        onChange={(e) => handleFilterChange('level', e.target.value)}
                        className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none disabled:opacity-50"
                        disabled={loading}
                      >
                        <option value="">Tous les niveaux</option>
                        {levels.map((level) => (
                          <option key={level} value={level}>{level}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Par Specialite
                      </label>
                      <select 
                        value={filters.specialite}
                        onChange={(e) => handleFilterChange('specialite', e.target.value)}
                        className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none disabled:opacity-50"
                        disabled={loading}
                      >
                        <option value="">Tous les niveaux</option>
                        {specialite.map((level) => (
                          <option key={level} value={level}>{level}</option>
                        ))}
                      </select>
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
                          <option key={status.value} value={status.value}>{status.label}</option>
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
                        Étudiant
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Niveau
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Specialite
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
                      return (
                        <tr 
                          key={student.id} 
                          className="hover:bg-gray-50 transition-colors"
                        >
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <div>
                                <div className="text-sm font-medium text-gray-900">
                                  {student.nom_complet}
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
                            <span className="px-2 py-1 text-xs font-medium   rounded-full">
                              {student.idProgramme}
                            </span>
                          </td>
                          
                         
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                             
                              <span className={`text-sm font-medium ${
                                student.has_stage ? 'text-green-700' : 'text-gray-700'
                              }`}>
                                {student.has_stage ? 'En Stage' : 'Pas En stage'}
                              </span>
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
                        
                          <option value="5">5</option>
                           <option value="2">2</option>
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
    </div>
  );
}