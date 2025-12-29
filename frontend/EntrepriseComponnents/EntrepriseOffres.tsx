import React, { useState, useEffect, useMemo } from 'react';
import { 
  Plus, Edit2, Trash2, X, Save, Calendar, Award, 
  FileText, Search, Filter, Eye, ChevronDown, ChevronUp,
  ChevronLeft, ChevronRight, MoreVertical, CheckCircle,
  Clock, Users, SortAsc, SortDesc
} from 'lucide-react';
import { OffreStage, OffreStageForm } from './types';
import apiService from './apiService';
import EntrepriseStudentsOffre from './EntrepriseStudentsOffre';

const ITEMS_PER_PAGE = 10;
const COMPETENCES_MAX_DISPLAY = 3;

const EntrepriseOffres: React.FC = () => {
  const [offres, setOffres] = useState<OffreStage[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingOffre, setEditingOffre] = useState<OffreStage | null>(null);
  const [viewingCandidates, setViewingCandidates] = useState<string | null>(null);
  const [selectedOffre, setSelectedOffre] = useState<OffreStage | null>(null);
  
  // États pour les filtres
  const [filters, setFilters] = useState({
    search: '',
    level: '',
    status: 'active'
  });
  const [showFilters, setShowFilters] = useState(false);
  
  // États pour le tableau
  const [expandedRows, setExpandedRows] = useState<string[]>([]);
  const [sortConfig, setSortConfig] = useState<{
    key: keyof OffreStage;
    direction: 'asc' | 'desc';
  }>();

  // États pour la pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);

  const [formData, setFormData] = useState<OffreStageForm>({
    titre: '',
    description: '',
    duree: '',
    competencesRequises: [] as string[],
    niveauDemande: 'L1' as 'L1' | 'L2' | 'L3',
  });
  const [competenceInput, setCompetenceInput] = useState('');

  useEffect(() => {
    fetchOffres();
  }, [currentPage, sortConfig]);

  const fetchOffres = async (applyFilters = false) => {
    try {
      setLoading(true);
      let params: any = {
        page: currentPage,
        limit: ITEMS_PER_PAGE,
      };
      
      if (applyFilters || filters.search || filters.level || filters.status) {
        params = {
          ...params,
          search: filters.search || undefined,
          level: filters.level || undefined,
          status: filters.status || undefined,
        };
      }
      
      const response = await apiService.getOffers(params);
      console.log(response);
      setOffres(response);
      // setTotalPages(response.totalPages || 1);
      // setTotalItems(response.totalItems || response.length || 0);
    } catch (error) {
      console.error('Erreur lors du chargement des offres:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      let response;

      if (editingOffre) {
        response = await apiService.updateOffer(editingOffre.id);
      } else {
        response = await apiService.createOffer(formData);
      }

      if (response) {
        fetchOffres();
        handleCloseModal();
      }
    } catch (error) {
      console.error('Erreur lors de la sauvegarde:', error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer cette offre ?')) return;
    
    try {
      await apiService.deleteOffer(id);
      fetchOffres();
    } catch (error) {
      console.error('Erreur lors de la suppression:', error);
    }
  };

  const handleEdit = (offre: OffreStage) => {
    setEditingOffre(offre);
    setFormData({
      titre: offre.titre,
      description: offre.description,
      duree: offre.duree,
      competencesRequises: offre.competencesRequises,
      niveauDemande: offre.niveauDemande,
    });
    setShowModal(true);
  };

  const handleViewCandidates = (offre: OffreStage) => {
    setSelectedOffre(offre);
    setViewingCandidates(offre.id);
  };

  const handleBackToOffres = () => {
    setViewingCandidates(null);
    setSelectedOffre(null);
    fetchOffres();
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingOffre(null);
    setFormData({
      titre: '',
      description: '',
      duree: '',
      competencesRequises: [],
      niveauDemande: 'L1',
    });
    setCompetenceInput('');
  };

  const addCompetence = () => {
    if (competenceInput.trim() && !formData.competencesRequises.includes(competenceInput.trim())) {
      setFormData({
        ...formData,
        competencesRequises: [...formData.competencesRequises, competenceInput.trim()],
      });
      setCompetenceInput('');
    }
  };

  const removeCompetence = (competence: string) => {
    setFormData({
      ...formData,
      competencesRequises: formData.competencesRequises.filter(c => c !== competence),
    });
  };

  // Gestion des filtres
  const handleFilterChange = (key: keyof typeof filters, value: string) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const applyFilters = () => {
    setCurrentPage(1);
    fetchOffres(true);
    setShowFilters(false);
  };

  const resetFilters = () => {
    setFilters({
      search: '',
      level: '',
      status: 'active'
    });
    setCurrentPage(1);
    fetchOffres();
    setShowFilters(false);
  };



  // Tri des colonnes
  const handleSort = (key: keyof OffreStage) => {
    setSortConfig(prev => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  // Pagination
  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getPageNumbers = () => {
    const pages = [];
    const maxVisiblePages = 5;
    
    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);
      
      pages.push(1);
      if (start > 2) pages.push('...');
      for (let i = start; i <= end; i++) pages.push(i);
      if (end < totalPages - 1) pages.push('...');
      pages.push(totalPages);
    }
    
    return pages;
  };

  // Si on est en mode visualisation des candidats
  if (viewingCandidates && selectedOffre) {
    return (
      <div className="fixed inset-0 bg-white z-50 overflow-y-auto">
        <EntrepriseStudentsOffre
          offreId={viewingCandidates}
          onBack={handleBackToOffres}
        />
      </div>
    );
  }

  

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8 gap-6">
        <div className="flex-1">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Offres de Stage</h1>
          <p className="text-gray-600 mt-2">
            {totalItems} offre(s) publiée(s)
            {filters.search && ` • "${filters.search}"`}
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
          {/* Barre de recherche */}
          <div className="relative flex-grow lg:flex-grow-0">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              value={filters.search}
              onChange={(e) => handleFilterChange('search', e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && applyFilters()}
              placeholder="Rechercher une offre..."
              className="pl-10 pr-4 py-2.5 w-full lg:w-72 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
            />
          </div>
          
          {/* Bouton Filtres */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center justify-center space-x-2 px-4 py-2.5 rounded-lg transition-all ${
              showFilters || filters.level || filters.status !== 'active'
                ? 'bg-blue-50 text-blue-600 border border-blue-200'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            <Filter className="h-5 w-5" />
            <span className="hidden sm:inline">Filtres</span>
          </button>
          
          {/* Bouton Nouvelle Offre */}
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center justify-center space-x-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-5 py-2.5 rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-200 shadow-sm hover:shadow-md"
          >
            <Plus className="h-5 w-5" />
            <span className="font-medium">Nouvelle Offre</span>
          </button>
        </div>
      </div>

      {/* Panneau de filtres */}
      {showFilters && (
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 mb-6 animate-slideDown">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2.5">
                Niveau demandé
              </label>
              <select
                value={filters.level}
                onChange={(e) => handleFilterChange('level', e.target.value)}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
              >
                <option value="">Tous les niveaux</option>
                <option value="L1">L1 - Première année</option>
                <option value="L2">L2 - Deuxième année</option>
                <option value="L3">L3 - Troisième année</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2.5">
                Statut de l'offre
              </label>
              <select
                value={filters.status}
                onChange={(e) => handleFilterChange('status', e.target.value)}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="draft">Brouillon</option>
                <option value="closed">Clôturée</option>
              </select>
            </div>
            
            <div className="flex items-end space-x-3">
              <button
                onClick={applyFilters}
                className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-5 py-2.5 rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-200 font-medium"
              >
                Appliquer les filtres
              </button>
              <button
                onClick={resetFilters}
                className="flex-1 bg-gray-100 text-gray-700 px-5 py-2.5 rounded-lg hover:bg-gray-200 transition-all duration-200 border border-gray-300 font-medium"
              >
                Réinitialiser
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Tableau des offres */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden mb-8">
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : offres.length === 0 ? (
          <div className="text-center py-12">
            <FileText className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-700 mb-2">Aucune offre trouvée</h3>
            <p className="text-gray-500 mb-6">
              {filters.search || filters.level || filters.status !== 'active' 
                ? "Aucune offre ne correspond à vos critères de recherche" 
                : "Commencez par créer votre première offre de stage"}
            </p>
            <button
              onClick={() => setShowModal(true)}
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-200 shadow-sm hover:shadow-md"
            >
              <Plus className="h-5 w-5" />
              <span>Créer une offre</span>
            </button>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th 
                      scope="col" 
                      className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider cursor-pointer group"
                      onClick={() => handleSort('titre')}
                    >
                      <div className="flex items-center">
                        <span>Titre</span>
                      </div>
                    </th>
                    <th 
                      scope="col" 
                      className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider cursor-pointer group"
                      onClick={() => handleSort('duree')}
                    >
                      <div className="flex items-center">
                        <span>Durée</span>
                      </div>
                    </th>
                    <th 
                      scope="col" 
                      className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider cursor-pointer group"
                      onClick={() => handleSort('niveauDemande')}
                    >
                      <div className="flex items-center">
                        <span>Niveau</span>
                      </div>
                    </th>
                    <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Compétences
                    </th>
                    <th 
                      scope="col" 
                      className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider cursor-pointer group"
                      // onClick={() => handleSort('candidaturesCount')}
                    >
                      <div className="flex items-center">
                        <span>Candidatures</span>
                        {/* {renderSortIcon('candidaturesCount')} */}
                      </div>
                    </th>
                    <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {offres.map((offre) => (
                    <React.Fragment key={offre.id}>
                      <tr className="hover:bg-gray-50 transition-colors duration-150">
                        <td className="px-6 py-5">
                          <div className="min-w-0">
                            <div 
                              className="text-sm font-semibold text-gray-900 hover:text-blue-600 cursor-pointer truncate max-w-xs"
                              onClick={() => 
                                   {}                              }
                            >
                              {offre.titre}
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-5">
                          <div className="flex items-center text-sm text-gray-900">
                            <span className="font-medium">{offre.duree}</span>
                          </div>
                        </td>
                        <td className="px-6 py-5">
                          <div className="flex items-center">
                            <span className={`px-2.5 py-1 text-xs font-semibold rounded-full `}
                            >
                              {offre.niveauDemande}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-5">
                          <div className="flex flex-wrap gap-1.5">
                            {offre.competencesRequises.slice(0, COMPETENCES_MAX_DISPLAY).map((comp, idx) => (
                              <span
                                key={idx}
                                className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800 border border-gray-200"
                              >
                                {comp}
                              </span>
                            ))}
                            {offre.competencesRequises.length > COMPETENCES_MAX_DISPLAY && (
                              <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-gray-50 text-gray-600 border border-gray-200">
                                +{offre.competencesRequises.length - COMPETENCES_MAX_DISPLAY}
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="px-6 py-5">
                          <div className="flex items-center">
                            <Users className="h-4 w-4 mr-2 text-gray-400" />
                            {/* <span className={`text-sm font-semibold ${
                              // (offre.candidaturesCount || 0) > 0 ? 'text-blue-600' : 'text-gray-500'
                            }`}>
                              {/* {offre.candidaturesCount || 0} */}
                            {/* </span> */} 
                          </div>
                        </td>
                        <td className="px-6 py-5">
                          <div className="flex items-center space-x-1">
                            <button
                              onClick={() => handleViewCandidates(offre)}
                              // disabled={!(offre.candidaturesCount || 0) > 0}
                              // className={`p-2 rounded-lg transition-all duration-200 ${
                              //   // (offre.candidaturesCount || 0) > 0
                              //     ? 'text-blue-600 hover:bg-blue-50 hover:text-blue-700'
                              //     : 'text-gray-400 cursor-not-allowed'
                              // }`}
                              title="Voir les candidatures"
                            >
                              <Eye className="h-5 w-5" />
                            </button>
                            <button
                              onClick={() => handleEdit(offre)}
                              className="p-2 text-green-600 hover:bg-green-50 hover:text-green-700 rounded-lg transition-all duration-200"
                              title="Modifier"
                            >
                              <Edit2 className="h-5 w-5" />
                            </button>
                            <button
                              onClick={() => handleDelete(offre.id)}
                              className="p-2 text-red-600 hover:bg-red-50 hover:text-red-700 rounded-lg transition-all duration-200"
                              title="Supprimer"
                            >
                              <Trash2 className="h-5 w-5" />
                            </button>
                            {/* <button
                              onClick={() => toggleRowExpansion(offre.id)}
                              className="p-2 text-gray-600 hover:bg-gray-100 hover:text-gray-800 rounded-lg transition-all duration-200"
                              title={expandedRows.includes(offre.id) ? "Réduire" : "Développer"}
                            >
                              {expandedRows.includes(offre.id) ? (
                                <ChevronUp className="h-5 w-5" />
                              ) : (
                                <ChevronDown className="h-5 w-5" />
                              )}
                            </button> */}
                          </div>
                        </td>
                      </tr>
                      
                     
                    </React.Fragment>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {totalPages >= 1 && (
              <div className="border-t border-gray-200 px-6 py-4">
                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-700">
               
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => handlePageChange(currentPage - 1)}
                      disabled={currentPage === 1}
                      className="p-2 rounded-lg border border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    
                    <div className="flex items-center space-x-1">
                      {getPageNumbers().map((page, idx) => (
                        <button
                          key={idx}
                          onClick={() => typeof page === 'number' && handlePageChange(page)}
                          disabled={page === '...'}
                          className={`min-w-[40px] h-10 flex items-center justify-center rounded-lg border transition-all ${
                            currentPage === page
                              ? 'bg-blue-600 text-white border-blue-600'
                              : page === '...'
                              ? 'border-transparent'
                              : 'border-gray-300 hover:bg-gray-50 text-gray-700'
                          }`}
                        >
                          {page === '...' ? '...' : page}
                        </button>
                      ))}
                    </div>
                    
                    <button
                      onClick={() => handlePageChange(currentPage + 1)}
                      disabled={currentPage === totalPages}
                      className="p-2 rounded-lg border border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* Modal Créer/Éditer */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 animate-fadeIn">
          <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="p-6 md:p-8">
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    {editingOffre ? 'Modifier l\'offre' : 'Nouvelle offre de stage'}
                  </h2>
                  <p className="text-gray-600 mt-1">
                    {editingOffre ? 'Modifiez les détails de votre offre' : 'Remplissez les détails de votre nouvelle offre de stage'}
                  </p>
                </div>
                <button
                  onClick={handleCloseModal}
                  className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
                  aria-label="Fermer"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                      Titre de l'offre *
                    </label>
                    <input
                      type="text"
                      value={formData.titre}
                      onChange={(e) => setFormData({ ...formData, titre: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                      required
                      maxLength={100}
                      placeholder="Ex: Stage Développeur Frontend React"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                      Description détaillée *
                    </label>
                    <textarea
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      rows={5}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                      required
                      maxLength={2000}
                      placeholder="Décrivez les missions principales, les responsabilités, les technologies utilisées, et ce que le stagiaire apprendra..."
                    />
                    <div className="text-xs text-gray-500 mt-2">
                      {formData.description.length}/2000 caractères
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                      Durée *
                    </label>
                    <input
                      type="text"
                      value={formData.duree}
                      onChange={(e) => setFormData({ ...formData, duree: e.target.value })}
                      placeholder="Ex: 3 mois (juillet à septembre)"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                      Niveau demandé *
                    </label>
                    <select
                      value={formData.niveauDemande}
                      onChange={(e) => setFormData({ ...formData, niveauDemande: e.target.value as 'L1' | 'L2' | 'L3' })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                    >
                      <option value="L1">L1 - Première année</option>
                      <option value="L2">L2 - Deuxième année</option>
                      <option value="L3">L3 - Troisième année</option>
                    </select>
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                      Compétences requises
                      <span className="text-gray-500 font-normal ml-1">(appuyez sur Entrée pour ajouter)</span>
                    </label>
                    <div className="flex gap-3 mb-4">
                      <input
                        type="text"
                        value={competenceInput}
                        onChange={(e) => setCompetenceInput(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addCompetence())}
                        placeholder="Ex: React, TypeScript, Git, UI/UX..."
                        className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                      />
                      <button
                        type="button"
                        onClick={addCompetence}
                        className="px-6 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-200 shadow-sm"
                        aria-label="Ajouter compétence"
                      >
                        <Plus className="h-5 w-5" />
                      </button>
                    </div>
                    {formData.competencesRequises.length > 0 && (
                      <div className="flex flex-wrap gap-2 p-4 bg-gray-50 rounded-xl border border-gray-200">
                        {formData.competencesRequises.map((comp, idx) => (
                          <span
                            key={idx}
                            className="flex items-center space-x-2 px-4 py-2.5 bg-white text-gray-800 text-sm font-medium rounded-lg border border-gray-300 shadow-sm"
                          >
                            <span>{comp}</span>
                            <button
                              type="button"
                              onClick={() => removeCompetence(comp)}
                              className="hover:bg-gray-100 rounded-full p-1 transition-colors"
                              aria-label={`Supprimer ${comp}`}
                            >
                              <X className="h-3 w-3" />
                            </button>
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row justify-end space-y-3 sm:space-y-0 sm:space-x-4 pt-6 border-t border-gray-200">
                  <button
                    type="button"
                    onClick={handleCloseModal}
                    className="px-8 py-3.5 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-all duration-200 font-medium border border-gray-300"
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    className="px-8 py-3.5 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-200 font-medium shadow-sm hover:shadow-md"
                  >
                    <div className="flex items-center space-x-2">
                      <Save className="h-5 w-5" />
                      <span>{editingOffre ? 'Mettre à jour l\'offre' : 'Créer l\'offre'}</span>
                    </div>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EntrepriseOffres;