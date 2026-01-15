// import React, { useState, useEffect } from 'react';
// import apiService from './apiserver';
// import { Company, CompanyForm, PaginatedResponse } from './types';
// import {
//   Search,
//   Plus,
//   Edit2,
//   Trash2,
//   Eye,
//   Building2,
//   Mail,
//   Phone,
//   Users,
//   Briefcase,
//   CheckCircle,
//   ChevronLeft,
//   ChevronRight,
//   X,
//   Save,
//   Filter,
//   Download,
//   MoreVertical,
//   Star,
//   Calendar,
//   Clock,
//   AlertCircle,
//   ChevronDown,
//   ChevronUp,
//   Loader2,
//   ChevronLast,
//   ChevronFirst,
// } from 'lucide-react';

// export default function AdminCompany() {
//   const [companies, setCompanies] = useState<Company[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [verifiedFilter, setVerifiedFilter] = useState<'all' | 'verified' | 'unverified'>('all');
//   const [currentPage, setCurrentPage] = useState(1);
//   const [totalPages, setTotalPages] = useState(1);
//   const [totalItems, setTotalItems] = useState(0);
//   const [pageSize, setPageSize] = useState(10);
  
//   const [showModal, setShowModal] = useState(false);
//   const [modalMode, setModalMode] = useState<'view' | 'edit' | 'add'>('view');
//   const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);
//   const [newCompany, setNewCompany] = useState<Partial<Company>>({
//     raisonSociale: '',
//     domaineActivite: '',
//     contact: '',
//     email: '',
//   });

//   const [showFilters, setShowFilters] = useState(false);
//   const [sortBy, setSortBy] = useState<'name' | 'date'>('name');
//   const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

//   const [importLoading, setImportLoading] = useState(false);
//   const fileInputRef = React.useRef<HTMLInputElement>(null);


//   // Ajout du délai pour la recherche
//   const [searchTimeout, setSearchTimeout] = useState<NodeJS.Timeout | null>(null);

//   useEffect(() => {
//     fetchCompanies();
//   }, [currentPage, verifiedFilter, sortBy, sortOrder, pageSize]);

//   useEffect(() => {
//     // Debounce pour la recherche
//     if (searchTimeout) {
//       clearTimeout(searchTimeout);
//     }
    
//     const timeout = setTimeout(() => {
//       if (currentPage !== 1) {
//         setCurrentPage(1);
//       } else {
//         fetchCompanies();
//       }
//     }, 500);

//     setSearchTimeout(timeout);

//     return () => {
//       if (searchTimeout) {
//         clearTimeout(searchTimeout);
//       }
//     };
//   }, [searchTerm]);

//   const fetchCompanies = async () => {
//     try {
//       setLoading(true);
//       const params: any = {
//         page: currentPage,
//         page_size: pageSize,
//         search: searchTerm || undefined,
//         is_verified: verifiedFilter === 'verified' ? true : verifiedFilter === 'unverified' ? false : undefined,
//         ordering: sortOrder === 'asc' ? sortBy : `-${sortBy}`,
//       };
      
//       const response = await apiService.getCompanies(params) as PaginatedResponse<Company>;
      
//       setCompanies(response.results || []);
//       setTotalPages(response.pagination?.total_pages || 1);
//       setTotalItems(response.pagination?.count || 0);
//     } catch (error) {
//       console.error('Erreur lors du chargement des entreprises:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleDelete = async (id: string) => {
//     if (!confirm('Êtes-vous sûr de vouloir supprimer cette entreprise ?')) return;
    
//     try {
//       await apiService.deleteCompany(id);
//       fetchCompanies();
//     } catch (error) {
//       console.error('Erreur lors de la suppression:', error);
//       alert('Erreur lors de la suppression');
//     }
//   };

//   const handleView = (company: Company) => {
//     setSelectedCompany(company);
//     setModalMode('view');
//     setShowModal(true);
//   };

//   const handleAddCompany = () => {
//     // setNewCompany({
//     //   raisonSociale: '',
//     //   domaineActivite: '',
//     //   contact: '',
//     //   email: '',
//     // });
//     setModalMode('add');
//     setShowModal(true);
//   };



  

//   const handleSaveCompany = async () => {
//     try {
//       if (!newCompany.raisonSociale || !newCompany.email) {
//         alert('Veuillez remplir les champs obligatoires (Raison sociale et Email)');
//         return;
//       }

