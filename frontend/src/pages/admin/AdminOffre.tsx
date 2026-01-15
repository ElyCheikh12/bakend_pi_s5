// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom'; // Importer useNavigate
// import apiService from './apiserver';
// import type { Entreprise_raison_id, Offer } from './types';
// import {
//   Search,
//   Eye,
//   Trash2,
//   Briefcase,
//   Building2,
//   ChevronLeft,
//   ChevronRight,
//   Clock,
//   Layers,
//   Filter,
//   Download,
//   Edit2,
//   Globe,
//   Lock,
//   RefreshCw,
//   ChevronFirst,
//   ChevronLast,
//   AlertCircle,
//   Check,
//   X,
//   AlertTriangle,
// } from 'lucide-react';
// import { toast, ToastContainer } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';

// export default function AdminOffre() {
//   const navigate = useNavigate(); // Initialiser useNavigate
//   const [offers, setOffers] = useState<Offer[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [currentPage, setCurrentPage] = useState(1);
//   const [totalPages, setTotalPages] = useState(1);
//   const [totalItems, setTotalItems] = useState(0);
//   const [pageSize, setPageSize] = useState(10);
//   const [selectedStatus, setSelectedStatus] = useState<string>('all');
//   const [selectedNiveau, setSelectedNiveau] = useState<string>('all');
//   const [selectedEntreprise, setSelectedEntreprise] = useState<string>('');
//   const [showFilters, setShowFilters] = useState(false);
//   const [updatingStatus, setUpdatingStatus] = useState<number | null>(null);
//   const [deletingOffer, setDeletingOffer] = useState<number | null>(null);
//   const [entreprisesList, setEntreprisesList] = useState<Entreprise_raison_id[]>([]);
//   const [error, setError] = useState<string | null>(null);
  
//   // État pour le modal de confirmation
//   const [showConfirmModal, setShowConfirmModal] = useState(false);
//   const [offerToUpdate, setOfferToUpdate] = useState<Offer | null>(null);
//   const [newStatus, setNewStatus] = useState<'public' | 'prive' | null>(null);

//   useEffect(() => {
//     fetchOffers();
//     fetchEntreprises();
//   }, [currentPage, searchTerm, selectedStatus, selectedNiveau, selectedEntreprise]);

//   const showToast = (message: string, type: 'success' | 'error' | 'info' | 'warning' = 'info') => {
//     if (type === 'success') {
//       toast.success(message, {
//         position: "top-right",
//         autoClose: 3000,
//         hideProgressBar: false,
//         closeOnClick: true,
//         pauseOnHover: true,
//         draggable: true,
//       });
//     } else if (type === 'error') {
//       toast.error(message, {
//         position: "top-right",
//         autoClose: 5000,
//         hideProgressBar: false,
//         closeOnClick: true,
//         pauseOnHover: true,
//         draggable: true,
//       });
//     } else if (type === 'warning') {
//       toast.warning(message, {
//         position: "top-right",
//         autoClose: 4000,
//         hideProgressBar: false,
//         closeOnClick: true,
//         pauseOnHover: true,
//         draggable: true,
//       });
//     } else {
//       toast.info(message, {
//         position: "top-right",
//         autoClose: 3000,
//         hideProgressBar: false,
//         closeOnClick: true,
//         pauseOnHover: true,
//         draggable: true,
//       });
//     }
//   };

//   const fetchOffers = async () => {
//     try {
//       setLoading(true);
//       setError(null);
      
//       const params: any = {
//         page: currentPage,
//         page_size: pageSize,
//       };
      
//       if (searchTerm) params.search = searchTerm;
//       if (selectedStatus !== 'all') params.status = selectedStatus;
//       if (selectedNiveau !== 'all') params.niveau = selectedNiveau;
//       if (selectedEntreprise) params.entreprise = selectedEntreprise;
      
//       const response = await apiService.getOffers(params);
      
//       if (response.results && response.pagination) {
//         const offersWithStatus = response.results.map(offer => ({
//           ...offer,
//           status: offer.status || 'public'
//         }));
        
//         setOffers(offersWithStatus);
//         setTotalPages(response.pagination.total_pages);
//         setTotalItems(response.pagination.count);
//         setPageSize(response.pagination.page_size);
//       } else {
//         const offersWithStatus = Array.isArray(response) ? response.map(offer => ({
//           ...offer,
//           status: offer.status || 'public'
//         })) : [];
        
//         setOffers(offersWithStatus);
//         setTotalPages(1);
//         setTotalItems(offersWithStatus.length);
//       }
      
//     } catch (error: any) {
//       console.error('Erreur lors du chargement des offres:', error);
//       setError(error.message || 'Erreur lors du chargement des offres');
//       showToast('Erreur lors du chargement des offres', 'error');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const fetchEntreprises = async () => {
//     try {
//       const res = await apiService.getEntreprises();
//       setEntreprisesList(res);
//     } catch (error) {
//       console.error('Erreur lors du chargement des entreprises:', error);
//     }
//   };

//   // Fonction pour ouvrir le modal de confirmation
//   const openConfirmModal = (offer: Offer) => {
//     if (offer.status === 'public') {
//       showToast('Cette offre est déjà publique', 'info');
//       return;
//     }
    
//     const targetStatus = offer.status === 'public' ? 'prive' : 'public';
//     setOfferToUpdate(offer);
//     setNewStatus(targetStatus);
//     setShowConfirmModal(true);
//   };

//   // Fonction pour fermer le modal
//   const closeConfirmModal = () => {
//     setShowConfirmModal(false);
//     setOfferToUpdate(null);
//     setNewStatus(null);
//   };

//   // Fonction pour gérer le clic sur "Voir"
//   const handleViewClick = (offer: Offer) => {
//     // Extraire le domaine et le niveau de l'offre
//     const domaine = offer.domaine || '';
//     const niveau = offer.niveauDemande || '';
    
//     // Convertir le niveau en format numérique si nécessaire
//     const niveauNumerique = convertirNiveauEnNumerique(niveau);
    
//     // Rediriger vers AdminStudentsSpecialite avec les paramètres
//     navigate('/admin/students-specialite', {
//       state: {
//         domaine: domaine,
//         niveau: niveauNumerique,
//         offerId: offer.id,
//       }
//     });
//   };

