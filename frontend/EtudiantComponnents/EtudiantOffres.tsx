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

//   const handleToggleFavori = (id: string) => {
//     setOffres(prev => prev.map(offre =>
//     //   offre.id === id ? { ...offre, estFavori: !offre.estFavori } : offre
//     ));
//   };

//   const handleOpenDialog = (offre: Offre) => {
//     setOffreSelectionnee(offre);
//     setDialogOpen(true);
//   };

  const handleCloseDialog = () => {
    setDialogOpen(false);
    // setOffreSelectionnee(null);
  };

  const handlePostuler = (offreId: string) => {
    // Logique de postulation
    alert(`Postulation à l'offre ${offreId}`);
    handleCloseDialog();
  };

//   const handlePartager = (offre: Offre) => {
//     if (navigator.share) {
//       navigator.share({
//         title: offre.titre,
//         text: `Découvre cette offre : ${offre.titre} chez ${offre.entreprise}`,
//         url: window.location.href,
//       });
//     } else {
//       navigator.clipboard.writeText(`${offre.titre} - ${offre.entreprise}`);
//       alert('Lien copié dans le presse-papier !');
//     }
//   };

  const indexDerniereOffre = page * offresParPage;
  const indexPremiereOffre = indexDerniereOffre - offresParPage;
//   const offresCourantes = offresFiltrees.slice(indexPremiereOffre, indexDerniereOffre);
//   const nombrePages = Math.ceil(offresFiltrees.length / offresParPage);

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
        <div className="bg-white rounded-xl shadow-sm border p-4 mb-6">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Barre de recherche */}
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Rechercher par titre, entreprise, compétences..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                />
              </div>
            </div>

            {/* Bouton filtres mobile */}
            <button
              onClick={() => setShowMobileFilters(!showMobileFilters)}
              className="lg:hidden flex items-center justify-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              <Filter className="w-5 h-5" />
              Filtres
              {(domaineFiltre !== 'tous' || typeContratFiltre !== 'tous') && (
                <span className="bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  !
                </span>
              )}
            </button>

            {/* Filtres desktop */}
            <div className="hidden lg:flex gap-4">
              <div className="w-48">
                <select
                  value={domaineFiltre}
                  onChange={(e) => setDomaineFiltre(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                >
                  <option value="tous">Tous les domaines</option>
                  {domaines.map((domaine) => (
                    <option key={domaine} value={domaine}>
                      {domaine}
                    </option>
                  ))}
                </select>
              </div>
              <div className="w-48">
                <select
                  value={typeContratFiltre}
                  onChange={(e) => setTypeContratFiltre(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                >
                  <option value="tous">Tous les contrats</option>
                  {typesContrat.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Bouton reset */}
            {(searchTerm || domaineFiltre !== 'tous' || typeContratFiltre !== 'tous') && (
              <button
                onClick={resetFiltres}
                className="hidden lg:flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-900"
              >
                <X className="w-5 h-5" />
                Réinitialiser
              </button>
            )}
          </div>

          
          
        </div>
        </div>

        {/* Statistiques */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <p className="text-gray-600">
              {/* <span className="font-semibold text-gray-900">{offresFiltrees.length}</span>  */}
              {/* offre{offresFiltrees.length > 1 ? 's' : ''} disponible{offresFiltrees.length > 1 ? 's' : ''} */}
            </p>
          </div>
          {(searchTerm || domaineFiltre !== 'tous' || typeContratFiltre !== 'tous') && (
            <button
              onClick={resetFiltres}
              className="lg:hidden flex items-center gap-2 text-sm text-blue-600 hover:text-blue-800"
            >
              <X className="w-4 h-4" />
              Réinitialiser
            </button>
          )}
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

          <p className="text-gray-600 text-sm mb-4 line-clamp-3">
            {offre.description}
          </p>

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

          <button className="p-1 text-gray-500 hover:text-gray-700">
            <Share2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    ))}
  </div>
)}

            </div>
        


  )}
                

            
      

   
      

export default EtudiantOffres;