//       if (modalMode === 'add') {
//         const companyData = {
//           raisonSociale: newCompany.raisonSociale,
//           email: newCompany.email,
//           contact: newCompany.contact,
//           domaineActivite: newCompany.domaineActivite,
//           user_type: "entreprise",
//           password: "12345"
//         };

//         await apiService.createCompany(companyData as CompanyForm);
//         alert('Entreprise ajoutée avec succès');
//       } else if (modalMode === 'edit' && selectedCompany) {
//         await apiService.updateCompany(selectedCompany.id, newCompany as Company);
//         alert('Entreprise modifiée avec succès');
//       }

//       setShowModal(false);
//       fetchCompanies();
//     } catch (error) {
//       console.error('Erreur lors de la sauvegarde:', error);
//       alert('Erreur lors de la sauvegarde');
//     }
//   };

//   const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
//     const { name, value, type } = e.target;
    
//     setNewCompany(prev => ({
//       ...prev,
//       [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
//     }));
//   };

//   const handleEdit = (company: Company) => {
//     setSelectedCompany(company);
//     setNewCompany({ ...company });
//     setModalMode('edit');
//     setShowModal(true);
//   };

//   const handleToggleSort = (field: 'name' | 'date') => {
//     if (sortBy === field) {
//       setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
//     } else {
//       setSortBy(field);
//       setSortOrder('asc');
//     }
//   };

//   const getSortIcon = (field: 'name' | 'date') => {
//     if (sortBy !== field) return null;
//     return sortOrder === 'asc' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />;
//   };

//   // Génération des numéros de page
//   const getPageNumbers = () => {
//     const pages = [];
//     const maxVisiblePages = 5;
    
//     let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
//     let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
    
//     if (endPage - startPage + 1 < maxVisiblePages) {
//       startPage = Math.max(1, endPage - maxVisiblePages + 1);
//     }
    
//     for (let i = startPage; i <= endPage; i++) {
//       pages.push(i);
//     }
    
//     return pages;
//   };

//   // Calcul des éléments affichés
//   const getDisplayRange = () => {
//     const start = (currentPage - 1) * pageSize + 1;
//     const end = Math.min(currentPage * pageSize, totalItems);
//     return { start, end };
//   };

//   // Fonction pour obtenir le titre du modal
//   const getModalTitle = () => {
//     switch (modalMode) {
//       case 'view':
//         return 'Détails de l\'entreprise';
//       case 'add':
//         return 'Ajouter une entreprise';
//       case 'edit':
//         return 'Modifier l\'entreprise';
//       default:
//         return 'Détails';
//     }
//   };


//    const handlePageChange = (page: number) => {
//       if (page < 1 || page > totalPages) return;
//       setCurrentPage(page);
//       window.scrollTo({ top: 0, behavior: 'smooth' });
//     };
  
//     const handleSearch = (e: React.FormEvent) => {
//       e.preventDefault();
//       setCurrentPage(1);
//     };



//     const handleImportExcel = async (e: React.ChangeEvent<HTMLInputElement>) => {
//   if (!e.target.files || e.target.files.length === 0) return;

//   const file = e.target.files[0];

//   try {
//     setImportLoading(true);
//     await apiService.importEntreprises(file);
//     alert("Importation Excel réussie ✅");
//     fetchCompanies();
//   } catch (error) {
//     console.error("Erreur import Excel :", error);
//     alert("Erreur lors de l'import ❌");
//   } finally {
//     setImportLoading(false);
//     e.target.value = "";
//   }
// };


//   return (
//     <div className="min-h-screen bg-gray-50">
//       {/* Header avec fond gradient */}
//        <div className="flex flex-col m-10 md:flex-row md:items-center justify-between gap-6">
//           <div>
//             <h1 className="text-3xl font-bold text-gray-900">Gestion des Entreprise </h1>
           
//           </div>
          
//           <div className="flex items-center gap-3">
//             <button
//               onClick={handleAddCompany}
//               className="inline-flex items-center px-5 py-3 bg-white text-blue-600 font-semibold rounded-lg hover:bg-blue-50 transition-colors duration-200 shadow-lg hover:shadow-xl"
//             >
//               <Plus className="w-5 h-5 mr-2" />
//               Nouvelle entreprise
//             </button>
            
//           </div>
//         </div>