//   // Fonction utilitaire pour convertir le niveau en format numérique
//   const convertirNiveauEnNumerique = (niveau: string): string => {
//     const niveauMap: Record<string, string> = {
//       'L1': '1',
//       'L2': '2', 
//       'L3': '3',
//       'M1': '4',
//       'M2': '5'
//     };
//     return niveauMap[niveau] || niveau;
//   };

//   // Fonction principale pour changer le statut
//   const toggleStatus = async (id: number) => {
//     try {
//       setUpdatingStatus(id);
//       setError(null);
      
//       const offerToUpdate = offers.find(offer => offer.id === id);
      
//       if (!offerToUpdate) {
//         throw new Error('Offre non trouvée');
//       }

//       // Vérifier si l'offre est déjà publique
//       if (offerToUpdate.status === 'public') {
//         showToast('Cette offre est déjà publique', 'info');
//         setUpdatingStatus(null);
//         return;
//       }

//       const targetStatus = offerToUpdate.status === 'public' ? 'prive' : 'public';
      
//       // Appel API pour mettre à jour le statut
//       const response = await apiService.updateOfferStatus(id, targetStatus);
      
//       // Mettre à jour localement
//       setOffers(prevOffers => 
//         prevOffers.map(offer => 
//           offer.id === id 
//             ? { ...offer, status: targetStatus }
//             : offer
//         )
//       );
      
//       showToast(response.message, 'success');
//       console.log(`Statut changé pour l'offre ${id}: ${targetStatus}`);
      
//     } catch (error: any) {
//       console.error('Erreur lors du changement de statut:', error);
//       showToast(`Erreur: ${error.message}`, 'error');
//       setError(error.message);
//     } finally {
//       setUpdatingStatus(null);
//     }
//   };

//   // Fonction appelée après confirmation dans le modal
//   const confirmStatusChange = async () => {
//     if (!offerToUpdate || !newStatus) {
//       closeConfirmModal();
//       return;
//     }
    
//     try {
//       setUpdatingStatus(offerToUpdate.id);
      
//       // Appel API pour mettre à jour le statut
//       const response = await apiService.updateOfferStatus(offerToUpdate.id, newStatus);
      
//       // Mettre à jour localement
//       setOffers(prevOffers => 
//         prevOffers.map(offer => 
//           offer.id === offerToUpdate.id 
//             ? { ...offer, status: newStatus }
//             : offer
//         )
//       );
      
//       showToast(response.message, 'success');
//       console.log(`Statut confirmé pour l'offre ${offerToUpdate.id}: ${newStatus}`);
      
//     } catch (error: any) {
//       console.error('Erreur lors du changement de statut:', error);
//       showToast(`Erreur: ${error.message}`, 'error');
//       setError(error.message);
//     } finally {
//       setUpdatingStatus(null);
//       closeConfirmModal();
//     }
//   };

//   const handlePageChange = (page: number) => {
//     if (page < 1 || page > totalPages) return;
//     setCurrentPage(page);
//     window.scrollTo({ top: 0, behavior: 'smooth' });
//   };

//   const handleSearch = (e: React.FormEvent) => {
//     e.preventDefault();
//     setCurrentPage(1);
//   };

//   const handleDelete = async (id: number) => {
//     if (!confirm('Êtes-vous sûr de vouloir supprimer cette offre ? Cette action est irréversible.')) return;
    
//     try {
//       setDeletingOffer(id);
//       await apiService.deleteOffer(id);
      
//       // Supprimer l'offre de la liste localement
//       setOffers(prevOffers => prevOffers.filter(offer => offer.id !== id));
      
//       showToast('Offre supprimée avec succès', 'success');
//       setTotalItems(prev => prev - 1);
      
//       // Recharger les offres si la page devient vide
//       if (offers.length === 1 && currentPage > 1) {
//         setCurrentPage(prev => prev - 1);
//       } else {
//         fetchOffers();
//       }
      
//     } catch (error: any) {
//       console.error('Erreur lors de la suppression:', error);
//       showToast(`Erreur lors de la suppression: ${error.message}`, 'error');
//     } finally {
//       setDeletingOffer(null);
//     }
//   };

//   const getNiveauColor = (niveau: string) => {
//     const colors: Record<string, string> = {
//       'L1': 'bg-blue-100 text-blue-800 border-blue-200',
//       'L2': 'bg-emerald-100 text-emerald-800 border-emerald-200',
//       'L3': 'bg-purple-100 text-purple-800 border-purple-200',
//       'M1': 'bg-amber-100 text-amber-800 border-amber-200',
//       'M2': 'bg-rose-100 text-rose-800 border-rose-200'
//     };
//     return colors[niveau] || 'bg-gray-100 text-gray-800 border-gray-200';
//   };

//   const getDureeColor = (duree: string) => {
//     if (duree.includes('6')) return 'bg-blue-50 text-blue-700 border-blue-100';
//     if (duree.includes('3') || duree.includes('4') || duree.includes('5')) return 'bg-emerald-50 text-emerald-700 border-emerald-100';
//     return 'bg-gray-50 text-gray-700 border-gray-100';
//   };

//   const getStatusColor = (statut: string = 'public') => {
//     return statut === 'public' 
//       ? 'bg-green-50 text-green-700 border-green-100 hover:bg-green-100' 
//       : 'bg-amber-50 text-amber-700 border-amber-100 hover:bg-amber-100';
//   };

//   const getStatusIcon = (statut: string = 'public') => {
//     return statut === 'public' ? <Globe size={14} /> : <Lock size={14} />;
//   };

//   const getStatusText = (statut: string = 'public') => {
//     return statut === 'public' ? 'PUBLIC' : 'PRIVÉ';
//   };

//   // Fonction pour vérifier si le bouton doit être désactivé
//   const isStatusButtonDisabled = (offer: Offer): boolean => {
//     return updatingStatus === offer.id || loading || offer.status === 'public';
//   };

//   // Fonction pour obtenir le message tooltip
//   const getStatusTooltip = (offer: Offer): string => {
//     if (offer.status === 'public') {
//       return 'Cette offre est déjà publique et visible par tous les étudiants';
//     } else if (updatingStatus === offer.id) {
//       return 'Mise à jour en cours...';
//     } else {
//       return `Cliquer pour rendre ${offer.status === 'public' ? 'privée' : 'publique'}`;
//     }
//   };

//   // Générer les numéros de page à afficher
//   const getPageNumbers = () => {
//     const pages = [];
//     const maxVisiblePages = 5;
    
