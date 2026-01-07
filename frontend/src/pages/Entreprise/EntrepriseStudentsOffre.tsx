import React, { useState, useEffect, useMemo } from 'react';
import { 
  Users, 
  FileText, 
  Download, 
  Mail, 
  Phone, 
  Calendar, 
  CheckCircle, 
  XCircle,
  Eye,
  MessageSquare,
  Filter,
  Search,
  ChevronDown,
  Star,
  ChevronLeft,
  MoreVertical,
  User,
  Check,
  X,
  ChevronRight,
  ChevronUp,
  SortAsc,
  SortDesc,
  Clock,
  Award,
  BookOpen,
  GraduationCap,
  ExternalLink,
  Send,
  Trash2,
  Edit2
} from 'lucide-react';
import apiService from './apiService';
import { EtudiantOffer } from './types';
import { toast, ToastContainer } from 'react-toastify';
import { useLocation, useNavigate } from 'react-router-dom';



interface CandidateStats {
  total: number;
  pending: number;
  reviewed: number;
  accepted: number;
  rejected: number;
}

const ITEMS_PER_PAGE = 10;

export default function EntrepriseStudentsOffre() {

  const location = useLocation();
  const navigate = useNavigate();
  
  // Récupérer les paramètres depuis la navigation
  const { offerId } = location.state || {
    offerId: ''  // Valeur par défaut si non fournie  
  };

  const navigation = useNavigate();
  const [candidats, setCandidats] = useState<EtudiantOffer[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedCandidate, setSelectedCandidate] = useState<EtudiantOffer | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [stats, setStats] = useState<CandidateStats>({
    total: 0,
    pending: 0,
    reviewed: 0,
    accepted: 0,
    rejected: 0,
  });
  const [expandedRow, setExpandedRow] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [showSendMessage, setShowSendMessage] = useState(false);
  const [messageContent, setMessageContent] = useState('');
  const [showDetailedView, setShowDetailedView] = useState(false);

  const showToast = (message: string, type: 'success' | 'error' | 'info' | 'warning' = 'info') => {
    const toastConfig = {
      position: "top-right" as const,
      autoClose: type === 'error' ? 5000 : 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
    };

    switch (type) {
      case 'success':
        toast.success(message, toastConfig);
        break;
      case 'error':
        toast.error(message, toastConfig);
        break;
      case 'warning':
        toast.warning(message, toastConfig);
        break;
      default:
        toast.info(message, toastConfig);
    }
  };

  useEffect(() => {
    fetchCandidats();
  }, [offerId]);

  const handleGoBack = () => {
    navigate(-1); // Revenir à la page précédente
    // ou navigate('/admin/offres'); // Pour aller à une page spécifique
  };
  const fetchCandidats = async () => {
    try {
      setLoading(true);
      const response = await apiService.getStudents(offerId);
      console.log("Candidats response:", response);
      setCandidats(response);
      
      // Calculer les statistiques
      // const newStats: CandidateStats = {
      //   total: response.length,
      //   pending: response.filter(c => c. === 'pending').length,
      //   reviewed: response.filter(c => c.status === 'reviewed').length,
      //   accepted: response.filter(c => c.status === 'accepted').length,
      //   rejected: response.filter(c => c.status === 'rejected').length,
      // };
      // setStats(newStats);
      
      setLoading(false);
    } catch (error) {
      console.error('Erreur lors du chargement des candidats:', error);
      showToast('Erreur lors du chargement des candidats', 'error');
      setLoading(false);
    }
  };

  const acceptStudent = async (candidateId: string) => {
    if (!confirm('Accepter cette candidature ?')) return;
    
    try {
      await apiService.accepteStudents(candidateId);
      showToast('Candidature acceptée avec succès', 'success');
      fetchCandidats();
    } catch (error) {
      console.error('Erreur lors de l\'acceptation:', error);
      showToast( error.response
            .data.error ||'Erreur lors de l\'acceptation', 'error');
    }
  };

  const rejectStudent = async (candidateId: string) => {
    if (!confirm('Refuser cette candidature ?')) return;
    
    try {
      // À implémenter selon votre API
      showToast('Candidature refusée', 'success');
      fetchCandidats();
    } catch (error) {
      console.error('Erreur lors du refus:', error);
      showToast('Erreur lors du refus', 'error');
    }
  };

  const updateStatus = async (candidateId: string, status: string) => {
    try {
      // À implémenter selon votre API
      showToast(`Statut mis à jour: ${status}`, 'success');
      fetchCandidats();
    } catch (error) {
      console.error('Erreur lors de la mise à jour:', error);
      showToast('Erreur lors de la mise à jour du statut', 'error');
    }
  };

  const downloadCV = (cvUrl: string, fileName: string) => {
    try {
      const link = document.createElement('a');
      link.href = cvUrl;
      link.download = fileName || 'CV.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      showToast('CV téléchargé', 'success');
    } catch (error) {
      console.error('Erreur lors du téléchargement:', error);
      showToast('Erreur lors du téléchargement du CV', 'error');
    }
  };

  const openCV = (cvUrl: string) => {
    window.open(cvUrl, '_blank');
  };

 

  const toggleRow = (id: string) => {
    setExpandedRow(expandedRow === id ? null : id);
  };

  const toggleDetailedView = (candidate: EtudiantOffer) => {
    setSelectedCandidate(candidate);
    setShowDetailedView(true);
  };

  const sendMessage = async () => {
    if (!messageContent.trim()) {
      showToast('Le message ne peut pas être vide', 'warning');
      return;
    }

    try {
      // À implémenter selon votre API
      showToast('Message envoyé avec succès', 'success');
      setMessageContent('');
      setShowSendMessage(false);
    } catch (error) {
      console.error('Erreur lors de l\'envoi:', error);
      showToast('Erreur lors de l\'envoi du message', 'error');
    }
  };

  const filteredCandidates = useMemo(() => {
    let filtered = [...candidats];

    // Filtre par recherche
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(candidate =>
        candidate.nom.toLowerCase().includes(term) ||
        candidate.prenom.toLowerCase().includes(term) ||
        candidate.email.toLowerCase().includes(term)
      );
    }

    // Filtre par statut
    // if (statusFilter !== 'all') {
    //   filtered = filtered.filter(candidate => candidate.status === statusFilter);
    // }

   

    return filtered;
  }, [candidats, searchTerm, statusFilter]);

  const totalPages = Math.ceil(filteredCandidates.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedCandidates = filteredCandidates.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const getStatusBadge = (status: string) => {
    const config = {
      pending: { color: 'bg-yellow-100 text-yellow-800 border-yellow-200', icon: Clock },
      reviewed: { color: 'bg-blue-100 text-blue-800 border-blue-200', icon: Eye },
      accepted: { color: 'bg-green-100 text-green-800 border-green-200', icon: CheckCircle },
      rejected: { color: 'bg-red-100 text-red-800 border-red-200', icon: XCircle },
    }[status] || { color: 'bg-gray-100 text-gray-800 border-gray-200', icon: Clock };

    const Icon = config.icon;
    const statusText = {
      pending: 'En attente',
      reviewed: 'En revue',
      accepted: 'Accepté',
      rejected: 'Refusé',
    }[status] || status;

    return (
      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${config.color} border`}>
        <Icon className="w-3 h-3 mr-1.5" />
        {statusText}
      </span>
    );
  };

  const handelVoirProfileDetails = (id:string): void => {
    navigation('/PartageProfil', {
      state: { id: id }
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <ToastContainer />
      
      {/* Header fixe */}
      <div className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm shadow-lg border-b border-gray-200">
        <div className="max-w-full px-6">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center space-x-6">
              <button
                onClick={handleGoBack}
                className="flex items-center space-x-2 px-4 py-2.5 bg-white text-gray-700 border border-gray-300 rounded-xl hover:bg-gray-50 hover:border-gray-400 transition-all duration-200 shadow-sm"
              >
                <ChevronLeft className="w-5 h-5" />
                <span className="font-medium">Retour aux offres</span>
              </button>
              
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  Gestion des candidatures
                </h1>
                <p className="text-gray-600 mt-1">
                </p>
              </div>
            </div>
            
            
          </div>
        </div>
      </div>

      {/* Contenu principal */}
      <div className="max-w-full px-6 py-8">
        {/* Barre d'outils */}
       

        {/* Tableau des candidats */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden mt-10">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-20">
              <div className="animate-spin rounded-full h-14 w-14 border-[3px] border-blue-600 border-t-transparent mb-6"></div>
              <p className="text-gray-600 font-medium">Chargement des candidats...</p>
            </div>
          ) : filteredCandidates.length === 0 ? (
            <div className="text-center py-16">
              <Users className="h-20 w-20 text-gray-300 mx-auto mb-6" />
              <h3 className="text-xl font-semibold text-gray-700 mb-3">Aucun candidat trouvé</h3>
              <p className="text-gray-500 mb-8">
                {searchTerm || statusFilter !== 'all' 
                  ? "Aucun candidat ne correspond à vos critères de recherche" 
                  : "Aucune candidature pour cette offre pour le moment"}
              </p>
              <button
                onClick={() => {
                  setSearchTerm('');
                  setStatusFilter('all');
                }}
                className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all shadow-sm hover:shadow-md"
              >
                <Filter className="w-5 h-5 mr-2" />
                Réinitialiser les filtres
              </button>
            </div>
          ) : (
            <>
              {/* En-tête du tableau */}
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th 
                        scope="col" 
                        className="px-8 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider cursor-pointer group"
                        onClick={() => 
{}                        }
                      >
                        <div className="flex items-center">
                          <User className="w-4 h-4 mr-2 text-gray-500" />
                          <span>Candidat</span>
                       
                        </div>
                      </th>
                      
      
                    
                      
                      <th scope="col" className="px-8 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        <div className="flex items-center">
                          <FileText className="w-4 h-4 mr-2 text-gray-500" />
                          <span>CV</span>
                        </div>
                      </th>
                      
    
                      
                      <th scope="col" className="px-8 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Lien Profil
                      </th>
                    </tr>
                  </thead>
                  
                  <tbody className="bg-white divide-y divide-gray-200">
                    {paginatedCandidates.map((candidat) => (
                      <React.Fragment key={candidat.id}>
                        <tr 
                          className={`hover:bg-gray-50 transition-colors duration-150 ${
                            expandedRow === candidat.id ? 'bg-blue-50/30' : ''
                          }`}
                        >
                          <td className="px-8 py-5">
                            <div className="flex items-center">
                              <div className="flex-shrink-0">
                              </div>
                              <div className="ml-4">
                                <div 
                                  className="text-sm font-semibold text-gray-900 hover:text-blue-600 cursor-pointer"
                                  onClick={() => toggleDetailedView(candidat)}
                                >
                                  {candidat.prenom} {candidat.nom}
                                </div>
                                
                               
                              </div>
                            </div>
                          </td>

                          

                        

                          <td className="px-8 py-5">
                            <div className="flex items-center space-x-3">
                              {candidat.cv ? (
                                <>
                                  <button
                                    onClick={() => {handelVoirProfileDetails(candidat.idEtd)}}
                                    className="inline-flex items-center px-4 py-2 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 border border-blue-200 transition-colors"
                                    title="Voir le CV"
                                  >
                                    <Eye className="w-4 h-4 mr-2" />
                                    Voir
                                  </button>
                                  <button
                                    onClick={() => downloadCV(candidat.cv, `${candidat.nom}_CV.pdf`)}
                                    className="inline-flex items-center px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 border border-gray-300 transition-colors"
                                    title="Télécharger le CV"
                                  >
                                    <Download className="w-4 h-4 mr-2" />
                                    Télécharger
                                  </button>
                                </>
                              ) : (
                                <span className="text-gray-400 text-sm">Aucun CV</span>
                              )}
                            </div>
                          </td>

                       
                          <td className="px-8 py-5">
                            <div className="flex items-center space-x-2">
                             
                              
                              <button
                                onClick={() => handelVoirProfileDetails(candidat.idEtd)}
                                className="p-2 text-green-600 hover:bg-green-50 hover:text-green-700 rounded-lg transition-all duration-200"
                                title="Accepter"
                              >
                                <Eye className="w-5 h-5" />
                              </button>
                              
                            
                              
                             
                             
                            </div>
                          </td>
                        </tr>
                        
                    
                      </React.Fragment>
                    ))}
                  </tbody>
                </table>
              </div>
              
              {/* Pagination */}
              {totalPages > 1 && (
                <div className="border-t border-gray-200 px-8 py-6">
                  <div className="flex items-center justify-between">
                    <div className="text-sm text-gray-700">
                      Affichage de <span className="font-semibold">{startIndex + 1}</span>
                      {' à '}<span className="font-semibold">{Math.min(startIndex + ITEMS_PER_PAGE, filteredCandidates.length)}</span>
                      {' sur '}<span className="font-semibold">{filteredCandidates.length}</span> candidats
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                        disabled={currentPage === 1}
                        className="p-2 rounded-lg border border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      >
                        <ChevronLeft className="h-5 w-5" />
                      </button>
                      
                      <div className="flex items-center space-x-1">
                        {[...Array(Math.min(5, totalPages))].map((_, idx) => {
                          const page = idx + 1;
                          return (
                            <button
                              key={page}
                              onClick={() => setCurrentPage(page)}
                              className={`min-w-[40px] h-10 flex items-center justify-center rounded-lg border transition-all ${
                                currentPage === page
                                  ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white border-blue-600 shadow-sm'
                                  : 'border-gray-300 hover:bg-gray-50 text-gray-700'
                              }`}
                            >
                              {page}
                            </button>
                          );
                        })}
                        {totalPages > 5 && (
                          <>
                            <span className="px-2">...</span>
                            <button
                              onClick={() => setCurrentPage(totalPages)}
                              className={`min-w-[40px] h-10 flex items-center justify-center rounded-lg border transition-all ${
                                currentPage === totalPages
                                  ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white border-blue-600'
                                  : 'border-gray-300 hover:bg-gray-50 text-gray-700'
                              }`}
                            >
                              {totalPages}
                            </button>
                          </>
                        )}
                      </div>
                      
                      <button
                        onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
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
      </div>

    
    

      
    </div>
  );
}