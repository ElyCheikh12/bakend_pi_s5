// // import React, { useState, useEffect } from 'react';
// // import apiService from './apiserver';
// // import type { Offer } from './types';
// // import { Check, X, Trash2, Briefcase, Info } from 'lucide-react';
// // import { toast } from 'react-toastify';
// // import Box from '@mui/material/Box';
// // import { DataGrid, GridColDef, GridToolbar } from '@mui/x-data-grid';
// // import Chip from '@mui/material/Chip';
// // import { useNavigate } from 'react-router-dom';
// // import Button from '@mui/material/Button';
// // import { Tooltip } from '@mui/material';

// // import AdminStudentsSpecialite from './AdminStudentsSpecialtite';

// // export default function AdminOffre() {
// //   const [offers, setOffers] = useState<Offer[]>([]);
// //   const [loading, setLoading] = useState(true);
// //   const [filters, setFilters] = useState({ page: 0, pageSize: 10 });
// //   const [updatingStatus, setUpdatingStatus] = useState<number | null>(null);
// //   const [deletingOffer, setDeletingOffer] = useState<number | null>(null);
// //   const [selectedOffer, setSelectedOffer] = useState<Offer | null>(null);
// //   const navigate = useNavigate();

// //   const fetchOffers = async () => {
// //     try {
// //       setLoading(true);
// //       const res = await apiService.getOffers({ page: filters.page + 1, page_size: filters.pageSize });
// //       const results = Array.isArray(res.results) ? res.results : Array.isArray(res) ? res : [];
// //       setOffers(results.map(o => ({ ...o, status: o.status || 'prive' })));
// //     } catch (err: any) {
// //       console.error(err);
// //       toast.error('Erreur lors du chargement des offres');
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   useEffect(() => { fetchOffers(); }, [filters.page, filters.pageSize]);

// //   const handleViewClick = (offer: Offer) => {
// //     setSelectedOffer(offer);
// //   };

  

// //   const handleDelete = async (id: number) => {
// //     if (!confirm('Supprimer cette offre ?')) return;
// //     try {
// //       setDeletingOffer(id);
// //       await apiService.deleteOffer(id);
// //       setOffers(prev => prev.filter(o => o.id !== id));
// //       if (selectedOffer?.id === id) setSelectedOffer(null);
// //       toast.success('Offre supprimée');
// //     } catch (err: any) {
// //       toast.error('Erreur lors de la suppression');
// //     } finally {
// //       setDeletingOffer(null);
// //     }
// //   };

// //   const getNiveauColor = (niveau: string) => {
// //     switch (niveau) {
// //       case 'L1': return 'primary';
// //       case 'L2': return 'success';
// //       case 'L3': return 'secondary';
// //       default: return 'default';
// //     }
// //   };

// //   const columns: GridColDef<Offer>[] = [
// //     { field: 'entreprise', headerName: 'Entreprise', flex: 1 },
// //     { field: 'sujet_Stage', headerName: 'Titre', flex: 1.5 },
// //     { field: 'domaine', headerName: 'Domaine', flex: 1 },
// //     {
// //       field: 'niveauDemande',
// //       headerName: 'Niveau',
// //       flex: 0.7,
// //       renderCell: (p) => <Chip label={p.value} color={getNiveauColor(p.value)} size="small" />
// //     },
// //     { field: 'duree', headerName: 'Durée', flex: 0.8 },
   
// //     {
// //       field: 'View',
// //       headerName: 'Étudiants',
// //       flex: 1,
// //       sortable: false,
// //       filterable: false,
// //       renderCell: (p) => (
// //         <Tooltip title={`Voir étudiants pour ${p.row.entreprise}`}>
// //           <Button
// //             variant="contained"
// //             size="small"
// //             onClick={() => handleViewClick(p.row)}
// //             sx={{
// //               textTransform: 'none',
// //               fontSize: '0.75rem',
// //               backgroundColor: '#4f46e5',
// //               '&:hover': {
// //                 backgroundColor: '#4338ca'
// //               },
// //               borderRadius: '0.5rem',
// //               boxShadow: 'none',
// //             }}
// //           >
// //             Voir étudiants
// //           </Button>
// //         </Tooltip>
// //       )
// //     },
// //     {
// //       field: 'actions',
// //       headerName: 'Actions',
// //       flex: 0.8,
// //       sortable: false,
// //       filterable: false,
// //       renderCell: (p) => (
// //         <div className="flex gap-2">
// //           <Tooltip title="Supprimer l'offre">
// //             <button
// //               onClick={() => handleDelete(p.row.id)}
// //               disabled={deletingOffer === p.row.id}
// //               className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors border border-transparent hover:border-red-100"
// //             >
// //               <Trash2 size={16} />
// //             </button>
// //           </Tooltip>
// //         </div>
// //       )
// //     }
// //   ];