//     if (totalPages <= maxVisiblePages) {
//       for (let i = 1; i <= totalPages; i++) {
//         pages.push(i);
//       }
//     } else {
//       let start = Math.max(1, currentPage - 2);
//       let end = Math.min(totalPages, start + maxVisiblePages - 1);
      
//       if (end - start < maxVisiblePages - 1) {
//         start = Math.max(1, end - maxVisiblePages + 1);
//       }
      
//       for (let i = start; i <= end; i++) {
//         pages.push(i);
//       }
      
//       if (start > 1) pages.unshift('...');
//       if (end < totalPages) pages.push('...');
//     }
    
//     return pages;
//   };

//   return (
//     <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//       <ToastContainer />
      
//       {/* Modal de Confirmation */}
//       {showConfirmModal && offerToUpdate && newStatus && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
//           <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden">
//             {/* Header du Modal */}
//             <div className="px-6 py-5 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
//               <div className="flex items-center justify-between">
//                 <div className="flex items-center gap-3">
//                   <div className="p-2 bg-white/20 rounded-lg">
//                     <AlertTriangle size={24} />
//                   </div>
//                   <div>
//                     <h3 className="text-xl font-bold">Confirmation requise</h3>
//                     <p className="text-blue-100 text-sm mt-1">Modification du statut de l'offre</p>
//                   </div>
//                 </div>
//                 <button
//                   onClick={closeConfirmModal}
//                   className="p-2 hover:bg-white/20 rounded-lg transition-colors"
//                 >
//                   <X size={20} />
//                 </button>
//               </div>
//             </div>
            
//             {/* Contenu du Modal */}
//             <div className="p-6">
//               <div className="flex items-center gap-4 mb-6">
//                 <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">
//                   {offerToUpdate.entreprise.charAt(0)}
//                 </div>
//                 <div>
//                   <h4 className="font-semibold text-gray-900">{offerToUpdate.sujet_Stage}</h4>
//                   <p className="text-sm text-gray-600">{offerToUpdate.entreprise}</p>
//                 </div>
//               </div>
              
//               <div className="mb-6">
//                 <div className="flex items-center justify-center gap-6 mb-4">
//                   <div className="text-center">
//                     <div className={`px-4 py-2 rounded-lg ${getStatusColor(offerToUpdate.status)}`}>
//                       <div className="flex items-center gap-2">
//                         {getStatusIcon(offerToUpdate.status)}
//                         <span className="font-bold">{getStatusText(offerToUpdate.status)}</span>
//                       </div>
//                     </div>
//                     <p className="text-xs text-gray-500 mt-1">Statut actuel</p>
//                   </div>
                  
//                   <div className="text-gray-400">
//                     <ChevronRight size={24} />
//                   </div>
                  
//                   <div className="text-center">
//                     <div className={`px-4 py-2 rounded-lg ${getStatusColor(newStatus)}`}>
//                       <div className="flex items-center gap-2">
//                         {getStatusIcon(newStatus)}
//                         <span className="font-bold">{getStatusText(newStatus)}</span>
//                       </div>
//                     </div>
//                     <p className="text-xs text-gray-500 mt-1">Nouveau statut</p>
//                   </div>
//                 </div>
                
//                 <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
//                   <div className="flex items-start gap-3">
//                     <AlertTriangle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
//                     <div>
//                       <p className="text-sm font-medium text-blue-800 mb-1">Impact du changement</p>
//                       <ul className="text-sm text-blue-700 space-y-1">
//                         <li className="flex items-center gap-2">
//                           {newStatus === 'public' ? (
//                             <>
//                               <Globe size={12} />
//                               <span>L'offre sera visible par tous les étudiants</span>
//                             </>
//                           ) : (
//                             <>
//                               <Lock size={12} />
//                               <span>L'offre ne sera visible que sur invitation</span>
//                             </>
//                           )}
//                         </li>
//                         <li className="flex items-center gap-2">
//                           <Clock size={12} />
//                           <span>Le changement est immédiat</span>
//                         </li>
//                         <li className="flex items-center gap-2">
//                           <AlertTriangle size={12} />
//                           <span>Cette action ne peut pas être annulée automatiquement</span>
//                         </li>
//                       </ul>
//                     </div>
//                   </div>
//                 </div>
//               </div>
              
//               {/* Actions du Modal */}
//               <div className="flex gap-3">
//                 <button
//                   onClick={closeConfirmModal}
//                   className="flex-1 px-4 py-3 bg-white border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors font-medium"
//                   disabled={updatingStatus === offerToUpdate.id}
//                 >
//                   Annuler
//                 </button>
//                 <button
//                   onClick={confirmStatusChange}
//                   disabled={updatingStatus === offerToUpdate.id}
//                   className={`flex-1 px-4 py-3 rounded-xl font-medium transition-colors ${
//                     newStatus === 'public'
//                       ? 'bg-green-600 text-white hover:bg-green-700'
//                       : 'bg-amber-600 text-white hover:bg-amber-700'
//                   } disabled:opacity-50 disabled:cursor-not-allowed`}
//                 >
//                   {updatingStatus === offerToUpdate.id ? (
//                     <div className="flex items-center justify-center gap-2">
//                       <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
//                       <span>Changement en cours...</span>
//                     </div>
//                   ) : (
//                     `Confirmer le changement`
//                   )}
//                 </button>
//               </div>
//             </div>
            
//             {/* Footer du Modal */}
//             <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 text-center">
//               <p className="text-xs text-gray-500">
//                 En confirmant, vous acceptez de modifier la visibilité de cette offre.
//               </p>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Header avec stats */}
//       <div className="mb-8">
//         <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
//           <div>
//             <h1 className="text-3xl font-bold text-gray-900">Gestion des Offres</h1>
//             <p className="text-gray-600 mt-2">
//               {totalItems} offres trouvées • Page {currentPage} sur {totalPages}
//             </p>
//           </div>
          
