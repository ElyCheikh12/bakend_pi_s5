import React, { useState, useEffect, useMemo } from 'react';
import { Building, Calendar, AlertCircle, Loader2, Search, Filter, X, CheckCircle, DollarSign, MapPin, Briefcase } from 'lucide-react';
import apiService from './apiServices';
import { OffreStage } from './types';
import { Button, Card, Badge } from './SharedUI';

interface PaginatedResponse {
  count: number;
  current_page: number;
  next: string | null;
  previous: string | null;
  page_size: number;
  total_pages: number;
  results: OffreStage[];
}

const EtudiantOffres: React.FC = () => {
  const [offres, setOffres] = useState<OffreStage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  
  // États pour les filtres
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedNiveau, setSelectedNiveau] = useState<string>('');
  const [selectedDomaine, setSelectedDomaine] = useState<string>('');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedOffre, setSelectedOffre] = useState<OffreStage | null>(null);

  // ------------------ FETCH OFFRES ------------------
  const fetchOffres = async (page = 1) => {
    try {
      setLoading(true);
      const res = await apiService.getOffers(page);
      setOffres(res.results);
      setCurrentPage(res.pagination.current_page);
      setTotalPages(res.pagination.total_pages);
      setError(null);
    } catch (err) {
      console.error(err);
      setError('Erreur lors du chargement des offres');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOffres();
  }, []);

  // ------------------ FILTRES ------------------
  const domaines = useMemo(() => {
    const domainesSet = new Set<string>();
    offres.forEach(offre => {
      // Si technologie contient des domaines, les extraire
      if (offre.technologie && Array.isArray(offre.technologie)) {
        offre.technologie.forEach(tech => domainesSet.add(tech));
      }
    });
    return Array.from(domainesSet).sort();
  }, [offres]);

  const filteredOffres = useMemo(() => {
    return offres.filter(offre => {
      const matchesSearch = !searchQuery || 
        offre.sujet_Stage.toLowerCase().includes(searchQuery.toLowerCase()) ||
        offre.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        offre.entreprise?.toString().toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesNiveau = !selectedNiveau || offre.niveauDemande === selectedNiveau;
      
      const matchesDomaine = !selectedDomaine || 
        (offre.technologie && Array.isArray(offre.technologie) && 
         offre.technologie.includes(selectedDomaine));
      
      return matchesSearch && matchesNiveau && matchesDomaine;
    });
  }, [offres, searchQuery, selectedNiveau, selectedDomaine]);

  // ------------------ ACTION POSTULER ------------------
  const handlePostuler = async (offreId: string) => {
    if (!confirm('Êtes-vous sûr de vouloir postuler à cette offre ?')) {
      return;
    }
    
    try {
      const res = await apiService.handlePostuler(offreId);
      alert(res.message || 'Postulation envoyée avec succès !');
      // Recharger les offres pour mettre à jour le statut
      fetchOffres(currentPage);
    } catch (error: any) {
      console.error(error);
      alert(error?.response?.data?.message || 'Erreur lors de la postulation');
    }
  };

  // ------------------ RENDU ------------------
  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
        <Loader2 className="w-12 h-12 text-blue-600 animate-spin mb-4" />
        <p className="text-gray-600">Chargement des offres...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4 flex items-center">
          <AlertCircle className="w-5 h-5 text-red-500 mr-2" />
          <p className="text-red-700">{error}</p>
        </div>
        <button
          onClick={() => fetchOffres(currentPage)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          Réessayer
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-12">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">📋 Offres de Stages</h1>
          <p className="text-slate-600">Découvrez les meilleures opportunités correspondant à votre profil</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
        {/* Barre de recherche et filtres */}
        <Card>
          <div className="space-y-4">
            {/* Barre de recherche */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Rechercher par sujet, entreprise, description..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
              />
            </div>

            {/* Bouton filtres */}
            <div className="flex items-center justify-between">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
              >
                <Filter size={18} />
                Filtres
                {(selectedNiveau || selectedDomaine) && (
                  <span className="px-2 py-0.5 bg-indigo-600 text-white text-xs rounded-full">
                    {(selectedNiveau ? 1 : 0) + (selectedDomaine ? 1 : 0)}
                  </span>
                )}
              </button>

              {(selectedNiveau || selectedDomaine) && (
                <button
                  onClick={() => {
                    setSelectedNiveau('');
                    setSelectedDomaine('');
                  }}
                  className="flex items-center gap-1 text-sm text-slate-600 hover:text-slate-800"
                >
                  <X size={16} />
                  Réinitialiser les filtres
                </button>
              )}
            </div>

            {/* Panneau de filtres */}
            {showFilters && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-slate-200">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Niveau demandé
                  </label>
                  <select
                    value={selectedNiveau}
                    onChange={(e) => setSelectedNiveau(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                  >
                    <option value="">Tous les niveaux</option>
                    <option value="L1">L1</option>
                    <option value="L2">L2</option>
                    <option value="L3">L3</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Domaine / Technologie
                  </label>
                  <select
                    value={selectedDomaine}
                    onChange={(e) => setSelectedDomaine(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                  >
                    <option value="">Tous les domaines</option>
                    {domaines.map(domaine => (
                      <option key={domaine} value={domaine}>{domaine}</option>
                    ))}
                  </select>
                </div>
              </div>
            )}
          </div>
        </Card>

        {/* Résultats */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <p className="text-slate-600">
              {filteredOffres.length} offre{filteredOffres.length > 1 ? 's' : ''} trouvée{filteredOffres.length > 1 ? 's' : ''}
            </p>
          </div>

          {/* Liste des offres */}
          {filteredOffres.length === 0 ? (
            <Card>
              <div className="text-center py-12">
                <AlertCircle className="w-16 h-16 text-slate-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-slate-900 mb-2">Aucune offre trouvée</h3>
                <p className="text-slate-600 mb-4">
                  {offres.length === 0 
                    ? "Aucune offre n'est disponible pour le moment."
                    : "Aucune offre ne correspond à vos critères de recherche."}
                </p>
                {(selectedNiveau || selectedDomaine || searchQuery) && (
                  <Button
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedNiveau('');
                      setSelectedDomaine('');
                    }}
                    variant="outline"
                  >
                    Réinitialiser les filtres
                  </Button>
                )}
              </div>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredOffres.map(offre => (
                <div key={offre.id} onClick={() => setSelectedOffre(offre)} className="cursor-pointer">
                  <Card className="hover:shadow-lg transition-shadow">
                    <div className="space-y-4">
                      <div>
                        <h3 className="text-lg font-bold text-slate-900 mb-2 line-clamp-2">{offre.sujet_Stage}</h3>
                      <div className="flex items-center text-slate-600 mb-2">
                        <Building className="w-4 h-4 mr-2 text-slate-400" />
                        <span className="text-sm">{offre.entreprise || 'Non spécifié'}</span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center text-slate-600 text-sm">
                        <Calendar className="w-4 h-4 mr-2 text-slate-400" />
                        <span>{offre.duree || 'Non spécifié'}</span>
                      </div>
                      
                      {offre.technologie && Array.isArray(offre.technologie) && offre.technologie.length > 0 && (
                        <div className="flex flex-wrap gap-1">
                          {offre.technologie.slice(0, 3).map((tech, idx) => (
                            <Badge key={idx} color="blue">{tech}</Badge>
                          ))}
                          {offre.technologie.length > 3 && (
                            <Badge color="slate">+{offre.technologie.length - 3}</Badge>
                          )}
                        </div>
                      )}
                    </div>

                    <p className="text-sm text-slate-600 line-clamp-3">{offre.description}</p>

                    <div className="pt-4 border-t border-slate-200">
                      <Button
                        onClick={(e) => {
                          e.stopPropagation();
                          handlePostuler(offre.id!);
                        }}
                        variant="primary"
                        className="w-full"
                      >
                        <Briefcase size={16} />
                        Postuler
                      </Button>
                    </div>
                  </div>
                  </Card>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-2">
            <Button
              onClick={() => fetchOffres(currentPage - 1)}
              disabled={currentPage === 1}
              variant="outline"
            >
              Précédent
            </Button>
            <span className="px-4 py-2 text-sm text-slate-600">
              Page {currentPage} / {totalPages}
            </span>
            <Button
              onClick={() => fetchOffres(currentPage + 1)}
              disabled={currentPage === totalPages}
              variant="outline"
            >
              Suivant
            </Button>
          </div>
        )}
      </div>

      {/* Modal de détails */}
      {selectedOffre && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={() => setSelectedOffre(null)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-slate-900">Détails de l'offre</h2>
              <button
                onClick={() => setSelectedOffre(null)}
                className="p-2 hover:bg-slate-100 rounded-full transition-colors"
              >
                <X size={20} className="text-slate-600" />
              </button>
            </div>
            <div className="p-6 space-y-6">
              <div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{selectedOffre.sujet_Stage}</h3>
                <div className="flex items-center text-slate-600 mb-4">
                  <Building className="w-5 h-5 mr-2 text-slate-400" />
                  <span>{selectedOffre.entreprise || 'Non spécifié'}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center text-slate-600">
                  <Calendar className="w-5 h-5 mr-2 text-slate-400" />
                  <span className="text-sm">{selectedOffre.duree || 'Non spécifié'}</span>
                </div>
                <div className="flex items-center text-slate-600">
                  <Briefcase className="w-5 h-5 mr-2 text-slate-400" />
                  <span className="text-sm">Niveau {selectedOffre.niveauDemande}</span>
                </div>
              </div>

              {selectedOffre.technologie && Array.isArray(selectedOffre.technologie) && selectedOffre.technologie.length > 0 && (
                <div>
                  <h4 className="text-sm font-semibold text-slate-700 mb-2">Technologies requises</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedOffre.technologie.map((tech, idx) => (
                      <Badge key={idx} color="blue">{tech}</Badge>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <h4 className="text-sm font-semibold text-slate-700 mb-2">Description</h4>
                <p className="text-slate-600 whitespace-pre-wrap">{selectedOffre.description}</p>
              </div>

              <div className="pt-4 border-t border-slate-200">
                <Button
                  onClick={() => {
                    handlePostuler(selectedOffre.id!);
                    setSelectedOffre(null);
                  }}
                  variant="primary"
                  className="w-full"
                >
                  <CheckCircle size={18} />
                  Postuler à cette offre
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EtudiantOffres;