//         <div className="flex items-center gap-3">
//   {/* IMPORT EXCEL */}
//       <button
//         onClick={() => fileInputRef.current?.click()}
//         className="inline-flex items-center px-5 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition shadow-lg"
//       >
//         {importLoading ? (
//           <Loader2 className="w-5 h-5 mr-2 animate-spin" />
//         ) : (
//           <Download className="w-5 h-5 mr-2" />
//         )}
//         Importer Excel
//       </button>

//       <input
//         type="file"
//         ref={fileInputRef}
//         accept=".xlsx,.xls"
//         onChange={handleImportExcel}
//         className="hidden"
//       />

//       {/* AJOUT ENTREPRISE */}
//       <button
//         onClick={handleAddCompany}
//         className="inline-flex items-center px-5 py-3 bg-white text-blue-600 font-semibold rounded-lg hover:bg-blue-50 transition shadow-lg"
//       >
//         <Plus className="w-5 h-5 mr-2" />
//         Nouvelle entreprise
//       </button>
//     </div>

      

      

//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 -mt-4">
//         {/* Carte de statistiques */}
//         <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
         

          

          

          
//         </div>

//         {/* Barre de filtres et actions */}
        

//         {/* Liste des entreprises */}
//         <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
//           {loading && !searchTerm ? (
//             <div className="flex flex-col items-center justify-center py-20">
//               <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mb-4"></div>
//               <p className="text-gray-600">Chargement des entreprises...</p>
//             </div>
//           ) : companies.length === 0 ? (
//             <div className="text-center py-16">
//               <Building2 className="w-20 h-20 text-gray-300 mx-auto mb-4" />
//               <h3 className="text-lg font-medium text-gray-900 mb-2">Aucune entreprise trouvée</h3>
//               <p className="text-gray-500 mb-6">
//                 {searchTerm ? `Aucun résultat pour "${searchTerm}"` : 'Commencez par ajouter votre première entreprise'}
//               </p>
//               <button
//                 onClick={handleAddCompany}
//                 className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
//               >
//                 <Plus className="w-5 h-5 mr-2" />
//                 Ajouter une entreprise
//               </button>
//             </div>
//           ) : (
//             <>
//               <div className="overflow-x-auto">
//                 <table className="w-full">
//                   <thead>
//                     <tr className="bg-gray-50">
                       
//                   <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">

//                         <div className="flex items-center">
//                           Entreprise
//                           {/* <span className="ml-2">{getSortIcon('name')}</span> */}
//                         </div>
//                       </th>
//                     <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
//                         Contact
//                       </th>
                    
                   
//                     {/* <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
//                         Actions
//                       </th> */}
//                     </tr>
//                   </thead>
//                   <tbody className="divide-y divide-gray-100">
//                     {companies.map((company) => (
//                       <tr 
//                         key={company.id} 
//                        className="hover:bg-gray-50/80 transition-colors group"                      >
//                         <td className="px-6 py-4">
//                           <div className="flex items-center">
//                             <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl flex items-center justify-center">
//                               <Building2 className="w-6 h-6 text-blue-600" />
//                             </div>
//                             <div className="ml-4">
//                               <div className="text-sm font-semibold text-gray-900">
//                                 {company.Entreprise_d_accueil}
//                               </div>
//                               <div className="text-sm text-gray-500">
//                                 {company.Nom_premiere_personne_responsable}
//                               </div>
//                               <div className="flex items-center mt-1 text-xs text-gray-400">
//                                 <Calendar className="w-3 h-3 mr-1" />
//                                 {/* {company.createdAt ? new Date(company.createdAt).toLocaleDateString('fr-FR') : 'Date inconnue'} */}
//                               </div>
//                             </div>
//                           </div>
//                         </td>
//                         <td className="px-6 py-4">
//                           <div className="space-y-1">
//                             <div className="flex items-center">
//                               <Mail className="w-4 h-4 mr-2 text-gray-400" />
//                               <span className="text-sm text-gray-900">{company.email}</span>
//                             </div>
//                             <div className="flex items-center">
//                               <Phone className="w-4 h-4 mr-2 text-gray-400" />
//                               <span className="text-sm text-gray-900">{company.tel}</span>
//                             </div>
//                           </div>
//                         </td>
                        
                       
                      
//                         <td className="px-6 py-4 text-right"> 

//                           <span className="text-sm text-gray-900">{company.commentaire}</span>
//                          </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>

