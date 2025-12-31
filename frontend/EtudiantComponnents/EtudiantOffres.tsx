import React, { useState, useEffect } from 'react';
import {
  Search,
  Building,
  MapPin,
  Calendar,
  DollarSign,
  Bookmark,
  BookmarkCheck,
  Share2,
  Filter,
  X,
  Briefcase,
  Clock,
  AlertCircle,
  Loader2,
  Send,
} from 'lucide-react';
import apiService from './apiServices';
import { OffreStage } from './types';

// Types pour les offres
// interface Offre {
//   id: string;
//   titre: string;
//   entreprise: string;
//   lieu: string;
//   typeContrat: string;
//   duree: string;
//   datePublication: string;
//   salaire?: string;
//   description: string;
//   competencesRequises: string[];
//   domaine: string;
//   estFavori: boolean;
// }

const EtudiantOffres: React.FC = () => {
  const [offres, setOffres] = useState<OffreStage[]>([]);
//   const [offresFiltrees, setOffresFiltrees] = useState<Offre[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [domaineFiltre, setDomaineFiltre] = useState<string>('tous');
  const [typeContratFiltre, setTypeContratFiltre] = useState<string>('tous');
  const [page, setPage] = useState(1);
//   const [offreSelectionnee, setOffreSelectionnee] = useState<Offre | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const offresParPage = 6;
  const domaines = [
    'Développement Web',
    'Data Science',
    'Cybersécurité',
    'Mobile',
    'DevOps',
    'Cloud Computing',
    'IA/ML',
    'Design UX/UI'
  ];

  const typesContrat = [
    'Stage',
    'Alternance',
    'CDD',
    'CDI',
    'Freelance'
  ];

  // Données de démo
  useEffect(() => {
    const fetchOffres = async () => {
      try {
        setLoading(true);
        const res= await apiService.getOffers();
        setOffres(res);
        await new Promise(resolve => setTimeout(resolve, 1000));
        
      

        // setOffres(offresDemo);
        // setOffresFiltrees(offresDemo);
        setError(null);
      } catch (err) {
        setError('Erreur lors du chargement des offres');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchOffres();
  }, []);

  // Filtrage des offres
  useEffect(() => {
    let result = offres;

    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(offre =>
        offre.titre.toLowerCase().includes(term) ||
        // offre.entreprise.toLowerCase().includes(term) ||
        offre.description.toLowerCase().includes(term) ||
        offre.competencesRequises.some(comp => comp.toLowerCase().includes(term))
      );
    }

    if (domaineFiltre !== 'tous') {
    //   result = result.filter(offre => offre.domaine === domaineFiltre);
    }

    if (typeContratFiltre !== 'tous') {
    //   result = result.filter(offre => offre.typeContrat === typeContratFiltre);
    }

    // setOffresFiltrees(result);
    setPage(1); // Reset à la première page après filtrage
  }, [searchTerm, domaineFiltre, typeContratFiltre, offres]);



  const handleCloseDialog = () => {
    setDialogOpen(false);
    // setOffreSelectionnee(null);
  };

 const handlePostuler = async (offreId: string) => {
  try {
    const res = await apiService.handlePostuler(offreId);

    alert(res.message || "Postulation envoyée avec succès");
  } catch (error: any) {
    console.error(error);

    alert(
      error?.response?.data?.message ||
      "Erreur lors de la postulation"
    );
  }
};




  const indexDerniereOffre = page * offresParPage;
  const indexPremiereOffre = indexDerniereOffre - offresParPage;

  const resetFiltres = () => {
    setSearchTerm('');
    setDomaineFiltre('tous');
    setTypeContratFiltre('tous');
    setShowMobileFilters(false);
  };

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
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
          <div className="flex items-center">
            <AlertCircle className="w-5 h-5 text-red-500 mr-2" />
            <p className="text-red-700">{error}</p>
          </div>
        </div>
        <button
          onClick={() => window.location.reload()}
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
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            📋 Offres de Stages et Emplois
          </h1>
          <p className="text-gray-600">
            Découvrez les meilleures opportunités correspondant à votre profil
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        {/* Barre de recherche et filtres */}
       
        </div>

       

        {/* Liste des offres */}
        {offres.length === 0 ? (
  <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 text-center">
    <AlertCircle className="w-12 h-12 text-blue-400 mx-auto mb-4" />
    <h3 className="text-lg font-semibold text-gray-900 mb-2">
      Aucune offre trouvée
    </h3>
    <p className="text-gray-600 mb-4">
      Aucune offre ne correspond à vos critères de recherche.
    </p>
    <button
      onClick={resetFiltres}
      className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
    >
      Réinitialiser les filtres
    </button>
  </div>
) : (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    {offres.map((offre) => (
      <div
        key={offre.id}
        className="bg-white rounded-xl shadow-sm border hover:shadow-md transition-shadow flex flex-col"
      >
        {/* Contenu */}
        <div className="p-5 flex-1">
          <h3 className="text-lg font-semibold text-gray-900 mb-1">
            {offre.titre}
          </h3>

          <div className="flex items-center text-gray-600 mb-3">
            <Building className="w-4 h-4 mr-2" />
            <span className="text-sm">{offre.entreprise}</span>
          </div>

          <div className="flex items-center text-gray-700 mb-3">
            <Calendar className="w-4 h-4 mr-2 text-gray-400" />
            <span className="text-sm">
              {offre.duree || 'Non spécifié'}
            </span>
          </div>


          {/* Compétences */}
          <div>
            <p className="text-xs text-gray-500 mb-2">
              Compétences requises :
            </p>

            <div className="flex flex-wrap gap-1">
              {(offre.competencesRequises || []).slice(0, 3).map((c, i) => (
                <span
                  key={i}
                  className="px-2 py-1 text-xs bg-blue-50 text-blue-700 rounded border"
                >
                  {c}
                </span>
              ))}

              {(offre.competencesRequises?.length || 0) > 3 && (
                <span className="px-2 py-1 text-xs bg-gray-50 text-gray-600 rounded border">
                  +{offre.competencesRequises.length - 3}
                </span>
              )}
            </div>
          </div>
        </div>

              {/* Actions */}
              <div className="border-t px-5 py-3 bg-gray-50 flex justify-between items-center">
                <button className="text-blue-600 hover:text-blue-800 font-medium text-sm">
                  Voir détails
                </button>

                <button
                    onClick={() => handlePostuler(offre.id)}
                    // disabled={postulations.has(offre.id)}
                    className={`px-3 py-1.5 text-sm rounded-lg font-medium flex items-center gap-1`
                      //  ${
                    //   postulations.has(offre.id)
                    //     ? 'bg-green-100 text-green-700 cursor-not-allowed'
                    //     : 'bg-blue-600 text-white hover:bg-blue-700'
                    // }`
                  }
                  >
                    {/* {postulations.has(offre.id) ? (
                      '✓ Postulé'
                    ) : ( */}
                      <>
                        <Send className="w-3 h-3" />
                        Postuler
                      </>
                    {/* )} */}
                  </button>
              </div>
            </div>
          ))}
        </div>
      )}

</div>
    )}
                

export default EtudiantOffres;