//           <div className="flex items-center gap-3">
//             <button 
//               onClick={() => fetchOffers()}
//               className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-300 rounded-xl text-gray-700 hover:bg-gray-50 transition-all shadow-sm"
//               disabled={loading}
//             >
//               <RefreshCw size={18} className={loading ? 'animate-spin' : ''} />
//               {loading ? 'Chargement...' : 'Actualiser'}
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Search & Filters */}
//       <div className="bg-white rounded-2xl p-5 border border-gray-200 shadow-sm mb-6">
//         <form onSubmit={handleSearch}>
//           <div className="flex flex-col md:flex-row gap-4">
//             <div className="flex-1">
//               <div className="relative">
//                 <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
//                 <input
//                   type="text"
//                   placeholder="Rechercher par titre, entreprise ou compétences..."
//                   value={searchTerm}
//                   onChange={(e) => setSearchTerm(e.target.value)}
//                   className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-300 rounded-xl text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all hover:border-gray-400"
//                   disabled={loading}
//                 />
//               </div>
//             </div>
            
//             <div className="flex items-center gap-3">
//               <button 
//                 type="button"
//                 onClick={() => setShowFilters(!showFilters)}
//                 className="flex items-center gap-2 px-4 py-3 bg-white border border-gray-300 rounded-xl text-gray-700 hover:bg-gray-50 transition-all disabled:opacity-50"
//                 disabled={loading}
//               >
//                 <Filter size={18} />
//                 Filtres {showFilters ? '▲' : '▼'}
//               </button>
//               <button 
//                 type="submit"
//                 className="flex items-center gap-2 px-4 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
//                 disabled={loading}
//               >
//                 <Search size={18} />
//                 {loading ? 'Recherche...' : 'Rechercher'}
//               </button>
//             </div>
//           </div>

//           {/* Filters Expanded */}
//           {showFilters && (
//             <div className="mt-6 pt-6 border-t border-gray-200">
//               <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-2">Entreprise</label>
//                   <select 
//                     value={selectedEntreprise}
//                     onChange={(e) => {
//                       setSelectedEntreprise(e.target.value);
//                       setCurrentPage(1);
//                     }}
//                     className="w-full px-4 py-2.5 bg-white border border-gray-300 rounded-xl text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none disabled:opacity-50"
//                     disabled={loading}
//                   >
//                     <option value="">Toutes les entreprises</option>
//                     {entreprisesList.map((entreprise) => (
//                       <option key={entreprise.id} value={entreprise.id}>
//                         {entreprise.raisonSociale}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
                
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-2">Statut</label>
//                   <select 
//                     value={selectedStatus}
//                     onChange={(e) => {
//                       setSelectedStatus(e.target.value);
//                       setCurrentPage(1);
//                     }}
//                     className="w-full px-4 py-2.5 bg-white border border-gray-300 rounded-xl text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none disabled:opacity-50"
//                     disabled={loading}
//                   >
//                     <option value="all">Tous les statuts</option>
//                     <option value="public">Public</option>
//                     <option value="prive">Privé</option>
//                   </select>
//                 </div>
                
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-2">Niveau demandé</label>
//                   <select 
//                     value={selectedNiveau}
//                     onChange={(e) => {
//                       setSelectedNiveau(e.target.value);
//                       setCurrentPage(1);
//                     }}
//                     className="w-full px-4 py-2.5 bg-white border border-gray-300 rounded-xl text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none disabled:opacity-50"
//                     disabled={loading}
//                   >
//                     <option value="all">Tous les niveaux</option>
//                     <option value="L1">L1</option>
//                     <option value="L2">L2</option>
//                     <option value="L3">L3</option>
//                     <option value="M1">M1</option>
//                     <option value="M2">M2</option>
//                   </select>
//                 </div>
                
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-2">Actions rapides</label>
//                   <div className="flex gap-2">
//                     <button
//                       type="button"
//                       onClick={() => {
//                         setSelectedStatus("public");
//                       }}
//                       className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-green-50 text-green-700 border border-green-200 rounded-xl hover:bg-green-100 transition-colors text-sm font-medium disabled:opacity-50"
//                       disabled={loading}
//                     >
//                       <Globe size={14} />
//                       Tout public
//                     </button>
//                     <button
//                       type="button"
//                       onClick={() => {
//                         setSelectedStatus("prive");
//                       }}
//                       className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-amber-50 text-amber-700 border border-amber-200 rounded-xl hover:bg-amber-100 transition-colors text-sm font-medium disabled:opacity-50"
//                       disabled={loading}
//                     >
//                       <Lock size={14} />
//                       Tout privé
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           )}
//         </form>
//       </div>

//       {/* Message d'erreur */}
//       {error && (
//         <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl">
//           <div className="flex items-center gap-3">
//             <AlertCircle className="w-5 h-5 text-red-600" />
//             <div>
//               <p className="text-sm font-medium text-red-800">Erreur</p>
//               <p className="text-sm text-red-600">{error}</p>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Table Container */}
//       <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
//         {loading ? (
//           <div className="flex flex-col items-center justify-center py-16 space-y-4">
//             <div className="relative">
//               <div className="w-16 h-16 border-4 border-gray-200 rounded-full"></div>
//               <div className="absolute top-0 left-0 w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
//             </div>
//             <p className="text-gray-600 font-medium">Chargement des offres...</p>
//             <p className="text-sm text-gray-500">Page {currentPage} sur {totalPages}</p>
//           </div>
//         ) : offers.length === 0 ? (
//           <div className="text-center py-16 px-4">
//             <div className="inline-flex p-4 rounded-full bg-gray-100 text-gray-400 mb-4">
//               <Briefcase size={48} />
//             </div>
//             <h3 className="text-xl font-semibold text-gray-900 mb-2">Aucune offre trouvée</h3>
//             <p className="text-gray-600 max-w-md mx-auto mb-6">
//               {searchTerm || selectedStatus !== 'all' || selectedNiveau !== 'all' || selectedEntreprise
//                 ? "Aucune offre ne correspond à vos critères de recherche." 
//                 : "Aucune offre n'a été publiée pour le moment."}
//             </p>
//             <div className="flex flex-col sm:flex-row gap-3 justify-center">
//               <button 
//                 onClick={() => {
//                   setSearchTerm('');
//                   setSelectedStatus('all');
//                   setSelectedNiveau('all');
//                   setSelectedEntreprise('');
//                   setCurrentPage(1);
//                 }}
//                 className="px-4 py-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors"
//               >
//                 Réinitialiser les filtres
//               </button>
//             </div>
//           </div>
//         ) : (
//           <>
//             <div className="overflow-x-auto">
//               <table className="w-full">
//                 <thead>
//                   <tr className="bg-gray-50">
//                     <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
//                       Entreprise
//                     </th>
//                     <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
//                       Titre
//                     </th>
//                     <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
//                       Durée 
//                     </th>
//                     <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
//                       Domaine
//                     </th>
//                     <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
//                       Niveau
//                     </th>
//                     <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
//                       Compétences
//                     </th>
//                     <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
//                       Remunerer
//                     </th>
//                     <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
//                       Actions
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody className="divide-y divide-gray-100">
//                   {offers.map((offer) => (
//                     <tr key={offer.id} className="hover:bg-gray-50/80 transition-colors group">
//                       <td className="px-6 py-4">
//                         <div className="flex items-center gap-3">
//                           <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
//                             {offer.entreprise.charAt(0)}
//                           </div>
//                           <span className="font-medium text-gray-900">{offer.entreprise}</span>
//                         </div>
//                       </td>
                      