//               {/* Pagination améliorée */}
//              <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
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
//                     <option value="2">2</option>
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
//             </>
//           )}
//         </div>
//       </div>

//       {/* Modal */}
//       {showModal && (
//         <div className="fixed inset-0 z-50 overflow-y-auto">
//           <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:p-0">
//             <div
//               className="fixed inset-0 transition-opacity bg-gray-900 bg-opacity-75 backdrop-blur-sm"
//               onClick={() => setShowModal(false)}
//             />
            
//             <div className="relative inline-block w-full max-w-2xl p-0 my-8 overflow-hidden text-left align-middle transition-all transform">
//               <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
//                 {/* En-tête du modal */}
//                 <div className="bg-gradient-to-r from-blue-600 to-indigo-700 px-6 py-4">
//                   <div className="flex items-center justify-between">
//                     <div>
//                       <h3 className="text-xl font-bold text-white">
//                         {getModalTitle()}
//                       </h3>
//                       {modalMode === 'view' && selectedCompany && (
//                         <p className="text-blue-100 text-sm mt-1">
//                           ID: {selectedCompany.id}
//                         </p>
//                       )}
//                     </div>
//                     <button
//                       onClick={() => setShowModal(false)}
//                       className="text-white hover:text-blue-100 transition-colors"
//                     >
//                       <X className="w-6 h-6" />
//                     </button>
//                   </div>
//                 </div>

//                 {/* Contenu du modal */}
//                 <div className="p-6">
//                   {modalMode === 'view' && selectedCompany ? (
//                     <div className="space-y-6">
//                       <div className="flex items-start space-x-4">
//                         <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl flex items-center justify-center">
//                           <Building2 className="w-8 h-8 text-blue-600" />
//                         </div>
//                         <div className="flex-1">
//                           <h4 className="text-lg font-semibold text-gray-900">
//                             {selectedCompany.raisonSociale}
//                           </h4>
//                           <p className="text-sm text-gray-500">{selectedCompany.domaineActivite}</p>
//                           <div className="mt-2">
//                             <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
//                               <CheckCircle className="w-3 h-3 mr-1" />
//                               Entreprise active
//                             </span>
//                           </div>
//                         </div>
//                       </div>

//                       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                         <div className="space-y-4">
//                           <div>
//                             <label className="block text-sm font-medium text-gray-500 mb-1">
//                               Contact principal
//                             </label>
//                             <p className="text-sm font-medium text-gray-900">{selectedCompany.contact}</p>
//                           </div>
//                           <div>
//                             <label className="block text-sm font-medium text-gray-500 mb-1">
//                               Email
//                             </label>
//                             <p className="text-sm font-medium text-gray-900">{selectedCompany.email}</p>
//                           </div>
//                         </div>
//                         <div className="space-y-4">
//                           <div>
//                             <label className="block text-sm font-medium text-gray-500 mb-1">
//                               Domaine d'activité
//                             </label>
//                             <p className="text-sm font-medium text-gray-900">{selectedCompany.domaineActivite}</p>
//                           </div>
//                           <div>
//                             <label className="block text-sm font-medium text-gray-500 mb-1">
//                               Date d'inscription
//                             </label>
//                             <p className="text-sm font-medium text-gray-900">
//                               {/* {selectedCompany.createdAt ? new Date(selectedCompany.createdAt).toLocaleDateString('fr-FR') : 'Non spécifiée'} */}
//                             </p>
//                           </div>
//                         </div>
//                       </div>

//                       <div className="pt-6 border-t border-gray-200">
//                         <h5 className="text-sm font-medium text-gray-700 mb-4">Statistiques</h5>
//                         <div className="grid grid-cols-2 gap-4">
//                           <div className="bg-blue-50 rounded-lg p-4 text-center">
//                             <Briefcase className="w-8 h-8 text-blue-600 mx-auto mb-2" />
//                             <div className="text-2xl font-bold text-blue-600">0</div>
//                             <div className="text-sm text-gray-600">Offres actives</div>
//                           </div>
//                           <div className="bg-green-50 rounded-lg p-4 text-center">
//                             <Users className="w-8 h-8 text-green-600 mx-auto mb-2" />
//                             <div className="text-2xl font-bold text-green-600">0</div>
//                             <div className="text-sm text-gray-600">Stagiaires</div>
//                           </div>
//                         </div>
//                       </div>
//                     </div>
//                   ) : (
//                     <div className="space-y-6">
//                       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                         <div>
//                           <label className="block text-sm font-medium text-gray-700 mb-2">
//                             Raison sociale <span className="text-red-500">*</span>
//                           </label>
//                           <input
//                             type="text"
//                             name="raisonSociale"
//                             value={newCompany.raisonSociale || ''}
//                             onChange={handleInputChange}
//                             className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
//                             placeholder="Nom de l'entreprise"
//                             required
//                           />
//                         </div>