// //   return (
// //     <div className="p-6 md:p-8 h-100% bg-gray-50 flex flex-col ">
// //       <div className="mb-8 flex-shrink-0">
// //         <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 bg-white p-6 rounded-2xl shadow-soft border border-gray-100">
// //           <div>
// //             <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-3 font-display">
// //               <div className="p-2.5 bg-brand-100 rounded-xl">
// //                 <Briefcase className="w-6 h-6 text-brand-600" />
// //               </div>
// //               Liste des Offres de Stage
// //             </h1>
// //             <p className="text-gray-500 mt-1 ml-12">
// //               Gérez les offres de stage soumises par les entreprises partenaires
// //             </p>
// //           </div>
// //         </div>

// //         {!selectedOffer && (
// //           <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-xl mb-4 shadow-sm animate-in fade-in slide-in-from-top-4 duration-500">
// //             <div className="flex gap-3">
// //               <Info className="w-6 h-6 text-blue-500 flex-shrink-0" />
// //               <p className="text-blue-900 text-sm leading-relaxed">
// //                 <strong>Note :</strong> Cette page permet de gérer les offres de stage soumises par les entreprises.
// //                 Vous pouvez filtrer par domaine ou niveau, consulter les étudiants éligibles, et modérer les offres.
// //               </p>
// //             </div>
// //           </div>
// //         )}
// //       </div>

// //       <div className="flex flex-1 gap-6 overflow-hidden min-h-0">
// //         <div className={`transition-all duration-300 ease-in-out bg-white rounded-2xl shadow-soft border border-gray-100 overflow-hidden flex flex-col ${selectedOffer ? 'w-[450px] flex-shrink-0' : 'flex-1'}`}>

// //           <Box sx={{ width: '100%', height: '100%' }}>
// //             <DataGrid
// //               rows={offers.map(o => ({ ...o, id: o.id }))}
// //               columns={selectedOffer ? columns.filter(c => c.field !== 'domaine' && c.field !== 'duree' && c.field !== 'remunerer' && c.field !== 'actions') : columns}
// //               loading={loading}
// //               paginationMode="server"
// //               rowCount={offers.length}
// //               pageSizeOptions={[5, 10, 25]}
// //               paginationModel={{ page: filters.page, pageSize: filters.pageSize }}
// //               onPaginationModelChange={model => setFilters({ page: model.page, pageSize: model.pageSize })}
// //               disableRowSelectionOnClick
// //               slots={{ toolbar: GridToolbar }}
// //               slotProps={{ toolbar: { showQuickFilter: true, quickFilterProps: { debounceMs: 500 } } }}
// //               sx={{
// //                 border: 'none',
// //                 '& .MuiDataGrid-cell': {
// //                   borderBottom: '1px solid #f3f4f6',
// //                 },
// //                 '& .MuiDataGrid-columnHeaders': {
// //                   backgroundColor: '#f9fafb',
// //                   borderBottom: 'none',
// //                   color: '#374151',
// //                   fontSize: '0.875rem',
// //                   fontWeight: '600',
// //                 },
// //                 '& .MuiDataGrid-row:hover': {
// //                   backgroundColor: '#f8fafc',
// //                 },
// //               }}
// //             />
// //           </Box>
// //         </div>

// //              {/*if select view i want to show the offre selcted  int the form of without changing   and the list of offres i want to be hidden show only form offre details and list student  AdminStudentsSpecialite */}


// //         {selectedOffer && (
// //           <div className="flex-1  bg-white rounded-2xl shadow-soft border border-gray-100 overflow-hidden animate-in slide-in-from-right duration-300">
// //             <AdminStudentsSpecialite
// //               // @ts-ignore
// //               domaine={selectedOffer.domaine ? [selectedOffer.domaine] : []}
// //               niveau={selectedOffer.niveauDemande}
// //               offerId={String(selectedOffer.id)}
// //               entreprise={selectedOffer?.entreprise}
// //               sujetStage={selectedOffer.sujet_Stage}
// //               isEmbedded={true}
// //               onClose={() => setSelectedOffer(null)}
// //             />
// //           </div>
// //         )}
// //       </div>
// //     </div>
// //   );
// // }

// import React, { useState, useEffect } from 'react';
// import apiService from './apiserver';
// import type { Offer } from './types';
// import { Check, X, Trash2, Briefcase, Info, Edit, Eye, ArrowLeft } from 'lucide-react';
// import { toast } from 'react-toastify';
// import Box from '@mui/material/Box';
// import { DataGrid, GridColDef, GridToolbar } from '@mui/x-data-grid';
// import Chip from '@mui/material/Chip';
// import { useNavigate } from 'react-router-dom';
// import Button from '@mui/material/Button';
// import { Tooltip, IconButton, Typography, Paper, Dialog, DialogTitle, DialogContent } from '@mui/material';
// import AdminStudentsSpecialite from './AdminStudentsSpecialtite';
// import { EntrepriseCreateOffre } from './EntrepriseCreateOffre';

// export default function AdminOffre() {
//   const [offers, setOffers] = useState<Offer[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [filters, setFilters] = useState({ page: 0, pageSize: 10 });
//   const [updatingStatus, setUpdatingStatus] = useState<number | null>(null);
//   const [deletingOffer, setDeletingOffer] = useState<number | null>(null);
//   const [selectedOffer, setSelectedOffer] = useState<Offer | null>(null);
//   const [showOffersList, setShowOffersList] = useState(true);
//   const [editModalOpen, setEditModalOpen] = useState(false);
//   const [offerToEdit, setOfferToEdit] = useState<Offer | null>(null);
//   const navigate = useNavigate();