//                       <td className="px-6 py-4">
//                         <p className="font-medium text-gray-900">{offer.sujet_Stage}</p>
//                       </td>
                      
//                       <td className="px-6 py-4">
//                         <span className={`inline-flex items-center px-3 py-1.5 rounded-full text-sm font-medium ${getDureeColor(offer.duree)}`}>
//                           <Clock size={14} className="mr-1.5" />
//                           {offer.duree}
//                         </span>
//                       </td>
                      
//                       <td className="px-6 py-4">
//                         <span className="inline-flex items-center px-3 py-1.5 rounded-full text-sm font-medium bg-blue-50 text-blue-700">
//                           {offer.domaine}
//                         </span>
//                       </td>
                      
//                       <td className="px-6 py-4">
//                         <span className={`inline-flex items-center px-3 py-1.5 rounded-full text-sm font-medium ${getNiveauColor(offer.niveauDemande)}`}>
//                           <Layers size={14} className="mr-1.5" />
//                           {offer.niveauDemande}
//                         </span>
//                       </td>
                      
//                       <td className="px-6 py-4">
//                         <div className="flex flex-wrap gap-1.5 max-w-xs">
//                           {offer.technologie?.slice(0, 3).map((skill, i) => (
//                             <span 
//                               key={i} 
//                               className="px-2.5 py-1 bg-gray-50 text-gray-700 text-xs font-medium rounded-lg border border-gray-200"
//                             >
//                               {skill}
//                             </span>
//                           ))}
//                           {offer.technologie && offer.technologie.length > 10 && (
//                             <span className="px-2.5 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded-lg">
//                               +{offer.technologie.length - 3}
//                             </span>
//                           )}
//                         </div>
//                       </td>
//                       <td className="px-6 py-4">
//                         {offer.remunerer ? (
//                           <span className="inline-flex items-center px-3 py-1.5 rounded-full text-sm font-medium bg-green-50 text-green-700">
//                             Oui
//                           </span>
//                         ) : (
//                           <span className="inline-flex items-center px-3 py-1.5 rounded-full text-sm font-medium bg-red-50 text-red-700">
//                             Non 
//                           </span>
//                         )}
//                       </td>
                      
//                       {/* <td className="px-6 py-4">
//                         <button
//                           onClick={() => openConfirmModal(offer)}
//                           disabled={isStatusButtonDisabled(offer)}
//                           className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${getStatusColor(offer.status)} ${
//                             isStatusButtonDisabled(offer) 
//                               ? 'opacity-75 cursor-not-allowed' 
//                               : 'cursor-pointer hover:scale-105 active:scale-95'
//                           }`}
//                           title={getStatusTooltip(offer)}
//                         >
//                           {updatingStatus === offer.id ? (
//                             <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
//                           ) : offer.status === 'public' ? (
//                             <>
//                               <Globe size={14} />
//                               <span className="font-semibold">PUBLIC ✓</span>
//                             </>
//                           ) : (
//                             <>
//                               <Lock size={14} />
//                               <span className="font-semibold">PRIVÉ</span>
//                             </>
//                           )}
//                         </button>
                        
//                         <div className="mt-1 text-xs text-gray-500">
//                           {offer.status === 'public' ? (
//                             <span className="flex items-center gap-1">
//                               <Globe size={10} />
//                               Visible par tous les étudiants
//                             </span>
//                           ) : (
//                             <span className="flex items-center gap-1">
//                               <Lock size={10} />
//                               Visible uniquement sur invitation
//                             </span>
//                           )}
//                         </div>
//                       </td> */}
                      
//                       <td className="px-6 py-4">
//                         <div className="flex items-center gap-1">
//                           {/* Bouton Voir - modifié pour rediriger */}
//                           <button 
//                             onClick={() => handleViewClick(offer)}
//                             className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
//                             title="Voir les étudiants éligibles"
//                           >
//                             <Eye size={18} />
//                           </button>
                          
//                           {/* Bouton pour changer le statut */}
//                           <button 
//                             onClick={() => openConfirmModal(offer)}
//                             disabled={isStatusButtonDisabled(offer)}
//                             className={`p-2 rounded-lg transition-colors ${
//                               offer.status === 'public' 
//                                 ? 'text-gray-400 hover:text-gray-500 hover:bg-gray-100' 
//                                 : 'text-green-600 hover:text-green-700 hover:bg-green-50'
//                             } ${
//                               isStatusButtonDisabled(offer) 
//                                 ? 'opacity-50 cursor-not-allowed' 
//                                 : ''
//                             }`}
//                             title={offer.status === 'public' ? 'Déjà publique' : 'Rendre publique'}
//                           >
//                             {updatingStatus === offer.id ? (
//                               <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
//                             ) : offer.status === 'public' ? (
//                               <Check size={18} />
//                             ) : (
//                               <Globe size={18} />
//                             )}
//                           </button>
                          
//                           <button 
//                             onClick={() => handleDelete(offer.id)}
//                             disabled={deletingOffer === offer.id || loading}
//                             className="p-2 text-gray-600 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
//                             title="Supprimer"
//                           >
//                             {deletingOffer === offer.id ? (
//                               <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
//                             ) : (
//                               <Trash2 size={18} />
//                             )}
//                           </button>
//                         </div>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>

//             {/* Pagination Footer */}
//             <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
//               <div className="text-sm text-gray-600">
//                 Affichage de <span className="font-semibold text-gray-900">
//                   {(currentPage - 1) * pageSize + 1} à {Math.min(currentPage * pageSize, totalItems)}
//                 </span> sur <span className="font-semibold text-gray-900">{totalItems}</span> offres
//               </div>
              