//                         <div>
//                           <label className="block text-sm font-medium text-gray-700 mb-2">
//                             Domaine d'activité
//                           </label>
//                           <input
//                             type="text"
//                             name="domaineActivite"
//                             value={newCompany.domaineActivite || ''}
//                             onChange={handleInputChange}
//                             className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
//                             placeholder="Informatique, Commerce..."
//                           />
//                         </div>

//                         <div>
//                           <label className="block text-sm font-medium text-gray-700 mb-2">
//                             Contact
//                           </label>
//                           <input
//                             type="text"
//                             name="contact"
//                             value={newCompany.contact || ''}
//                             onChange={handleInputChange}
//                             className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
//                             placeholder="Personne à contacter"
//                           />
//                         </div>

//                         <div>
//                           <label className="block text-sm font-medium text-gray-700 mb-2">
//                             Email <span className="text-red-500">*</span>
//                           </label>
//                           <input
//                             type="email"
//                             name="email"
//                             value={newCompany.email || ''}
//                             onChange={handleInputChange}
//                             className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
//                             placeholder="email@entreprise.com"
//                             required
//                           />
//                         </div>
//                       </div>

//                       <div className="pt-4 border-t border-gray-200">
//                         <label className="flex items-center space-x-3">
//                           <input
//                             type="checkbox"
//                             name="is_verified"
//                             // checked={newCompany.is_verified || false}
//                             onChange={handleInputChange}
//                             className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
//                           />
//                           <span className="text-sm font-medium text-gray-700">
//                             Marquer comme entreprise vérifiée
//                           </span>
//                         </label>
//                         <p className="text-sm text-gray-500 mt-1">
//                           Les entreprises vérifiées bénéficient d'un badge de confiance.
//                         </p>
//                       </div>
//                     </div>
//                   )}
//                 </div>

//                 {/* Actions du modal */}
//                 <div className="bg-gray-50 px-6 py-4 border-t border-gray-200">
//                   <div className="flex items-center justify-end space-x-3">
//                     {modalMode === 'view' && (
//                       <>
//                         <button
//                           onClick={() => handleEdit(selectedCompany!)}
//                           className="px-5 py-2.5 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
//                         >
//                           <Edit2 className="w-5 h-5 inline mr-2" />
//                           Modifier
//                         </button>
//                         <button
//                           onClick={() => setShowModal(false)}
//                           className="px-5 py-2.5 bg-white text-gray-700 font-medium border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
//                         >
//                           Fermer
//                         </button>
//                       </>
//                     )}
//                     {(modalMode === 'add' || modalMode === 'edit') && (
//                       <>
//                         <button
//                           onClick={handleSaveCompany}
//                           className="px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all"
//                         >
//                           <Save className="w-5 h-5 inline mr-2" />
//                           {modalMode === 'add' ? 'Créer l\'entreprise' : 'Enregistrer'}
//                         </button>
//                         <button
//                           onClick={() => setShowModal(false)}
//                           className="px-5 py-2.5 bg-white text-gray-700 font-medium border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
//                         >
//                           Annuler
//                         </button>
//                       </>
//                     )}
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }



import React, { useState, useEffect, useMemo } from 'react';
import { GridColDef } from '@mui/x-data-grid';
import { GenericTable } from './components/GenericTable';
import apiService from './apiserver';
import { Company, CompanyForm, PaginatedResponse } from './types';
import {
  Plus,
  Edit2,
  Trash2,
  Building2,
  Mail,
  Phone,
  CheckCircle,
  Calendar,
  X,
  Save,
  Loader2,
  Download,
  ChevronFirst,
  ChevronLeft,
  ChevronRight,
  ChevronLast,
  ChevronUp,
  ChevronDown,
} from 'lucide-react';