//   const fetchOffers = async () => {
//     try {
//       setLoading(true);
//       const res = await apiService.getOffers({ page: filters.page + 1, page_size: filters.pageSize });
//       const results = Array.isArray(res.results) ? res.results : Array.isArray(res) ? res : [];
//       setOffers(results.map(o => ({ ...o, status: o.status || 'prive' })));
//     } catch (err: any) {
//       console.error(err);
//       toast.error('Erreur lors du chargement des offres');
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => { 
//     fetchOffers(); 
//   }, [filters.page, filters.pageSize]);

//   const handleViewClick = (offer: Offer) => {
//     setSelectedOffer(offer);
//     setShowOffersList(false);
//   };

//   const handleEditClick = (offer: Offer) => {
//     setOfferToEdit(offer);
//     setEditModalOpen(true);
//   };

//   const handleEditSuccess = (updatedOffer: any) => {
//     // Mettre à jour la liste des offres
//     setOffers(prev => prev.map(o => 
//       o.id === updatedOffer.id ? { ...o, ...updatedOffer } : o
//     ));
    
//     // Si l'offre sélectionnée est celle qui a été modifiée, la mettre à jour aussi
//     if (selectedOffer && selectedOffer.id === updatedOffer.id) {
//       setSelectedOffer(updatedOffer);
//     }
    
//     setEditModalOpen(false);
//     setOfferToEdit(null);
//     toast.success('Offre mise à jour avec succès');
//   };

//   const handleEditClose = () => {
//     setEditModalOpen(false);
//     setOfferToEdit(null);
//   };

  

//   const handleDelete = async (id: number) => {
//     if (!confirm('Supprimer cette offre ?')) return;
//     try {
//       setDeletingOffer(id);
//       await apiService.deleteOffer(id);
//       setOffers(prev => prev.filter(o => o.id !== id));
//       if (selectedOffer?.id === id) {
//         setSelectedOffer(null);
//         setShowOffersList(true);
//       }
//       toast.success('Offre supprimée');
//     } catch (err: any) {
//       toast.error('Erreur lors de la suppression');
//     } finally {
//       setDeletingOffer(null);
//     }
//   };

//   const getNiveauColor = (niveau: string) => {
//     switch (niveau) {
//       case 'L1': return 'primary';
//       case 'L2': return 'success';
//       case 'L3': return 'secondary';
//       default: return 'default';
//     }
//   };

//   const handleBackToList = () => {
//     setSelectedOffer(null);
//     setShowOffersList(true);
//   };

//   const columns: GridColDef<Offer>[] = [
//     { 
//       field: 'entreprise', 
//       headerName: 'Entreprise', 
//       flex: 1,
//       renderCell: (params) => (
//         <div className="font-medium text-gray-900">
//           {params.value}
//         </div>
//       )
//     },
//     { 
//       field: 'sujet_Stage', 
//       headerName: 'Titre', 
//       flex: 1.5,
//       renderCell: (params) => (
//         <div className="truncate" title={params.value}>
//           {params.value}
//         </div>
//       )
//     },
//     { 
//       field: 'domaine', 
//       headerName: 'Domaine', 
//       flex: 1,
//       renderCell: (params) => (
//         <div className="text-gray-600">
//           {Array.isArray(params.value) ? params.value.join(', ') : params.value}
//         </div>
//       )
//     },
//     {
//       field: 'niveauDemande',
//       headerName: 'Niveau',
//       flex: 0.7,
//       renderCell: (params) => (
//         <Chip 
//           label={params.value} 
//           color={getNiveauColor(params.value)} 
//           size="small" 
//           variant="outlined"
//         />
//       )
//     },
//     { 
//       field: 'duree', 
//       headerName: 'Durée', 
//       flex: 0.8,
//       renderCell: (params) => (
//         <div className="text-gray-600">
//           {params.value}
//         </div>
//       )
//     },
//     {
//       field: 'View',
//       headerName: 'Étudiants',
//       flex: 0.8,
//       sortable: false,
//       filterable: false,
//       renderCell: (params) => (
//         <Tooltip title={`Voir étudiants pour ${params.row.entreprise}`}>
//           <Button
//             variant="contained"
//             size="small"
//             onClick={() => handleViewClick(params.row)}
//             sx={{
//               textTransform: 'none',
//               fontSize: '0.75rem',
//               backgroundColor: '#4f46e5',
//               '&:hover': {
//                 backgroundColor: '#4338ca'
//               },
//               borderRadius: '0.5rem',
//               boxShadow: 'none',
//               px: 2,
//               py: 0.5,
//             }}
//             startIcon={<Eye size={14} />}
//           >
//             Étudiants
//           </Button>
//         </Tooltip>
//       )
//     },
//     {
//       field: 'actions',
//       headerName: 'Actions',
//       flex: 1,
//       sortable: false,
//       filterable: false,
//       renderCell: (params) => (
//         <div className="flex gap-2">
//           <Tooltip title="Modifier l'offre">
//             <IconButton
//               onClick={() => handleEditClick(params.row)}
//               size="small"
//               sx={{
//                 color: '#2563eb',
//                 '&:hover': {
//                   backgroundColor: '#dbeafe'
//                 }
//               }}
//             >
//               <Edit size={16} />
//             </IconButton>
//           </Tooltip>
          
//           <Tooltip title="Supprimer l'offre">
//             <IconButton
//               onClick={() => handleDelete(params.row.id)}
//               disabled={deletingOffer === params.row.id}
//               size="small"
//               sx={{
//                 color: '#dc2626',
//                 '&:hover': {
//                   backgroundColor: '#fef2f2'
//                 }
//               }}
//             >
//               <Trash2 size={16} />
//             </IconButton>
//           </Tooltip>
//         </div>
//       )
//     }
//   ];

//   // Afficher uniquement le formulaire de détails et la liste des étudiants
//   if (selectedOffer && !showOffersList) {
//     return (
//       <div className="p-6 bg-gray-50 min-h-screen">
//         {/* Header avec bouton retour */}
//         <div className="mb-6 bg-white rounded-2xl shadow-sm p-6 border border-gray-200">
//           <div className="flex items-center justify-between mb-4">
//             <div className="flex items-center gap-3">
//               <Button
//                 variant="outlined"
//                 startIcon={<ArrowLeft size={18} />}
//                 onClick={handleBackToList}
//                 sx={{
//                   textTransform: 'none',
//                   borderRadius: '0.75rem',
//                   borderColor: '#e5e7eb',
//                   color: '#4b5563',
//                   '&:hover': {
//                     borderColor: '#d1d5db',
//                     backgroundColor: '#f9fafb'
//                   }
//                 }}
//               >
//                 Retour à la liste
//               </Button>
//               <div>
//                 <h1 className="text-2xl font-bold text-gray-900">
//                   {selectedOffer.entreprise} - {selectedOffer.sujet_Stage}
//                 </h1>
//                 <p className="text-gray-600 mt-1">
//                   Gestion des étudiants éligibles pour cette offre
//                 </p>
//               </div>
//             </div>
            
//             <div className="flex gap-2">
//               <Button
//                 variant="outlined"
//                 startIcon={<Edit size={16} />}
//                 onClick={() => handleEditClick(selectedOffer)}
//                 sx={{
//                   textTransform: 'none',
//                   borderRadius: '0.75rem',
//                 }}
//               >
//                 Modifier l'offre
//               </Button>
              
//               <Chip 
//                 label={Array.isArray(selectedOffer.domaine) ? selectedOffer.domaine.join(', ') : selectedOffer.domaine}
//                 color="primary" 
//                 variant="outlined"
//               />
//               <Chip 
//                 label={`Niveau ${selectedOffer.niveauDemande}`}
//                 color="secondary"
//                 variant="outlined"
//               />
//               <Chip 
//                 label={selectedOffer.duree}
//                 variant="outlined"
//               />
//             </div>
//           </div>

//           {/* Section détails de l'offre */}
//           <Paper className="p-4 mb-6" elevation={0} sx={{ backgroundColor: '#f9fafb', border: '1px solid #e5e7eb' }}>
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               <div>
//                 <Typography variant="subtitle2" color="text.secondary" gutterBottom>
//                   Description
//                 </Typography>
//                 <Typography variant="body2" className="text-gray-700">
//                   {selectedOffer.description || 'Aucune description fournie'}
//                 </Typography>
//               </div>
//               <div>
//                 <Typography variant="subtitle2" color="text.secondary" gutterBottom>
//                   Technologie(s) demandée(s)
//                 </Typography>
//                 <div className="flex flex-wrap gap-1 mt-1">
//                   {Array.isArray(selectedOffer.technologie) ? (
//                     selectedOffer.technologie.map((tech, index) => (
//                       <Chip 
//                         key={index} 
//                         label={tech} 
//                         size="small" 
//                         variant="filled"
//                         sx={{ backgroundColor: '#e0e7ff', color: '#3730a3' }}
//                       />
//                     ))
//                   ) : (
//                     <Typography variant="body2" className="text-gray-500">
//                       Non spécifié
//                     </Typography>
//                   )}
//                 </div>
//               </div>
//             </div>
            
//             {selectedOffer.delivrables_attendus && (
//               <div className="mt-4">
//                 <Typography variant="subtitle2" color="text.secondary" gutterBottom>
//                   Délivrables attendus
//                 </Typography>
//                 <Typography variant="body2" className="text-gray-700">
//                   {selectedOffer.delivrables_attendus}
//                 </Typography>
//               </div>
//             )}
//           </Paper>
//         </div>

//         {/* Composant AdminStudentsSpecialite */}
//         <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
//           <AdminStudentsSpecialite
//             domaine={Array.isArray(selectedOffer.domaine) ? selectedOffer.domaine : [selectedOffer.domaine]}
//             niveau={selectedOffer.niveauDemande}
//             offerId={String(selectedOffer.id)}
//             entreprise={selectedOffer.entreprise}
//             sujetStage={selectedOffer.sujet_Stage}
//             isEmbedded={true}
//             onClose={handleBackToList}
//           />
//         </div>
//       </div>
//     );
//   }

//   return (
//     <>
//       {/* Modal d'édition */}
//       <Dialog 
//         open={editModalOpen} 
//         onClose={handleEditClose}
//         maxWidth="lg"
//         fullWidth
//         PaperProps={{
//           sx: {
//             borderRadius: 2,
//             maxHeight: '90vh',
//             overflow: 'hidden'
//           }
//         }}
//       >
//         <DialogTitle sx={{ 
//           bgcolor: 'primary.main', 
//           color: 'white',
//           borderBottom: '1px solid',
//           borderColor: 'divider'
//         }}>
//           <div className="flex justify-between items-center">
//             <span>Modifier l'offre</span>
//             <IconButton 
//               onClick={handleEditClose}
//               sx={{ color: 'white' }}
//               size="small"
//             >
//               <X size={20} />
//             </IconButton>
//           </div>
//         </DialogTitle>
        
//         <DialogContent sx={{ p: 0 }}>
//           {offerToEdit && (
//             <EntrepriseCreateOffre
//               offerId={offerToEdit.id}
//               onClose={handleEditClose}
//               isEmbedded={true}
//             />
//           )}
//         </DialogContent>
//       </Dialog>

//       {/* Liste normale des offres */}
//       <div className="p-6 md:p-8 h-full bg-gray-50 flex flex-col">
//         <div className="mb-8 flex-shrink-0">
//           <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 bg-white p-6 rounded-2xl shadow-soft border border-gray-100">
//             <div>
//               <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-3 font-display">
//                 <div className="p-2.5 bg-brand-100 rounded-xl">
//                   <Briefcase className="w-6 h-6 text-brand-600" />
//                 </div>
//                 Liste des Offres de Stage
//               </h1>
//               <p className="text-gray-500 mt-1 ml-12">
//                 Gérez les offres de stage soumises par les entreprises partenaires
//               </p>
//             </div>
//           </div>

//           <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-xl mb-4 shadow-sm animate-in fade-in slide-in-from-top-4 duration-500">
//             <div className="flex gap-3">
//               <Info className="w-6 h-6 text-blue-500 flex-shrink-0" />
//               <p className="text-blue-900 text-sm leading-relaxed">
//                 <strong>Note :</strong> Cette page permet de gérer les offres de stage soumises par les entreprises.
//                 Cliquez sur "Étudiants" pour consulter les étudiants éligibles ou sur l'icône "Modifier" pour éditer une offre.
//               </p>
//             </div>
//           </div>
//         </div>

//         <div className="flex-1 overflow-hidden min-h-0">
//           <div className="bg-white rounded-2xl shadow-soft border border-gray-100 overflow-hidden h-full">
//             <Box sx={{ width: '100%', height: '100%' }}>
//               <DataGrid
//                 rows={offers.map(o => ({ ...o, id: o.id }))}
//                 columns={columns}
//                 loading={loading}
//                 paginationMode="server"
//                 rowCount={offers.length}
//                 pageSizeOptions={[5, 10, 25]}
//                 paginationModel={{ page: filters.page, pageSize: filters.pageSize }}
//                 onPaginationModelChange={model => setFilters({ page: model.page, pageSize: model.pageSize })}
//                 disableRowSelectionOnClick
//                 slots={{ toolbar: GridToolbar }}
//                 slotProps={{ 
//                   toolbar: { 
//                     showQuickFilter: true, 
//                     quickFilterProps: { debounceMs: 500 },
//                     sx: {
//                       p: 2,
//                       borderBottom: '1px solid #e5e7eb'
//                     }
//                   } 
//                 }}
//                 sx={{
//                   border: 'none',
//                   '& .MuiDataGrid-cell': {
//                     borderBottom: '1px solid #f3f4f6',
//                     py: 1.5,
//                   },
//                   '& .MuiDataGrid-columnHeaders': {
//                     backgroundColor: '#f9fafb',
//                     borderBottom: 'none',
//                     color: '#374151',
//                     fontSize: '0.875rem',
//                     fontWeight: '600',
//                   },
//                   '& .MuiDataGrid-row:hover': {
//                     backgroundColor: '#f8fafc',
//                   },
//                   '& .MuiDataGrid-virtualScroller': {
//                     minHeight: '300px'
//                   },
//                   '& .MuiDataGrid-footerContainer': {
//                     borderTop: '1px solid #e5e7eb',
//                     backgroundColor: '#f9fafb',
//                   }
//                 }}
//               />
//             </Box>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }



import React, { useState, useEffect } from 'react';
import apiService from './apiserver';
import type { Offer } from './types';
import { Check, X, Trash2, Briefcase, Info, Edit, Eye, ArrowLeft, UserCheck, Users, FileText } from 'lucide-react';
import { toast } from 'react-toastify';
import Box from '@mui/material/Box';
import { DataGrid, GridColDef, GridToolbar } from '@mui/x-data-grid';
import Chip from '@mui/material/Chip';
import { useNavigate } from 'react-router-dom';
import Button from '@mui/material/Button';
import { Tooltip, IconButton, Typography, Paper, Dialog, DialogTitle, DialogContent, Tabs, Tab } from '@mui/material';
import AdminStudentsSpecialite from './AdminStudentsSpecialtite';
import { EntrepriseCreateOffre } from './EntrepriseCreateOffre';

export default function AdminOffre() {
  const [offers, setOffers] = useState<Offer[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ page: 0, pageSize: 10 });
  const [updatingStatus, setUpdatingStatus] = useState<number | null>(null);
  const [deletingOffer, setDeletingOffer] = useState<number | null>(null);
  const [selectedOffer, setSelectedOffer] = useState<Offer | null>(null);
  const [showOffersList, setShowOffersList] = useState(true);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [offerToEdit, setOfferToEdit] = useState<Offer | null>(null);
  const [activeTab, setActiveTab] = useState(0); // 0: Formulaire, 1: Étudiants
  const navigate = useNavigate();

  const fetchOffers = async () => {
    try {
      setLoading(true);
      const res = await apiService.getOffers({ page: filters.page + 1, page_size: filters.pageSize });
      const results = Array.isArray(res.results) ? res.results : Array.isArray(res) ? res : [];
      setOffers(results.map(o => ({ ...o, status: o.status || 'prive' })));
    } catch (err: any) {
      console.error(err);
      toast.error('Erreur lors du chargement des offres');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { 
    fetchOffers(); 
  }, [filters.page, filters.pageSize]);

  const handleViewClick = (offer: Offer) => {
    setSelectedOffer(offer);
    setShowOffersList(false);
    setActiveTab(0); // Par défaut, afficher le formulaire
  };

  const handleEditClick = (offer: Offer) => {
    setOfferToEdit(offer);
    setEditModalOpen(true);
  };

  const handleEditSuccess = (updatedOffer: any) => {
    // Mettre à jour la liste des offres
    setOffers(prev => prev.map(o => 
      o.id === updatedOffer.id ? { ...o, ...updatedOffer } : o
    ));
    
    // Si l'offre sélectionnée est celle qui a été modifiée, la mettre à jour aussi
    if (selectedOffer && selectedOffer.id === updatedOffer.id) {
      setSelectedOffer(updatedOffer);
    }
    
    setEditModalOpen(false);
    setOfferToEdit(null);
    toast.success('Offre mise à jour avec succès');
  };

  const handleEditClose = () => {
    setEditModalOpen(false);
    setOfferToEdit(null);
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Supprimer cette offre ?')) return;
    try {
      setDeletingOffer(id);
      await apiService.deleteOffer(id);
      setOffers(prev => prev.filter(o => o.id !== id));
      if (selectedOffer?.id === id) {
        setSelectedOffer(null);
        setShowOffersList(true);
      }
      toast.success('Offre supprimée');
    } catch (err: any) {
      toast.error('Erreur lors de la suppression');
    } finally {
      setDeletingOffer(null);
    }
  };

  const getNiveauColor = (niveau: string) => {
    switch (niveau) {
      case 'L1': return 'primary';
      case 'L2': return 'success';
      case 'L3': return 'secondary';
      default: return 'default';
    }
  };

  const handleBackToList = () => {
    setSelectedOffer(null);
    setShowOffersList(true);
  };

  const columns: GridColDef<Offer>[] = [
    { 
      field: 'entreprise', 
      headerName: 'Entreprise', 
      flex: 1,
      renderCell: (params) => (
        <div className="font-medium text-gray-900">
          {params.value}
        </div>
      )
    },
    { 
      field: 'sujet_Stage', 
      headerName: 'Titre', 
      flex: 1.5,
      renderCell: (params) => (
        <div className="truncate" title={params.value}>
          {params.value}
        </div>
      )
    },
    { 
      field: 'domaine', 
      headerName: 'Domaine', 
      flex: 1,
      renderCell: (params) => (
        <div className="text-gray-600">
          {Array.isArray(params.value) ? params.value.join(', ') : params.value}
        </div>
      )
    },
    {
      field: 'niveauDemande',
      headerName: 'Niveau',
      flex: 0.7,
      renderCell: (params) => (
        <Chip 
          label={params.value} 
          color={getNiveauColor(params.value)} 
          size="small" 
          variant="outlined"
        />
      )
    },
    // { 
    //   field: 'duree', 
    //   headerName: 'Durée', 
    //   flex: 0.8,
    //   renderCell: (params) => (
    //     <div className="text-gray-600">
    //       {params.value}
    //     </div>
    //   )
    // },
    {
      field: 'View',
      headerName: 'Detail offre',
      flex: 0.8,
      sortable: false,
      filterable: false,
      renderCell: (params) => (
        <Tooltip title={`Voir détails et étudiants pour ${params.row.entreprise}`}>
          <Button
            variant="contained"
            size="small"
            onClick={() => handleViewClick(params.row)}
            sx={{
              textTransform: 'none',
              fontSize: '0.75rem',
              backgroundColor: '#4f46e5',
              '&:hover': {
                backgroundColor: '#4338ca'
              },
              borderRadius: '0.5rem',
              boxShadow: 'none',
              px: 2,
              py: 0.5,
            }}
            startIcon={<Eye size={14} />}
          >
            Détails
          </Button>
        </Tooltip>
      )
    },
    {
      field: 'actions',
      headerName: 'Actions',
      flex: 1,
      sortable: false,
      filterable: false,
      renderCell: (params) => (
        <div className="flex gap-2">
          <Tooltip title="Modifier l'offre">
            <IconButton
              onClick={() => handleEditClick(params.row)}
              size="small"
              sx={{
                color: '#2563eb',
                '&:hover': {
                  backgroundColor: '#dbeafe'
                }
              }}
            >
              <Edit size={16} />
            </IconButton>
          </Tooltip>
          
          <Tooltip title="Supprimer l'offre">
            <IconButton
              onClick={() => handleDelete(params.row.id)}
              disabled={deletingOffer === params.row.id}
              size="small"
              sx={{
                color: '#dc2626',
                '&:hover': {
                  backgroundColor: '#fef2f2'
                }
              }}
            >
              <Trash2 size={16} />
            </IconButton>
          </Tooltip>
        </div>
      )
    }
  ];

  // Afficher le formulaire ET les étudiants côte à côte
  if (selectedOffer && !showOffersList) {
    return (
      <div className="p-6 bg-gray-50 min-h-screen">
        {/* Header avec bouton retour */}
        <div className="mb-6 bg-white rounded-2xl shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <Button
                variant="outlined"
                startIcon={<ArrowLeft size={18} />}
                onClick={handleBackToList}
                sx={{
                  textTransform: 'none',
                  borderRadius: '0.75rem',
                  borderColor: '#e5e7eb',
                  color: '#4b5563',
                  '&:hover': {
                    borderColor: '#d1d5db',
                    backgroundColor: '#f9fafb'
                  }
                }}
              >
                Retour à la liste
              </Button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  {selectedOffer.entreprise} - {selectedOffer.sujet_Stage}
                </h1>
                <p className="text-gray-600 mt-1">
                  Gestion complète de l'offre de stage
                </p>
              </div>
            </div>
            
            <div className="flex gap-2">
              <Button
                variant="outlined"
                startIcon={<Edit size={16} />}
                onClick={() => handleEditClick(selectedOffer)}
                sx={{
                  textTransform: 'none',
                  borderRadius: '0.75rem',
                }}
              >
                Modifier
              </Button>
              
              <Chip 
                label={Array.isArray(selectedOffer.domaine) ? selectedOffer.domaine.join(', ') : selectedOffer.domaine}
                color="primary" 
                variant="outlined"
              />
              <Chip 
                label={`Niveau ${selectedOffer.niveauDemande}`}
                color="secondary"
                variant="outlined"
              />
              <Chip 
                label={selectedOffer.duree}
                variant="outlined"
              />
            </div>
          </div>

          {/* Navigation par onglets */}
          <Paper className="mb-6" elevation={0} sx={{ backgroundColor: '#f9fafb', border: '1px solid #e5e7eb' }}>
            <Tabs
              value={activeTab}
              onChange={(e, newValue) => setActiveTab(newValue)}
              indicatorColor="primary"
              textColor="primary"
              variant="fullWidth"
              sx={{
                borderBottom: '1px solid #e5e7eb',
                '& .MuiTab-root': {
                  textTransform: 'none',
                  fontSize: '0.95rem',
                  fontWeight: 500,
                }
              }}
            >
              <Tab 
                icon={<FileText size={18} />} 
                iconPosition="start"
                label="Détails de l'offre" 
              />
              <Tab 
                icon={<UserCheck size={18} />} 
                iconPosition="start"
                label={`Étudiants éligibles`} 
              />
            </Tabs>
          </Paper>
        </div>

        {/* Contenu principal - Deux colonnes */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Colonne 1: Formulaire de l'offre */}
          <div className={`transition-all duration-300 ${activeTab === 0 ? 'block' : 'hidden lg:block'}`}>
            <Paper className="h-full rounded-2xl shadow-sm border border-gray-200 overflow-hidden flex flex-col">
              <div className="p-4 border-b border-gray-200 bg-gray-50">
                <div className="flex items-center gap-2">
                  <FileText className="text-blue-600 w-5 h-5" />
                  <h2 className="text-lg font-semibold text-gray-900">Détails de l'offre</h2>
                </div>
                <p className="text-sm text-gray-600 mt-1">
                  Informations complètes de l'offre de stage
                </p>
              </div>
              
              <div className="flex-1 overflow-auto p-6">
                {/* Formulaire EntrepriseCreateOffre en mode lecture seule */}
                <EntrepriseCreateOffre
                  offerId={selectedOffer.id}
                  onClose={handleBackToList}
                  isEmbedded={true}
                  readOnly={true} // Mode lecture seule
                />
              </div>
            </Paper>
          </div>

          {/* Colonne 2: Liste des étudiants */}
          <div className={`transition-all duration-300 ${activeTab === 1 ? 'block' : 'hidden lg:block'}`}>
            <Paper className="h-full rounded-2xl shadow-sm border border-gray-200 overflow-hidden flex flex-col">
              <div className="p-4 border-b border-gray-200 bg-gray-50">
                <div className="flex items-center gap-2">
                  <Users className="text-green-600 w-5 h-5" />
                  <h2 className="text-lg font-semibold text-gray-900">Étudiants éligibles</h2>
                </div>
                <p className="text-sm text-gray-600 mt-1">
                  Étudiants correspondant aux critères de l'offre
                </p>
              </div>
              
              <div className="flex-1 min-h-0">
                <AdminStudentsSpecialite
                  domaine={Array.isArray(selectedOffer.domaine) ? selectedOffer.domaine : [selectedOffer.domaine]}
                  niveau={selectedOffer.niveauDemande}
                  offerId={String(selectedOffer.id)}
                  entreprise={selectedOffer.entreprise}
                  sujetStage={selectedOffer.sujet_Stage}
                  isEmbedded={true}
                  onClose={handleBackToList}
                />
              </div>
            </Paper>
          </div>

          {/* Bouton pour basculer entre les onglets sur mobile */}
          <div className="lg:hidden fixed bottom-6 right-6 z-10">
            <Button
              variant="contained"
              color="primary"
              onClick={() => setActiveTab(activeTab === 0 ? 1 : 0)}
              sx={{
                borderRadius: '50%',
                width: 56,
                height: 56,
                minWidth: 0,
                boxShadow: 3,
              }}
            >
              {activeTab === 0 ? <UserCheck size={24} /> : <FileText size={24} />}
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Modal d'édition */}
      <Dialog 
        open={editModalOpen} 
        onClose={handleEditClose}
        maxWidth="lg"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 2,
            maxHeight: '90vh',
            overflow: 'hidden'
          }
        }}
      >
        <DialogTitle sx={{ 
          bgcolor: 'primary.main', 
          color: 'white',
          borderBottom: '1px solid',
          borderColor: 'divider'
        }}>
          <div className="flex justify-between items-center">
            <span>Modifier l'offre</span>
            <IconButton 
              onClick={handleEditClose}
              sx={{ color: 'white' }}
              size="small"
            >
              <X size={20} />
            </IconButton>
          </div>
        </DialogTitle>
        
        <DialogContent sx={{ p: 0 }}>
          {offerToEdit && (
            <EntrepriseCreateOffre
              offerId={offerToEdit.id}
              onClose={handleEditClose}
              isEmbedded={true}
              onSuccess={handleEditSuccess}
            />
          )}
        </DialogContent>
      </Dialog>

      {/* Liste normale des offres */}
      <div className="p-6 md:p-8 h-full bg-gray-50 flex flex-col">
        <div className="mb-8 flex-shrink-0">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 bg-white p-6 rounded-2xl shadow-soft border border-gray-100">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-3 font-display">
                <div className="p-2.5 bg-brand-100 rounded-xl">
                  <Briefcase className="w-6 h-6 text-brand-600" />
                </div>
                Liste des Offres de Stage
              </h1>
              <p className="text-gray-500 mt-1 ml-12">
                Gérez les offres de stage soumises par les entreprises partenaires
              </p>
            </div>
          </div>

          <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-xl mb-4 shadow-sm animate-in fade-in slide-in-from-top-4 duration-500">
            <div className="flex gap-3">
              <Info className="w-6 h-6 text-blue-500 flex-shrink-0" />
              <p className="text-blue-900 text-sm leading-relaxed">
                <strong>Note :</strong> Cette page permet de gérer les offres de stage soumises par les entreprises.
                Cliquez sur "Détails" pour voir les informations complètes et les étudiants éligibles, ou sur l'icône "Modifier" pour éditer une offre.
              </p>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-hidden min-h-0">
          <div className="bg-white rounded-2xl shadow-soft border border-gray-100 overflow-hidden h-full">
            <Box sx={{ width: '100%', height: '100%' }}>
              <DataGrid
                rows={offers.map(o => ({ ...o, id: o.id }))}
                columns={columns}
                loading={loading}
                paginationMode="server"
                rowCount={offers.length}
                pageSizeOptions={[5, 10, 25]}
                paginationModel={{ page: filters.page, pageSize: filters.pageSize }}
                onPaginationModelChange={model => setFilters({ page: model.page, pageSize: model.pageSize })}
                disableRowSelectionOnClick
                slots={{ toolbar: GridToolbar }}
                slotProps={{ 
                  toolbar: { 
                    showQuickFilter: true, 
                    quickFilterProps: { debounceMs: 500 },
                    sx: {
                      p: 2,
                      borderBottom: '1px solid #e5e7eb'
                    }
                  } 
                }}
                sx={{
                  border: 'none',
                  '& .MuiDataGrid-cell': {
                    borderBottom: '1px solid #f3f4f6',
                    py: 1.5,
                  },
                  '& .MuiDataGrid-columnHeaders': {
                    backgroundColor: '#f9fafb',
                    borderBottom: 'none',
                    color: '#374151',
                    fontSize: '0.875rem',
                    fontWeight: '600',
                  },
                  '& .MuiDataGrid-row:hover': {
                    backgroundColor: '#f8fafc',
                  },
                  '& .MuiDataGrid-virtualScroller': {
                    minHeight: '300px'
                  },
                  '& .MuiDataGrid-footerContainer': {
                    borderTop: '1px solid #e5e7eb',
                    backgroundColor: '#f9fafb',
                  }
                }}
              />
            </Box>
          </div>
        </div>
      </div>
    </>
  );
}