//               <div className="flex flex-col sm:flex-row items-center gap-4">
//                 {/* Sélecteur de page size */}
//                 <div className="flex items-center gap-2">
//                   <span className="text-sm text-gray-600">Par page:</span>
//                   <select 
//                     value={pageSize}
//                     onChange={(e) => {
//                       setPageSize(Number(e.target.value));
//                       setCurrentPage(1);
//                     }}
//                     className="px-3 py-1.5 bg-white border border-gray-300 rounded-lg text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm disabled:opacity-50"
//                     disabled={loading}
//                   >
//                     <option value="5">5</option>
//                     <option value="10">10</option>
//                     <option value="20">20</option>
//                     <option value="50">50</option>
//                   </select>
//                 </div>
                
//                 {/* Contrôles de pagination */}
//                 <div className="flex items-center gap-1">
//                   <button 
//                     onClick={() => handlePageChange(1)}
//                     disabled={currentPage === 1 || loading}
//                     className="p-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
//                     title="Première page"
//                   >
//                     <ChevronFirst size={18} />
//                   </button>
                  
//                   <button 
//                     onClick={() => handlePageChange(currentPage - 1)}
//                     disabled={currentPage === 1 || loading}
//                     className="p-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
//                     title="Page précédente"
//                   >
//                     <ChevronLeft size={18} />
//                   </button>
                  
//                   {/* Numéros de page */}
//                   <div className="flex items-center gap-1 mx-2">
//                     {getPageNumbers().map((page, index) => (
//                       page === '...' ? (
//                         <span key={`ellipsis-${index}`} className="px-3 py-1 text-gray-500">
//                           ...
//                         </span>
//                       ) : (
//                         <button
//                           key={`page-${page}`}
//                           onClick={() => handlePageChange(page as number)}
//                           disabled={loading}
//                           className={`w-9 h-9 rounded-lg font-medium transition-colors disabled:opacity-50 ${
//                             currentPage === page
//                               ? 'bg-blue-600 text-white'
//                               : 'text-gray-700 hover:bg-gray-100'
//                           }`}
//                         >
//                           {page}
//                         </button>
//                       )
//                     ))}
//                   </div>
                  
//                   <button 
//                     onClick={() => handlePageChange(currentPage + 1)}
//                     disabled={currentPage === totalPages || loading}
//                     className="p-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
//                     title="Page suivante"
//                   >
//                     <ChevronRight size={18} />
//                   </button>
                  
//                   <button 
//                     onClick={() => handlePageChange(totalPages)}
//                     disabled={currentPage === totalPages || loading}
//                     className="p-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
//                     title="Dernière page"
//                   >
//                     <ChevronLast size={18} />
//                   </button>
//                 </div>
                
//                 {/* Indicateur de page */}
//                 <div className="text-sm text-gray-600">
//                   Page <span className="font-semibold">{currentPage}</span> sur <span className="font-semibold">{totalPages}</span>
//                 </div>
//               </div>
//             </div>
//           </>
//         )}
//       </div>
//     </div>
//   );
// }




import React, { useState, useEffect, useMemo, useCallback } from 'react';
import apiService from './apiserver';
import type { Entreprise_raison_id, Offer } from './types';
import {
  Search, Eye, Trash2, Briefcase, Building2, Clock, Layers,
  Filter, Globe, Lock, RefreshCw, AlertCircle, Check, X,
  AlertTriangle, ChevronRight, BookOpen, TrendingUp, Zap
} from 'lucide-react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Box from '@mui/material/Box';
import { DataGrid, GridColDef, GridFilterModel, GridToolbar } from '@mui/x-data-grid';
import { useNavigate } from 'react-router-dom';

interface FilterOptions {
  page: number;
  pageSize: number;
  filterModel: GridFilterModel;
}