export default function AdminCompany() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [totalItems, setTotalItems] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState<'view' | 'edit' | 'add'>('view');
  const [filters, setFilters] = useState<Record<string, any>>({});

  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);
  const [newCompany, setNewCompany] = useState<Partial<Company>>({
    email: '',
  });
  const [importLoading, setImportLoading] = useState(false);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetchCompanies();
  }, [currentPage, pageSize, searchTerm]);

 const fetchCompanies = async () => {
  try {
    setLoading(true);
    const params: any = {
      page: currentPage,
      page_size: pageSize,
      ...filters, // tous les filtres appliqués
    };

    const response = await apiService.getCompanies(params) as PaginatedResponse<Company>;
    setCompanies(response.results || []);
    setTotalItems(response.pagination?.count || 0);
  } catch (error) {
    console.error(error);
  } finally {
    setLoading(false);
  }
};

useEffect(() => {
fetchCompanies();
},[filters])


  const handleDelete = async (id: string) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer cette entreprise ?')) return;
    try {
      await apiService.deleteCompany(id);
      fetchCompanies();
    } catch (error) {
      console.error(error);
      alert('Erreur lors de la suppression');
    }
  };

  const handleEdit = (company: Company) => {
    setSelectedCompany(company);
    setNewCompany({ ...company });
    setModalMode('edit');
    setShowModal(true);
  };

  const handleAdd = () => {
    setModalMode('add');
    // setNewCompany({ raisonSociale: '', domaineActivite: '', contact: '', email: '' });
    setShowModal(true);
  };

  const handleSaveCompany = async () => {
    try {
      if (!newCompany.email) {
        alert('Renseignez les champs obligatoires');
        return;
      }

      if (modalMode === 'add') {
        await apiService.createCompany(newCompany as CompanyForm);
        alert('Entreprise ajoutée');
      } else if (modalMode === 'edit' && selectedCompany) {
        await apiService.updateCompany(selectedCompany.id, newCompany as Company);
        alert('Entreprise modifiée');
      }
      setShowModal(false);
      fetchCompanies();
    } catch (error) {
      console.error(error);
      alert('Erreur lors de la sauvegarde');
    }
  };

  const handleImportExcel = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    const file = e.target.files[0];
    try {
      setImportLoading(true);
      await apiService.importEntreprises(file);
      alert("Importation Excel réussie ✅");
      fetchCompanies();
    } catch (error) {
      console.error(error);
      alert("Erreur lors de l'import ❌");
    } finally {
      setImportLoading(false);
      e.target.value = "";
    }
  };

  const columns: GridColDef<Company>[] = useMemo(() => [
    {
      field: 'Entreprise_d_accueil',
      headerName: "Entreprise d'\accueil",
      flex: 1,
      renderCell: (params) => (
        <div className="flex items-center gap-2">
        
          <span>{params.value}</span>
        </div>
      ),
    },
     {
      field: 'Nom_premiere_personne_responsable',
      headerName: 'Nom premiere personne responsable',
      flex: 1,
      renderCell: (params) => (
        <div className="flex items-center gap-2">
         
          <span>{params.value}</span>
        </div>
      ),
    },
    {
      field: 'tel',
      headerName: 'Contact',
      flex: 1,
      renderCell: (params) => (
        <div className="flex flex-col text-sm">
          <span className="flex items-center gap-1"><Phone className="w-3 h-3" /> {params.value}</span>
        </div>
      ),
    },
    {
      field: 'email',
      headerName: 'email',
      flex: 1,
      renderCell: (params) => (
        <div className="flex flex-col text-sm">
          <span className="flex items-center gap-1"><Mail className="w-3 h-3" /> {params.value}</span>
        </div>
      ),
    },
    {
      field: 'fonction',
      headerName: 'Fonction',
      flex: 1,
      renderCell: (params) => (
        <div className="flex flex-col text-sm">
          <span className="flex items-center gap-1"> {params.value}</span>
        </div>
      ),
    },

     {
      field: 'commentaire',
      headerName: 'Commentaire',
      flex: 1,
      renderCell: (params) => (
        <div className="flex flex-col text-sm">
          <span className="flex items-center gap-1"> {params.value}</span>
        </div>
      ),
    },

    {
      field: 'accord_Convention',
      headerName: 'Accord Convention',
      flex: 1,
      renderCell: (params) => (
        <div className="flex flex-col text-sm">
          <span className="flex items-center gap-1">{params.value}</span>
        </div>
      ),
    },

    {
      field: 'actions',
      headerName: 'Actions',
      width: 120,
      sortable: false,
      filterable: false,
      renderCell: (params) => (
        <div className="flex gap-2">
          <button onClick={() => handleEdit(params.row)} className="text-blue-600 hover:text-blue-800">
            <Edit2 className="w-4 h-4" />
          </button>
          <button onClick={() => handleDelete(params.row.id)} className="text-red-600 hover:text-red-800">
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      ),
    },
  ], []);

  return (
    <div className="min-h-screen p-6 bg-gray-50">
      <div className="flex items-center gap-3 mb-6">
        <button
          onClick={handleAdd}
          className="inline-flex items-center px-5 py-3 bg-white text-blue-600 font-semibold rounded-lg hover:bg-blue-50"
        >
          <Plus className="w-5 h-5 mr-2" />
          Nouvelle entreprise
        </button>

        <button
          onClick={() => fileInputRef.current?.click()}
          className="inline-flex items-center px-5 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700"
        >
          {importLoading ? <Loader2 className="w-5 h-5 mr-2 animate-spin" /> : <Download className="w-5 h-5 mr-2" />}
          Importer Excel
        </button>
        <input
          type="file"
          ref={fileInputRef}
          accept=".xlsx,.xls"
          onChange={handleImportExcel}
          className="hidden"
        />
      </div>

      <GenericTable
          rows={companies}
          columns={columns}
          loading={loading}
          pagination={{ total: totalItems, page: currentPage - 1, pageSize }}
          onPageChange={(p) => setCurrentPage(p + 1)}
          onPageSizeChange={(size) => setPageSize(size)}
          filterMode="server"
          onFilterModelChange={(model) => {
          setFilters(prevFilters => {
            const updatedFilters: Record<string, any> = { ...prevFilters };
            model.items.forEach(item => {
              if (item.value) {
                updatedFilters[item.field] = item.value;
              } else {
                delete updatedFilters[item.field]; // supprimer filtre vide
              }
            });
            setCurrentPage(1);
            return updatedFilters;
          });
        }}


        />



      {/* Modal (vue/ajout/modification) */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900 bg-opacity-50">
          <div className="bg-white w-full max-w-2xl rounded-2xl p-6 relative">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold">{modalMode === 'view' ? 'Détails' : modalMode === 'add' ? 'Ajouter' : 'Modifier'} l'entreprise</h3>
              <button onClick={() => setShowModal(false)}><X className="w-6 h-6" /></button>
            </div>
            {(modalMode === 'add' || modalMode === 'edit') && (
              <div className="space-y-4">
                <input
                  type="text"
                  name="raisonSociale"
                  value={ ''}
                  onChange={(e) => setNewCompany(prev => ({ ...prev, raisonSociale: e.target.value }))}
                  placeholder="Raison sociale"
                  className="w-full px-4 py-2 border rounded"
                />
                <input
                  type="text"
                  name="domaineActivite"
                  value={ ''}
                  onChange={(e) => setNewCompany(prev => ({ ...prev, domaineActivite: e.target.value }))}
                  placeholder="Domaine d'activité"
                  className="w-full px-4 py-2 border rounded"
                />
                <input
                  type="text"
                  name="contact"
                  value={  ''}
                  onChange={(e) => setNewCompany(prev => ({ ...prev, contact: e.target.value }))}
                  placeholder="Contact"
                  className="w-full px-4 py-2 border rounded"
                />
                <input
                  type="email"
                  name="email"
                  value={newCompany.email || ''}
                  onChange={(e) => setNewCompany(prev => ({ ...prev, email: e.target.value }))}
                  placeholder="Email"
                  className="w-full px-4 py-2 border rounded"
                />
                <div className="flex justify-end gap-3 mt-2">
                  <button onClick={() => setShowModal(false)} className="px-4 py-2 bg-gray-200 rounded">Annuler</button>
                  <button onClick={handleSaveCompany} className="px-4 py-2 bg-blue-600 text-white rounded">{modalMode === 'add' ? 'Créer' : 'Enregistrer'}</button>
                </div>
              </div>
            )}
            {modalMode === 'view' && selectedCompany && (
              <div>
                <p><strong>Raison sociale:</strong> {}</p>
                <p><strong>Domaine:</strong> {}</p>
                <p><strong>Contact:</strong> {}</p>
                <p><strong>Email:</strong> {selectedCompany.email}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
