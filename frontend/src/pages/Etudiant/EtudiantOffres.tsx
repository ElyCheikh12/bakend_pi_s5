import React, { useState, useEffect } from 'react';
import { Building, Calendar, AlertCircle, Loader2 } from 'lucide-react';
import apiService from './apiServices';
import { OffreStage } from './types';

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

  // ------------------ ACTION POSTULER ------------------
  const handlePostuler = async (offreId: string) => {
    try {
      const res = await apiService.handlePostuler(offreId);
      alert(res.message || 'Postulation envoyée avec succès');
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
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">📋 Offres de Stages et Emplois</h1>
          <p className="text-gray-600">Découvrez les meilleures opportunités correspondant à votre profil</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        {/* Liste des offres */}
        {offres.length === 0 ? (
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 text-center">
            <AlertCircle className="w-12 h-12 text-blue-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Aucune offre trouvée</h3>
            <p className="text-gray-600 mb-4">Aucune offre n'est disponible pour le moment.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {offres.map(offre => (
              <div key={offre.id} className="bg-white rounded-xl shadow-sm border hover:shadow-md transition-shadow flex flex-col">
                <div className="p-5 flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">{offre.sujet_Stage}</h3>
                  <div className="flex items-center text-gray-600 mb-3">
                    <Building className="w-4 h-4 mr-2" />
                    <span className="text-sm">{offre.entreprise}</span>
                  </div>
                  <div className="flex items-center text-gray-700 mb-3">
                    <Calendar className="w-4 h-4 mr-2 text-gray-400" />
                    <span className="text-sm">{offre.duree || 'Non spécifié'}</span>
                  </div>
                  <p className="text-sm text-gray-600">{offre.description}</p>
                </div>
                <div className="border-t px-5 py-3 bg-gray-50 flex justify-between items-center">
                   <button
                    className="text-blue-600 hover:text-blue-800 font-medium text-sm"
                    onClick={() => handlePostuler(offre.id)}
                  >
                    Voir Détails
                  </button>
                  
                  {/* <button
                    className="text-blue-600 hover:text-blue-800 font-medium text-sm"
                    onClick={() => handlePostuler(offre.id)}
                  >
                    Postuler
                  </button> */}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center mt-6 gap-2">
            <button
              disabled={currentPage === 1}
              onClick={() => fetchOffres(currentPage - 1)}
              className="px-3 py-1 rounded bg-gray-200 hover:bg-gray-300 disabled:opacity-50"
            >
              Précédent
            </button>
            <span className="px-3 py-1">{currentPage} / {totalPages}</span>
            <button
              disabled={currentPage === totalPages}
              onClick={() => fetchOffres(currentPage + 1)}
              className="px-3 py-1 rounded bg-gray-200 hover:bg-gray-300 disabled:opacity-50"
            >
              Suivant
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default EtudiantOffres;