export default function AdminOffre() {
  const [offers, setOffers] = useState<Offer[]>([]);
  const [loading, setLoading] = useState(true);
  const [totalItems, setTotalItems] = useState(0);
  const [entreprisesList, setEntreprisesList] = useState<Entreprise_raison_id[]>([]);
  const [error, setError] = useState<string | null>(null);
  
  const [filters, setFilters] = useState<FilterOptions>({
    page: 0,
    pageSize: 10,
    filterModel: { items: [] }
  });

  // États pour actions
  const [updatingStatus, setUpdatingStatus] = useState<number | null>(null);
  const [deletingOffer, setDeletingOffer] = useState<number | null>(null);
  
  // Modal de confirmation
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [offerToUpdate, setOfferToUpdate] = useState<Offer | null>(null);
  const [newStatus, setNewStatus] = useState<'public' | 'prive' | null>(null);

  useEffect(() => {
    fetchOffers();
    fetchEntreprises();
  }, [filters.page, filters.pageSize]);

  const showToast = (message: string, type: 'success' | 'error' | 'info' | 'warning' = 'info') => {
    const config = {
      position: "top-right" as const,
      autoClose: type === 'error' ? 5000 : 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
    };

    if (type === 'success') toast.success(message, config);
    else if (type === 'error') toast.error(message, config);
    else if (type === 'warning') toast.warning(message, config);
    else toast.info(message, config);
  };

  const fetchOffers = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const params: any = {
        page: filters.page + 1,
        page_size: filters.pageSize,
      };
      
      const response = await apiService.getOffers(params);
      
      if (response.results && response.pagination) {
        const offersWithStatus = response.results.map(offer => ({
          ...offer,
          status: offer.status || 'public'
        }));
        
        setOffers(offersWithStatus);
        setTotalItems(response.pagination.count);
      } else {
        const offersWithStatus = Array.isArray(response) ? response.map(offer => ({
          ...offer,
          status: offer.status || 'public'
        })) : [];
        
        setOffers(offersWithStatus);
        setTotalItems(offersWithStatus.length);
      }
      
    } catch (error: any) {
      console.error('Erreur lors du chargement des offres:', error);
      setError(error.message || 'Erreur lors du chargement des offres');
      showToast('Erreur lors du chargement des offres', 'error');
    } finally {
      setLoading(false);
    }
  };

  const fetchEntreprises = async () => {
    try {
      const res = await apiService.getEntreprises();
      setEntreprisesList(res);
    } catch (error) {
      console.error('Erreur lors du chargement des entreprises:', error);
    }
  };

  const openConfirmModal = (offer: Offer) => {
    if (offer.status === 'public') {
      showToast('Cette offre est déjà publique', 'info');
      return;
    }
    
    setOfferToUpdate(offer);
    setNewStatus('public');
    setShowConfirmModal(true);
  };

  const closeConfirmModal = () => {
    setShowConfirmModal(false);
    setOfferToUpdate(null);
    setNewStatus(null);
  };

  const confirmStatusChange = async () => {
    if (!offerToUpdate || !newStatus) {
      closeConfirmModal();
      return;
    }
    
    try {
      setUpdatingStatus(offerToUpdate.id);
      
      const response = await apiService.updateOfferStatus(offerToUpdate.id, newStatus);
      
      setOffers(prevOffers => 
        prevOffers.map(offer => 
          offer.id === offerToUpdate.id 
            ? { ...offer, status: newStatus }
            : offer
        )
      );
      
      showToast(response.message, 'success');
      
    } catch (error: any) {
      console.error('Erreur lors du changement de statut:', error);
      showToast(`Erreur: ${error.message}`, 'error');
      setError(error.message);
    } finally {
      setUpdatingStatus(null);
      closeConfirmModal();
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer cette offre ? Cette action est irréversible.')) return;
    
    try {
      setDeletingOffer(id);
      await apiService.deleteOffer(id);
      
      setOffers(prevOffers => prevOffers.filter(offer => offer.id !== id));
      showToast('Offre supprimée avec succès', 'success');
      setTotalItems(prev => prev - 1);
      
      await fetchOffers();
      
    } catch (error: any) {
      console.error('Erreur lors de la suppression:', error);
      showToast(`Erreur lors de la suppression: ${error.message}`, 'error');
    } finally {
      setDeletingOffer(null);
    }
  };


  const navigate = useNavigate();
    const handleViewClick = (offer: Offer) => {
    // Extraire le domaine et le niveau de l'offre
    const domaine = offer.domaine || '';
    const niveau = offer.niveauDemande || '';
    const email=offer.email;
    
    // Convertir le niveau en format numérique si nécessaire
    // const niveauNumerique = convertirNiveauEnNumerique(niveau);
    
    // Rediriger vers AdminStudentsSpecialite avec les paramètres
    navigate('/admin/students-specialite', {
      state: {
        domaine: domaine,
        niveau: niveau,
        offerId: offer.id,
        email:email
      }
    });
  };

  const getNiveauColor = (niveau: string) => {
    const colors: Record<string, string> = {
      'L1': 'bg-blue-100 text-blue-800 border-blue-200',
      'L2': 'bg-emerald-100 text-emerald-800 border-emerald-200',
      'L3': 'bg-purple-100 text-purple-800 border-purple-200',
      'M1': 'bg-amber-100 text-amber-800 border-amber-200',
      'M2': 'bg-rose-100 text-rose-800 border-rose-200'
    };
    return colors[niveau] || 'bg-gray-100 text-gray-800 border-gray-200';
  };

  // Stats
  const stats = useMemo(() => ({
    total: offers.length,
    public: offers.filter(o => o.status === 'public').length,
    prive: offers.filter(o => o.status === 'prive').length,
    remunere: offers.filter(o => o.remunerer).length
  }), [offers]);

  // Columns
  const columns: GridColDef<Offer>[] = useMemo(() => [
    {
      field: 'entreprise',
      headerName: 'Entreprise',
      flex: 1.2,
      minWidth: 180,
      filterable: true,
      renderCell: (params) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center text-white font-bold shadow-md">
            {params.value.charAt(0)}
          </div>
          <span className="font-semibold text-gray-900">{params.value}</span>
        </div>
      )
    },
    {
      field: 'sujet_Stage',
      headerName: 'Titre',
      flex: 1.5,
      minWidth: 200,
      filterable: true,
      renderCell: (params) => (
        <p className="font-medium text-gray-900 line-clamp-2">{params.value}</p>
      )
    },
    {
      field: 'domaine',
      headerName: 'Domaine',
      flex: 0.8,
      minWidth: 120,
      filterable: true,
      type: 'singleSelect',
      valueOptions: ['DSI', 'RSS', 'DWM', 'GIM', 'GE'],
      renderCell: (params) => (
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-blue-700 rounded-lg font-semibold text-sm border border-blue-100">
          <BookOpen size={14} />
          {params.value}
        </span>
      )
    },
    {
      field: 'niveauDemande',
      headerName: 'Niveau',
      flex: 0.7,
      minWidth: 100,
      filterable: true,
      type: 'singleSelect',
      valueOptions: ['L1', 'L2', 'L3', 'M1', 'M2'],
      renderCell: (params) => (
        <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-bold border ${getNiveauColor(params.value)}`}>
          <Layers size={14} />
          {params.value}
        </span>
      )
    },
    {
      field: 'duree',
      headerName: 'Durée',
      flex: 0.8,
      minWidth: 110,
      filterable: true,
      renderCell: (params) => (
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 text-emerald-700 rounded-lg text-sm font-medium border border-emerald-100">
          <Clock size={14} />
          {params.value}
        </span>
      )
    },
    {
      field: 'remunerer',
      headerName: 'Rémunéré',
      flex: 0.7,
      minWidth: 100,
      filterable: true,
      type: 'singleSelect',
      valueOptions: [
        { value: true, label: 'Oui' },
        { value: false, label: 'Non' }
      ],
      renderCell: (params) => params.value ? (
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-green-50 text-green-700 rounded-lg text-sm font-semibold border border-green-100">
          <Check size={14} />
          Oui
        </span>
      ) : (
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-red-50 text-red-700 rounded-lg text-sm font-semibold border border-red-100">
          <X size={14} />
          Non
        </span>
      )
    },
    // {
    //   field: 'status',
    //   headerName: 'Statut',
    //   flex: 0.8,
    //   minWidth: 110,
    //   filterable: true,
    //   type: 'singleSelect',
    //   valueOptions: [
    //     { value: 'public', label: 'Public' },
    //     { value: 'prive', label: 'Privé' }
    //   ],
    //   renderCell: (params) => params.value === 'public' ? (
    //     <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-green-50 text-green-700 rounded-lg text-sm font-bold border border-green-200">
    //       <Globe size={14} />
    //       Public
    //     </span>
    //   ) : (
    //     <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-amber-50 text-amber-700 rounded-lg text-sm font-bold border border-amber-200">
    //       <Lock size={14} />
    //       Privé
    //     </span>
    //   )
    // },
    {
      field: 'actions',
      headerName: 'Actions',
      flex: 0.8,
      minWidth: 120,
      sortable: false,
      filterable: false,
      renderCell: (params) => (
        <div className="flex items-center gap-1">
          <button 
            onClick={() => handleViewClick(params.row)}
            className="p-2 text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-all"
            title="Voir étudiants éligibles"
          >
            <Eye size={18} />
          </button>
          
          <button 
            onClick={() => openConfirmModal(params.row)}
            disabled={params.row.status === 'public' || updatingStatus === params.row.id}
            className={`p-2 rounded-lg transition-all ${
              params.row.status === 'public' 
                ? 'text-gray-400 cursor-not-allowed' 
                : 'text-green-600 hover:text-green-700 hover:bg-green-50'
            }`}
            title={params.row.status === 'public' ? 'Déjà publique' : 'Rendre publique'}
          >
            {updatingStatus === params.row.id ? (
              <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
            ) : (
              <Check size={18} />
            )}
          </button>
          
          <button 
            onClick={() => handleDelete(params.row.id)}
            disabled={deletingOffer === params.row.id}
            className="p-2 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-all disabled:opacity-50"
            title="Supprimer"
          >
            {deletingOffer === params.row.id ? (
              <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
            ) : (
              <Trash2 size={18} />
            )}
          </button>
        </div>
      )
    }
  ], [updatingStatus, deletingOffer]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 sm:p-6 lg:p-8">
      <ToastContainer />
      
      <div className="max-w-7xl mx-auto">
        {/* Header Premium */}
  


        {/* Error Alert */}
        {error && (
          <div className="mb-6 bg-white rounded-2xl shadow-lg border-2 border-red-200 overflow-hidden">
            <div className="bg-gradient-to-r from-red-500 to-red-600 p-4">
              <div className="flex items-center gap-3 text-white">
                <AlertCircle size={24} />
                <p className="font-bold text-lg">Erreur</p>
              </div>
            </div>
            <div className="p-4">
              <p className="text-red-700">{error}</p>
            </div>
          </div>
        )}

      
      <Box sx={{  }}>
          <div className="p-6 border-b border-gray-200 bg-gray-50">
            <div className="flex items-center justify-between">
                
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Liste des Offres</h2>
                  {/* <p className="text-sm text-gray-600 mt-1">
                    Cliquez sur l'icône ☰ pour filtrer chaque colonne
                  </p> */}
                </div>
              {/* <div className="text-3xl font-bold text-gray-900">
                {offers.length}
              </div> */}
            </div>
          </div>
          

          
            <DataGrid
              rows={offers.map(o => ({ ...o, id: o.id }))}
              columns={columns}
              loading={loading}
              
              paginationMode="server"
              rowCount={totalItems}
              pageSizeOptions={[5, 10, 25, 50, 100]}
              paginationModel={{
                page: filters.page,
                pageSize: filters.pageSize,
              }}
              onPaginationModelChange={(model) => {
                setFilters(prev => ({
                  ...prev,
                  page: model.page,
                  pageSize: model.pageSize
                }));
              }}

              filterMode="client"
              filterModel={filters.filterModel}
              onFilterModelChange={(newFilterModel) => {
                setFilters(prev => ({
                  ...prev,
                  filterModel: newFilterModel
                }));
              }}

              disableRowSelectionOnClick

              slots={{
                toolbar: GridToolbar
              }}
              slotProps={{
                toolbar: {
                  showQuickFilter: true,
                  quickFilterProps: { debounceMs: 500 }
                }
              }}

              sx={{
                border: 0,
                '& .MuiDataGrid-cell:focus': {
                  outline: 'none',
                },
                '& .MuiDataGrid-row:hover': {
                  backgroundColor: '#f0f9ff',
                },
                '& .MuiDataGrid-columnHeaders': {
                  backgroundColor: '#f9fafb',
                  fontWeight: 700,
                  fontSize: '0.875rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  color: '#374151',
                  borderBottom: '2px solid #e5e7eb'
                }
              }}
            />
          </Box>

          <div className="p-6 bg-gradient-to-r from-gray-50 to-gray-100 border-t-2 border-gray-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Briefcase className="text-blue-600" size={20} />
                </div>
                <p className="text-gray-700">
                  Affichage de <span className="font-bold text-gray-900">{offers.length}</span> offre(s)
                </p>
              </div>
              <p className="text-sm text-gray-600">
                {stats.public} publique(s) • {stats.prive} privée(s)
              </p>
            </div>
          </div>
        </div>

      {/* Modal de Confirmation */}
      {showConfirmModal && offerToUpdate && newStatus && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
          <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden">
            <div className="px-6 py-5 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white/20 rounded-xl">
                    <AlertTriangle size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">Confirmation</h3>
                    <p className="text-blue-100 text-sm mt-1">Rendre l'offre publique</p>
                  </div>
                </div>
                <button onClick={closeConfirmModal} className="p-2 hover:bg-white/20 rounded-lg">
                  <X size={20} />
                </button>
              </div>
            </div>
            
            <div className="p-6">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-lg">
                  {offerToUpdate.entreprise.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-lg">{offerToUpdate.sujet_Stage}</h4>
                  <p className="text-sm text-gray-600">{offerToUpdate.entreprise}</p>
                </div>
              </div>
              
              <div className="bg-blue-50 border-2 border-blue-200 rounded-2xl p-4 mb-6">
                <div className="flex items-start gap-3">
                  <Globe className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-bold text-blue-900 mb-2">Impact du changement</p>
                    <ul className="text-sm text-blue-700 space-y-2">
                      <li>✓ L'offre sera visible par tous les étudiants</li>
                      <li>✓ Le changement est immédiat</li>
                      <li>✓ Les étudiants pourront postuler</li>
                    </ul>
                  </div>
                </div>
              </div>
              
              <div className="flex gap-3">
                <button
                  onClick={closeConfirmModal}
                  disabled={updatingStatus === offerToUpdate.id}
                  className="flex-1 px-4 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 font-semibold"
                >
                  Annuler
                </button>
                <button
                  onClick={confirmStatusChange}
                  disabled={updatingStatus === offerToUpdate.id}
                  className="flex-1 px-4 py-3 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-xl hover:from-green-700 hover:to-green-800 font-semibold shadow-lg"
                >
                  {updatingStatus === offerToUpdate.id ? 'Traitement...' : 'Confirmer'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}