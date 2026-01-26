// import React, { useState, useEffect, useMemo } from 'react';
// import { DataGrid, GridColDef, GridToolbar } from '@mui/x-data-grid';
// import apiService from './apiserver';
// import { Company, OfferDetails, CompanyDetailsType } from './types';
// import { 
//   Plus, 
//   Trash2, 
//   Building2, 
//   Mail, 
//   Phone, 
//   User, 
//   FileText, 
//   ChevronLeft,
//   ExternalLink,
//   AlertCircle,
//   Briefcase,
//   CheckCircle,
//   FileCheck,
//   Search,
//   XCircle,
//   Eye,
//   Save,
//   CheckSquare,
//   ArrowLeft
// } from 'lucide-react';
// import { Button } from '../Etudiant/SharedUI';
// import { 
//   Paper, 
//   Box,
//   TextField,
//   Checkbox,
//   FormControlLabel,
//   Chip,
//   Stack,
//   MenuItem,
//   Select,
//   InputLabel,
//   FormControl,
//   OutlinedInput
// } from '@mui/material';
// import { ToastContainer, toast } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';
// import axios from 'axios';

// interface FilterOptions {
//   page: number;
//   pageSize: number;
//   filterModel: any;
// }

// // ---------------- FONCTIONS TOAST ----------------
// const showSuccessToast = (message: string) => {
//   toast.success(message, {
//     icon: () => <CheckCircle className="w-5 h-5" />,
//   });
// };

// const showErrorToast = (message: string) => {
//   toast.error(message, {
//     icon: () => <XCircle className="w-5 h-5" />,
//   });
// };

// const showInfoToast = (message: string) => {
//   toast.info(message);
// };

// const showWarningToast = (message: string) => {
//   toast.warning(message);
// };

// const showLoadingToast = (message: string) => {
//   return toast.loading(message);
// };

// // ---------------- FORMULAIRE CREATE OFFRE ----------------
// const CreateOffreForm: React.FC<{ 
//   companyId: string;
//   companyName: string;
//   onCancel: () => void;
//   onSuccess: () => void;
// }> = ({ companyId, companyName, onCancel, onSuccess }) => {
//   const [technologieInput, setTechnologieInput] = useState('');
//   const [loading, setLoading] = useState(false);

//   const [formData, setFormData] = useState({
//     sujet_Stage: '',
//     description: '',
//     duree: '',
//     technologie: [] as string[],
//     confirmation_stage: true,
//     delivrables_attendus: '',
//     nbre_stagaire: 1,
//     remunerer: false,
//     comment_Postuler: '',
//     commentaires: '',
//     domaine: [] as string[],
//     niveauDemande: '',
//     status: 'Prive' as 'Prive' | 'Public',
//   });

//   const domainesOptions = [
//     { value: 'Informatique', label: 'Informatique' },
//     { value: 'Réseaux', label: 'Réseaux' },
//     { value: 'Sécurité', label: 'Sécurité' },
//   ];

//   const niveauxOptions = [
//     { value: '1', label: 'Premier annee' },
//     { value: '2', label: 'dexieme annee' },
//     { value: '3', label: 'Troisieme annee' },
//   ];

//   // ---------------- TECHNOLOGIES ----------------
//   const addTechnologie = () => {
//     const trimmedInput = technologieInput.trim();
//     if (trimmedInput && !formData.technologie.includes(trimmedInput)) {
//       setFormData(prev => ({
//         ...prev,
//         technologie: [...prev.technologie, trimmedInput]
//       }));
//       setTechnologieInput('');
//       showInfoToast(`Technologie "${trimmedInput}" ajoutée`);
//     }
//   };

//   const removeTechnologie = (tech: string) => {
//     setFormData(prev => ({
//       ...prev,
//       technologie: prev.technologie.filter(t => t !== tech)
//     }));
//     showInfoToast(`Technologie "${tech}" supprimée`);
//   };

//   const handleKeyPress = (e: React.KeyboardEvent) => {
//     if (e.key === 'Enter') {
//       e.preventDefault();
//       addTechnologie();
//     }
//   };

//   // ---------------- DOMAINES ----------------
//   const handleDomaineChange = (event: any) => {
//     const value = event.target.value;
//     setFormData(prev => ({
//       ...prev,
//       domaine: typeof value === 'string' ? value.split(',') : value,
//     }));
//   };

//   // ---------------- VALIDATION ----------------
//   const validateForm = () => {
//     if (!formData.sujet_Stage.trim()) {
//       showErrorToast('Le sujet du stage est requis');
//       return false;
//     }

//     if (!formData.description.trim()) {
//       showErrorToast('La description est requise');
//       return false;
//     }

//     if (!formData.duree.trim()) {
//       showErrorToast('La durée du stage est requise');
//       return false;
//     }

//     if (formData.technologie.length === 0) {
//       showErrorToast('Veuillez ajouter au moins une technologie');
//       return false;
//     }

//     if (formData.domaine.length === 0) {
//       showErrorToast('Veuillez sélectionner au moins un domaine');
//       return false;
//     }

//     return true;
//   };

//   // ---------------- SUBMIT ----------------
//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
    
//     if (!validateForm()) {
//       return;
//     }

//     try {
//       setLoading(true);
//       const loadingToast = showLoadingToast('Création de l\'offre en cours...');
      
//       await apiService.createOffer({
//         ...formData,
//         entreprise: companyId,
//       });
      
//       toast.dismiss(loadingToast);
//       showSuccessToast('Offre créée avec succès !');
      
//       // Appel de la fonction de succès pour revenir à la liste
//       setTimeout(() => {
//         onSuccess();
//       }, 1500);
      
//     } catch (err: any) {
//       console.error('Erreur lors de la création:', err);
      
//       let errorMessage = 'Erreur lors de la création de l\'offre';
      
//       if (err.response) {
//         if (err.response.status === 400) {
//           errorMessage = 'Données invalides. Veuillez vérifier les informations saisies.';
//         } else if (err.response.status === 401) {
//           errorMessage = 'Vous devez être connecté pour créer une offre.';
//         } else if (err.response.status === 403) {
//           errorMessage = 'Vous n\'avez pas les permissions nécessaires.';
//         } else if (err.response.status === 500) {
//           errorMessage = 'Erreur serveur. Veuillez réessayer plus tard.';
//         }
//       } else if (err.request) {
//         errorMessage = 'Problème de connexion. Vérifiez votre réseau.';
//       }
      
//       showErrorToast(errorMessage);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
//       {/* HEADER */}
//       <div className="space-y-2">
//         <div className="flex items-center gap-4">
//           <button
//             onClick={onCancel}
//             className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
//           >
//             <ArrowLeft className="w-5 h-5" />
//             Retour
//           </button>
//         </div>
//         <h1 className="text-3xl font-bold text-gray-900">
//           Créer un offre pour {companyName}
//         </h1>
//         <p className="text-gray-600">Remplissez les informations pour publier une nouvelle offre</p>
//       </div>

//       <form onSubmit={handleSubmit} className="space-y-6">
//         {/* SECTION 1: Infos Stage */}
//         <Paper className="p-6" elevation={3}>
//           <div className="flex items-center gap-2 mb-4">
//             <FileText className="text-blue-600 w-5 h-5" />
//             <h2 className="text-lg font-semibold">Informations du stage</h2>
//             <span className="text-red-500 ml-auto">* Champs obligatoires</span>
//           </div>
//           <div className="grid md:grid-cols-2 gap-4">
//             <TextField
//               label="Sujet du stage *"
//               variant="outlined"
//               fullWidth
//               required
//               error={!formData.sujet_Stage.trim()}
//               helperText={!formData.sujet_Stage.trim() ? "Ce champ est requis" : ""}
//               value={formData.sujet_Stage}
//               onChange={(e) => setFormData({ ...formData, sujet_Stage: e.target.value })}
//             />
            
//             <FormControl fullWidth>
//               <InputLabel id="domaine-label">Domaine *</InputLabel>
//               <Select
//                 labelId="domaine-label"
//                 multiple
//                 value={formData.domaine}
//                 onChange={handleDomaineChange}
//                 input={<OutlinedInput label="Domaine *" />}
//                 renderValue={(selected) => (
//                   <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
//                     {(selected as string[]).map((value) => (
//                       <Chip key={value} label={value} />
//                     ))}
//                   </Box>
//                 )}
//                 error={formData.domaine.length === 0}
//               >
//                 {domainesOptions.map((option) => (
//                   <MenuItem key={option.value} value={option.value}>
//                     {option.label}
//                   </MenuItem>
//                 ))}
//               </Select>
//               {formData.domaine.length === 0 && (
//                 <span className="text-red-500 text-xs mt-1 ml-3">Au moins un domaine est requis</span>
//               )}
//             </FormControl>

//             <TextField
//               label="Durée (ex: 3 mois) *"
//               variant="outlined"
//               fullWidth
//               required
//               error={!formData.duree.trim()}
//               helperText={!formData.duree.trim() ? "Ce champ est requis" : ""}
//               value={formData.duree}
//               onChange={(e) => setFormData({ ...formData, duree: e.target.value })}
//             />
            
//             <FormControl fullWidth>
//               <InputLabel id="niveau-label">Niveau demandé</InputLabel>
//               <Select
//                 labelId="niveau-label"
//                 value={formData.niveauDemande}
//                 label="Niveau demandé"
//                 onChange={(e) => setFormData({ ...formData, niveauDemande: e.target.value as string })}
//               >
//                 {niveauxOptions.map((option) => (
//                   <MenuItem key={option.value} value={option.value}>
//                     {option.label}
//                   </MenuItem>
//                 ))}
//               </Select>
//             </FormControl>
            
//             <TextField
//               label="Description détaillée *"
//               variant="outlined"
//               fullWidth
//               multiline
//               rows={4}
//               className="md:col-span-2"
//               required
//               error={!formData.description.trim()}
//               helperText={!formData.description.trim() ? "Ce champ est requis" : ""}
//               value={formData.description}
//               onChange={(e) => setFormData({ ...formData, description: e.target.value })}
//             />
            
//             <TextField
//               label="Délivrables attendus"
//               variant="outlined"
//               fullWidth
//               multiline
//               rows={2}
//               value={formData.delivrables_attendus}
//               onChange={(e) =>
//                 setFormData({ ...formData, delivrables_attendus: e.target.value })
//               }
//             />
            
//             <TextField
//               label="Nombre de stagiaires"
//               type="number"
//               variant="outlined"
//               fullWidth
//               inputProps={{ min: 1 }}
//               value={formData.nbre_stagaire}
//               onChange={(e) =>
//                 setFormData({ ...formData, nbre_stagaire: Number(e.target.value) })
//               }
//             />
            
//             <FormControl fullWidth>
//               <InputLabel id="status-label">Statut</InputLabel>
//               <Select
//                 labelId="status-label"
//                 value={formData.status}
//                 label="Statut"
//                 onChange={(e) => setFormData({ ...formData, status: e.target.value as 'Prive' | 'Public' })}
//               >
//                 <MenuItem value="Prive">Privé</MenuItem>
//                 <MenuItem value="Public">Public</MenuItem>
//               </Select>
//             </FormControl>
//           </div>
//         </Paper>

//         {/* SECTION 2: Technologies */}
//         <Paper className="p-6" elevation={3}>
//           <div className="flex items-center gap-2 mb-4">
//             <Plus className="w-5 h-5 text-green-600" />
//             <h2 className="text-lg font-semibold">Technologies *</h2>
//             {formData.technologie.length === 0 && (
//               <span className="text-red-500 text-sm">Au moins une technologie est requise</span>
//             )}
//           </div>
//           <div className="flex gap-2 mb-3">
//             <TextField
//               label="Ajouter une technologie"
//               variant="outlined"
//               fullWidth
//               value={technologieInput}
//               onChange={(e) => setTechnologieInput(e.target.value)}
//               onKeyPress={handleKeyPress}
//             />
//             <Button 
//               onClick={addTechnologie}
//               disabled={!technologieInput.trim()}
//               className="bg-blue-600 hover:bg-blue-700"
//             >
//               Ajouter
//             </Button>
//           </div>
//           <Stack direction="row" spacing={1} flexWrap="wrap">
//             {formData.technologie.length > 0 ? (
//               formData.technologie.map((tech) => (
//                 <div key={tech} className="flex items-center gap-1 mb-2">
//                   <Chip
//                     label={tech}
//                     onDelete={() => removeTechnologie(tech)}
//                     color="primary"
//                   />
//                 </div>
//               ))
//             ) : (
//               <div className="text-gray-500 italic p-2">
//                 Aucune technologie ajoutée. Veuillez en ajouter au moins une.
//               </div>
//             )}
//           </Stack>
//         </Paper>

//         {/* SECTION 3: Conditions */}
//         <Paper className="p-6" elevation={3}>
//           <div className="flex items-center gap-2 mb-4">
//             <CheckSquare className="text-green-600 w-5 h-5" />
//             <h2 className="text-lg font-semibold">Conditions</h2>
//           </div>
//           <FormControlLabel
//             control={
//               <Checkbox
//                 checked={formData.remunerer}
//                 onChange={(e) => setFormData({ ...formData, remunerer: e.target.checked })}
//               />
//             }
//             label="Stage rémunéré"
//           />
//           <FormControlLabel
//             control={
//               <Checkbox
//                 checked={formData.confirmation_stage}
//                 onChange={(e) =>
//                   setFormData({ ...formData, confirmation_stage: e.target.checked })
//                 }
//               />
//             }
//             label="Stage déjà confirmé"
//           />
//         </Paper>

//         {/* SECTION 4: Commentaires */}
//         <Paper className="p-6" elevation={3}>
//           <div className="flex items-center gap-2 mb-4">
//             <Mail className="text-purple-600 w-5 h-5" />
//             <h2 className="text-lg font-semibold">Informations complémentaires</h2>
//           </div>
//           <TextField
//             label="Comment postuler ?"
//             variant="outlined"
//             fullWidth
//             multiline
//             rows={3}
//             value={formData.comment_Postuler}
//             onChange={(e) => setFormData({ ...formData, comment_Postuler: e.target.value })}
//           />
//           <TextField
//             label="Commentaires internes"
//             variant="outlined"
//             fullWidth
//             multiline
//             rows={2}
//             value={formData.commentaires}
//             onChange={(e) => setFormData({ ...formData, commentaires: e.target.value })}
//             className="mt-3"
//           />
//         </Paper>

//         {/* ACTIONS */}
//         <div className="flex justify-end gap-4">
//           <Button
//             variant="secondary"
//             onClick={() => {
//               showInfoToast('Création annulée');
//               onCancel();
//             }}
//             disabled={loading}
//           >
//             Annuler
//           </Button>
//           <Button
//             type="submit"
//             variant="primary"
//             disabled={loading}
//             className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800"
//           >
//             {loading ? 'Publication en cours...' : 'Publier l\'offre'}
//           </Button>
//         </div>
//       </form>
//     </div>
//   );
// };

// // ---------------- Company List ----------------
// const CompanyList: React.FC<{ 
//   onSelectCompany: (company: Company) => void;
//   onCreateOffer: (company: Company) => void;
// }> = ({ onSelectCompany, onCreateOffer }) => {
//   const [companies, setCompanies] = useState<Company[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [currentPage, setCurrentPage] = useState(0);
//   const [pageSize, setPageSize] = useState(10);
//   const [totalItems, setTotalItems] = useState(0);
//   const [searchQuery, setSearchQuery] = useState('');
//   const [deleteLoading, setDeleteLoading] = useState<string | null>(null);

//   const [filters, setFilters] = useState<FilterOptions>({
//     page: 0,
//     pageSize: 10,
//     filterModel: { items: [] }
//   });

//   const fetchCompanies = async () => {
//     try {
//       setLoading(true);
      
//       const data = await apiService.getCompanies({ 
//         page: currentPage + 1,
//         search: searchQuery || undefined 
//       });
      
//       setCompanies(data.results || []);
//       setTotalItems(data.pagination?.count || 0);
       
//     } catch (err) {
//       console.error(err);
//       showErrorToast('Erreur lors du chargement des entreprises');
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => { 
//     fetchCompanies(); 
//   }, [currentPage, pageSize, searchQuery]);

//   const handleDelete = async (id: string) => {
//     if (!window.confirm('Êtes-vous sûr de vouloir supprimer cette entreprise ? Cette action est irréversible.')) {
//       showInfoToast('Suppression annulée');
//       return;
//     }
    
//     try {
//       setDeleteLoading(id);
//       const loadingToast = showLoadingToast('Suppression en cours...');
      
//       await apiService.deleteCompany(id);
      
//       toast.dismiss(loadingToast);
//       showSuccessToast('Entreprise supprimée avec succès');
//       fetchCompanies();
//     } catch (error: any) {
//       console.error('Erreur suppression:', error);
//       const errorMessage = error.response?.data?.message || 'Erreur lors de la suppression';
//       showErrorToast(errorMessage);
//     } finally {
//       setDeleteLoading(null);
//     }
//   };

//   const getConventionStatus = (accord: string) => {
//     switch (accord) {
//       case 'oui':
//         return { label: 'Convention signée', color: 'bg-green-100 text-green-800', icon: CheckCircle };
//       case 'non':
//         return { label: 'À signer', color: 'bg-amber-100 text-amber-800', icon: AlertCircle };
//       case 'en_cours':
//         return { label: 'En cours', color: 'bg-blue-100 text-blue-800', icon: FileCheck };
//       default:
//         return { label: 'Inconnu', color: 'bg-gray-100 text-gray-800', icon: AlertCircle };
//     }
//   };

//   const columns: GridColDef<Company>[] = useMemo(() => [
//     {
//       field: 'Entreprise_d_accueil',
//       headerName: "Entreprise",
//       flex: 1.5,
//       minWidth: 200,
//       renderCell: (params) => (
//         <div className="flex items-center gap-3">
        
//           <div>
//             <div className="font-semibold text-gray-900">{params.value}</div>
//             <div className="text-xs text-gray-500">
//               <div className="flex items-center gap-1">
//                 <User className="w-3 h-3" />
//                 {params.row.Nom_premiere_personne_responsable}
//               </div>
//             </div>
//           </div>
//         </div>
//       ),
//     },
//     {
//       field: 'accord_Convention',
//       headerName: 'Convention',
//       flex: 1,
//       minWidth: 120,
//       renderCell: (params) => {
//         const status = getConventionStatus(params.value);
//         const Icon = status.icon;
//         return (
//           <div className={`flex items-center gap-2 px-3 py-1 rounded-full ${status.color}`}>
//             <Icon className="w-3 h-3" />
//             <span className="text-xs font-medium">{status.label}</span>
//           </div>
//         );
//       },
//     },
//     {
//       field: 'contact',
//       headerName: 'Contact',
//       flex: 1,
//       minWidth: 180,
//       renderCell: (params) => (
//         <div className="space-y-1">
//           <div className="flex items-center gap-2 text-sm">
//             <Mail className="w-3 h-3 text-gray-400" />
//             <span className="text-gray-700 truncate">{params.row.email || 'Non renseigné'}</span>
//           </div>
//           <div className="flex items-center gap-2 text-sm">
//             <Phone className="w-3 h-3 text-gray-400" />
//             <span className="text-gray-700">{params.row.tel || 'Non renseigné'}</span>
//           </div>
//         </div>
//       ),
//     },
//     {
//       field: 'fonction',
//       headerName: 'Fonction',
//       flex: 1,
//       minWidth: 120,
//       renderCell: (params) => (
//         <div className="text-gray-700">
//           {params.value || 'Non spécifié'}
//         </div>
//       ),
//     },
//     {
//       field: 'actions',
//       headerName: 'Actions',
//       flex: 1,
//       minWidth: 220,
//       sortable: false,
//       filterable: false,
//       renderCell: (params) => (
//         <div className="flex gap-2">
//           <button
//             onClick={() => onSelectCompany(params.row)}
//             className="px-4 py-2 text-sm font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors flex items-center gap-2"
//             title="Voir les détails"
//           >
//             <Eye className="w-4 h-4" />
//             Détails
//           </button>
//           <button
//             onClick={() => onCreateOffer(params.row)}
//             className="px-4 py-2 text-sm font-medium text-green-700 bg-green-50 hover:bg-green-100 rounded-lg transition-colors flex items-center gap-2"
//             title="Créer une offre"
//           >
//             <Plus className="w-4 h-4" />
//             Offre
//           </button>
//           <button
//             onClick={() => handleDelete(params.row.id!)}
//             disabled={deleteLoading === params.row.id}
//             className="px-3 py-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
//             title="Supprimer l'entreprise"
//           >
//             {deleteLoading === params.row.id ? (
//               <div className="w-4 h-4 border-2 border-red-600 border-t-transparent rounded-full animate-spin" />
//             ) : (
//               <Trash2 className="w-4 h-4" />
//             )}
//           </button>
//         </div>
//       ),
//     },
//   ], [onSelectCompany, onCreateOffer, deleteLoading]);

//   const [file, setFile] = useState<File | null>(null);
//  const handleImport = async () => {
//     if (!file) {
//       alert("Veuillez sélectionner un fichier !");
//       return;
//     }
//     try {
//       const resp = await apiService.importEntreprises(file);
//       console.log("Import réussi :", resp);
//     } catch (error) {
//       console.error("Erreur lors de l'import :", error);
//     }
//   };

//   return (
//     <div className="w-100">
//       {/* Header */}
//       <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
//         <div>
//           <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
//             <Building2 className="w-7 h-7 text-blue-600" />
//             Gestion des entreprises partenaires
//           </h2>
//           <p className="text-gray-600 mt-1">
//             Consultez et gérez les entreprises partenaires de stage
//           </p>
//         </div>
        
//         <div className="flex items-center gap-3">
//           {/* Search Bar */}
         
          
//           {/* <Button
//             className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800"
//             onClick={() => {
//               hadnelimport()
//             }}
//           >
//             <Plus className="w-4 h-4" />
//              entreprise
//           </Button> */}
//         </div>
//       </div>

      

//       {/* Table */}
//       <Paper elevation={1} className="rounded-xl overflow-hidden">
//         <Box sx={{ width: '100%' }}>
//           <DataGrid
//             rows={companies.map(company => ({
//               ...company,
//               id: company.id || `temp-${Math.random()}`
//             }))}
//             columns={columns}
//             loading={loading}
//             pageSizeOptions={[10, 20, 50]}
//             paginationModel={{
//               page: currentPage,
//               pageSize: pageSize,
//             }}
//             onPaginationModelChange={(model) => {
//               setCurrentPage(model.page);
//               setPageSize(model.pageSize);
//               showInfoToast(`Page ${model.page + 1} sur ${Math.ceil(totalItems / model.pageSize)}`);
//             }}
//             filterMode="client"
//             filterModel={filters.filterModel}
//             onFilterModelChange={(model) => {
//               setFilters((p) => ({
//                 ...p,
//                 filterModel: model,
//                 page: 0,
//               }));
//               if (model.items.length > 0) {
//                 showInfoToast('Filtres appliqués');
//               }
//             }}
//             slots={{ toolbar: GridToolbar }}
//             disableRowSelectionOnClick
//             rowCount={totalItems}
//             paginationMode="server"
//             sx={{
//               '& .MuiDataGrid-columnHeaders': {
//                 backgroundColor: '#f9fafb',
//                 fontWeight: 'bold',
//               },
//               '& .MuiDataGrid-row:hover': {
//                 backgroundColor: '#f3f4f6',
//               },
//               '& .MuiDataGrid-cell': {
//                 padding: '0 16px',
//               },
//               '& .MuiDataGrid-virtualScroller': {
//                 minHeight: '200px',
//               },
//             }}
//           />
//         </Box>
//       </Paper>
//     </div>
//   );
// };

// // ---------------- Company Details ----------------
// const CompanyDetails: React.FC<{ 
//   company: Company;
//   onBack: () => void;
//   onCreateOffer: (company: Company) => void;
// }> = ({ company, onBack, onCreateOffer }) => {
//   const [details, setDetails] = useState<CompanyDetailsType | null>(null);
//   const [loading, setLoading] = useState(true);
//   const [activeTab, setActiveTab] = useState<'info' | 'offers'>('info');

//   useEffect(() => {
//     const fetchDetails = async () => {
//       try {
//         setLoading(true);
        
//         const data = await apiService.getCompanyDetails(company.id!);
//         setDetails(data);
        
//       } catch (err) {
//         console.error(err);
//         showErrorToast('Erreur lors du chargement des détails');
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchDetails();
//   }, [company]);

//   const getConventionStatus = (accord: string) => {
//     switch (accord) {
//       case 'oui':
//         return { label: 'Convention signée', color: 'bg-green-100 text-green-800', icon: CheckCircle };
//       case 'non':
//         return { label: 'À signer', color: 'bg-amber-100 text-amber-800', icon: AlertCircle };
//       case 'en_cours':
//         return { label: 'En cours', color: 'bg-blue-100 text-blue-800', icon: FileCheck };
//       default:
//         return { label: 'Inconnu', color: 'bg-gray-100 text-gray-800', icon: AlertCircle };
//     }
//   };

//   if (loading) {
//     return (
//       <div className="flex items-center justify-center py-12">
//         <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
//       </div>
//     );
//   }

//   if (!details) {
//     return (
//       <div className="text-center py-12">
//         <AlertCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
//         <h3 className="text-lg font-semibold text-gray-500 mb-2">Aucun détail disponible</h3>
//         <p className="text-gray-400">Impossible de charger les informations de l'entreprise</p>
//       </div>
//     );
//   }

//   const conventionStatus = getConventionStatus(details.accord_Convention);
//   const Icon = conventionStatus.icon;

//   return (
//     <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
//       {/* Header with back button */}
//       <div className="flex items-center justify-between mb-6">
//         <button
//           onClick={() => {
//             onBack();
//           }}
//           className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
//         >
//           <ChevronLeft className="w-5 h-5" />
//           Retour à la liste
//         </button>
//         <div className="flex items-center gap-3">
//           <div className={`flex items-center gap-2 px-4 py-2 ${conventionStatus.color} rounded-lg`}>
//             <Icon className="w-4 h-4" />
//             <span className="font-medium">{conventionStatus.label}</span>
//           </div>
//           <Button
//             onClick={() => onCreateOffer(company)}
//             className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
//           >
//             <Plus className="w-4 h-4" />
//             Nouvelle offre
//           </Button>
//         </div>
//       </div>

//       {/* Company Header */}
//       <div className="flex items-start gap-6 mb-8 p-4 bg-gradient-to-r from-blue-50 to-gray-50 rounded-xl border">
//         <div className="flex-shrink-0 w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
//           <Building2 className="w-10 h-10 text-white" />
//         </div>
//         <div className="flex-1">
//           <h1 className="text-3xl font-bold text-gray-900 mb-2">{details.Entreprise_d_accueil}</h1>
//           <div className="flex flex-wrap gap-4 text-gray-600">
//             <div className="flex items-center gap-2">
//               <User className="w-4 h-4" />
//               <span className="font-medium">{details.Nom_premiere_personne_responsable}</span>
//             </div>
//             {details.fonction && (
//               <div className="flex items-center gap-2">
//                 <Briefcase className="w-4 h-4" />
//                 <span>{details.fonction}</span>
//               </div>
//             )}
//           </div>
//         </div>
//         <div className="flex flex-col items-end">
//           <div className="text-center mb-2">
//             <div className="text-2xl font-bold text-blue-700">{details.nombre_offres || 0}</div>
//             <div className="text-sm text-gray-500">offres publiées</div>
//           </div>
//           <Button
//             onClick={() => {
//               setActiveTab('offers');
//               showInfoToast('Affichage des offres');
//             }}
//             className="bg-blue-600 hover:bg-blue-700"
//           >
//             <ExternalLink className="w-4 h-4" />
//             Voir les offres
//           </Button>
//         </div>
//       </div>

//       {/* Tabs */}
//       <div className="border-b border-gray-200 mb-6">
//         <div className="flex gap-6">
//           <button
//             onClick={() => {
//               setActiveTab('info');
//             }}
//             className={`pb-3 px-1 font-medium transition-colors ${
//               activeTab === 'info'
//                 ? 'text-blue-600 border-b-2 border-blue-600'
//                 : 'text-gray-500 hover:text-gray-700'
//             }`}
//           >
//             <span className="flex items-center gap-2">
//               <FileText className="w-4 h-4" />
//               Informations générales
//             </span>
//           </button>
//           <button
//             onClick={() => {
//               setActiveTab('offers');
//             }}
//             className={`pb-3 px-1 font-medium transition-colors ${
//               activeTab === 'offers'
//                 ? 'text-blue-600 border-b-2 border-blue-600'
//                 : 'text-gray-500 hover:text-gray-700'
//             }`}
//           >
//             <span className="flex items-center gap-2">
//               <Briefcase className="w-4 h-4" />
//               Offres de stage ({details.offres_details?.length || 0})
//             </span>
//           </button>
//         </div>
//       </div>

//       {/* Tab Content */}
//       {activeTab === 'info' ? (
//         <div className="space-y-8">
//           {/* Contact Information */}
//           <div>
//             <h3 className="text-xl font-semibold text-gray-900 mb-6">Contact & Convention</h3>
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               <div className="border border-green-200 rounded-xl p-4">
//                 <div className="flex items-center gap-3 mb-2">
//                   <div className="p-2 bg-green-100 rounded-lg">
//                     <Mail className="w-5 h-5 text-green-600" />
//                   </div>
//                   <span className="text-sm font-medium text-green-700">Email professionnel</span>
//                 </div>
//                 <p className={`text-lg font-semibold text-green-900 ${!details.email ? 'italic text-gray-500' : ''}`}>
//                   {details.email || 'Non renseigné'}
//                 </p>
//               </div>
              
//               <div className="border border-purple-200 rounded-xl p-4">
//                 <div className="flex items-center gap-3 mb-2">
//                   <div className="p-2 bg-purple-100 rounded-lg">
//                     <Phone className="w-5 h-5 text-purple-600" />
//                   </div>
//                   <span className="text-sm font-medium text-purple-700">Téléphone</span>
//                 </div>
//                 <p className={`text-lg font-semibold text-purple-900 ${!details.tel ? 'italic text-gray-500' : ''}`}>
//                   {details.tel || 'Non renseigné'}
//                 </p>
//               </div>
//             </div>
//           </div>

//           {/* Additional Information */}
//           {details.commentaire && (
//             <div>
//               <h3 className="text-xl font-semibold text-gray-900 mb-6">Commentaires & Notes</h3>
//               <div className="border border-amber-200 rounded-xl p-6">
//                 <p className="text-gray-700 whitespace-pre-line">{details.commentaire}</p>
//               </div>
//             </div>
//           )}

//           {/* Offers Summary */}
//           <div>
//             <h3 className="text-xl font-semibold text-gray-900 mb-6">Synthèse des offres</h3>
//             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//               <div className="border border-green-200 rounded-xl p-6">
//                 <div className="text-center">
//                   <div className="text-4xl font-bold text-green-800 mb-2">
//                     {details.nombre_offres || 0}
//                   </div>
//                   <div className="text-green-700 font-medium">Total offres</div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       ) : (
//         <div className="space-y-3">
//           {details.offres_details && details.offres_details.length > 0 ? (
//             <div className="border border-gray-200 rounded-lg overflow-hidden">
//               <div className="overflow-x-auto">
//                 <table className="min-w-full">
//                   <thead>
//                     <tr className="bg-gray-50">
//                       <th className="px-3 py-2 text-left text-xs font-medium text-gray-500">Sujet</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {details.offres_details.map((offer: OfferDetails, index) => (
//                       <tr 
//                         key={offer.id} 
//                         className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}
//                       >
//                         <td className="px-3 py-2">
//                           <div className="text-sm font-medium text-gray-900">{offer.sujet_Stage}</div>
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>
//               <div className="px-3 py-2 bg-gray-50 border-t border-gray-200 text-xs text-gray-500">
//                 {details.offres_details.length} offre(s)
//               </div>
//             </div>
//           ) : (
//             <div className="text-center py-4 border border-dashed border-gray-300 rounded-lg">
//               <Briefcase className="w-8 h-8 text-gray-300 mx-auto mb-1" />
//               <p className="text-sm text-gray-500">Aucune offre de stage</p>
//               <Button
//                 onClick={() => onCreateOffer(company)}
//                 className="mt-2 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
//               >
//                 <Plus className="w-4 h-4" />
//                 Créer une première offre
//               </Button>
//             </div>
//           )}
//         </div>
//       )}
//     </div>
//   );
// };

// // ---------------- Page principale ----------------
// export default function AdminDetailsOffreEntreprise() {
//   const [viewMode, setViewMode] = useState<'list' | 'details' | 'createOffer'>('list');
//   const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);

//   const handleSelectCompany = (company: Company) => {
//     setSelectedCompany(company);
//     setViewMode('details');
//   };

//   const handleCreateOffer = (company: Company) => {
//     setSelectedCompany(company);
//     setViewMode('createOffer');
//   };

//   const handleBackToList = () => {
//     setViewMode('list');
//     setSelectedCompany(null);
//   };

//   const handleOfferCreated = () => {
//     showSuccessToast('Offre créée avec succès !');
//     // Rafraîchir les données si nécessaire
//     if (selectedCompany) {
//       setViewMode('details');
//     } else {
//       setViewMode('list');
//     }
//   };

//   return (
//     <>
//       {/* Toast Container */}
//       <ToastContainer
//         position="top-right"
//         autoClose={5000}
//         hideProgressBar={false}
//         newestOnTop={false}
//         closeOnClick
//         rtl={false}
//         pauseOnFocusLoss
//         draggable
//         pauseOnHover
//         theme="light"
//       />

//       <div className="min-h-screen p-6 bg-gradient-to-b from-gray-50 to-gray-100">
//         <div className="max-w-7xl mx-auto">
//           {/* Affichage conditionnel selon le mode */}
//           {viewMode === 'list' && (
//             <CompanyList 
//               onSelectCompany={handleSelectCompany}
//               onCreateOffer={handleCreateOffer}
//             />
//           )}

//           {viewMode === 'details' && selectedCompany && (
//             <CompanyDetails 
//               company={selectedCompany}
//               onBack={handleBackToList}
//               onCreateOffer={handleCreateOffer}
//             />
//           )}

//           {viewMode === 'createOffer' && selectedCompany && (
//             <CreateOffreForm
//               companyId={selectedCompany.id!}
//               companyName={selectedCompany.Entreprise_d_accueil}
//               onCancel={() => setViewMode(selectedCompany ? 'details' : 'list')}
//               onSuccess={handleOfferCreated}
//             />
//           )}
//         </div>
//       </div>
//     </>
//   );
// }


import React, { useState, useEffect, useMemo } from 'react';
import { DataGrid, GridColDef, GridToolbar } from '@mui/x-data-grid';
import apiService from './apiserver';
import { Company, OfferDetails, CompanyDetailsType } from './types';
import { 
  Plus, 
  Trash2, 
  Building2, 
  Mail, 
  Phone, 
  User, 
  FileText, 
  ChevronLeft,
  ExternalLink,
  AlertCircle,
  Briefcase,
  CheckCircle,
  FileCheck,
  Search,
  XCircle,
  Eye,
  Save,
  CheckSquare,
  ArrowLeft
} from 'lucide-react';
import { Button } from '../Etudiant/SharedUI';
import { 
  Paper, 
  Box,
  TextField,
  Checkbox,
  FormControlLabel,
  Chip,
  Stack,
  MenuItem,
  Select,
  InputLabel,
  FormControl,
  OutlinedInput,
  Radio,
  RadioGroup,
  FormLabel
} from '@mui/material';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import axios from 'axios';

interface FilterOptions {
  page: number;
  pageSize: number;
  filterModel: any;
}

// ---------------- ENUM POUR RÉMUNÉRATION ----------------
enum RemunerationType {
  REMUNERE = 'remunere',
  NON_REMUNERE = 'non_remunere',
  A_NEGOCIER = 'a_negocier'
}

// ---------------- FONCTIONS TOAST ----------------
const showSuccessToast = (message: string) => {
  toast.success(message, {
    icon: () => <CheckCircle className="w-5 h-5" />,
  });
};

const showErrorToast = (message: string) => {
  toast.error(message, {
    icon: () => <XCircle className="w-5 h-5" />,
  });
};

const showInfoToast = (message: string) => {
  toast.info(message);
};

const showWarningToast = (message: string) => {
  toast.warning(message);
};

const showLoadingToast = (message: string) => {
  return toast.loading(message);
};

// ---------------- FORMULAIRE CREATE OFFRE ----------------
const CreateOffreForm: React.FC<{ 
  companyId: string;
  companyName: string;
  onCancel: () => void;
  onSuccess: () => void;
}> = ({ companyId, companyName, onCancel, onSuccess }) => {
  const [technologieInput, setTechnologieInput] = useState('');
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    sujet_Stage: '',
    description: '',
    duree: '',
    technologie: [] as string[],
    confirmation_stage: true,
    delivrables_attendus: '',
    nbre_stagaire: 1,
    remunerer: RemunerationType.NON_REMUNERE,
    comment_Postuler: '',
    commentaires: '',
    domaine: [] as string[],
    niveauDemande: '',
    status: 'Prive' as 'Prive' | 'Public',
  });

  const domainesOptions = [
    { value: 'DSI', label: 'DSI' },
    { value: 'RSS', label: 'RSS' },
    { value: 'DWM', label: 'DWM' },
  ];

  const niveauxOptions = [
    { value: '1', label: 'Premier annee' },
    { value: '2', label: 'dexieme annee' },
    { value: '3', label: 'Troisieme annee' },
  ];

  // ---------------- TECHNOLOGIES ----------------
  const addTechnologie = () => {
    const trimmedInput = technologieInput.trim();
    if (trimmedInput && !formData.technologie.includes(trimmedInput)) {
      setFormData(prev => ({
        ...prev,
        technologie: [...prev.technologie, trimmedInput]
      }));
      setTechnologieInput('');
      showInfoToast(`Technologie "${trimmedInput}" ajoutée`);
    }
  };

  const removeTechnologie = (tech: string) => {
    setFormData(prev => ({
      ...prev,
      technologie: prev.technologie.filter(t => t !== tech)
    }));
    showInfoToast(`Technologie "${tech}" supprimée`);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addTechnologie();
    }
  };

  // ---------------- DOMAINES ----------------
  const handleDomaineChange = (event: any) => {
    const value = event.target.value;
    setFormData(prev => ({
      ...prev,
      domaine: typeof value === 'string' ? value.split(',') : value,
    }));
  };

  // ---------------- VALIDATION ----------------
  const validateForm = () => {
    if (!formData.sujet_Stage.trim()) {
      showErrorToast('Le sujet du stage est requis');
      return false;
    }

    if (!formData.description.trim()) {
      showErrorToast('La description est requise');
      return false;
    }

    if (!formData.duree.trim()) {
      showErrorToast('La durée du stage est requise');
      return false;
    }

    if (formData.technologie.length === 0) {
      showErrorToast('Veuillez ajouter au moins une technologie');
      return false;
    }

    if (formData.domaine.length === 0) {
      showErrorToast('Veuillez sélectionner au moins un domaine');
      return false;
    }

    return true;
  };

  // ---------------- SUBMIT ----------------
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    try {
      setLoading(true);
      const loadingToast = showLoadingToast('Création de l\'offre en cours...');
      
      await apiService.createOffer({
        ...formData,
        entreprise: companyId,
      });
      
      toast.dismiss(loadingToast);
      showSuccessToast('Offre créée avec succès !');
      
      // Appel de la fonction de succès pour revenir à la liste
      setTimeout(() => {
        onSuccess();
      }, 1500);
      
    } catch (err: any) {
      console.error('Erreur lors de la création:', err);
      
      let errorMessage = 'Erreur lors de la création de l\'offre';
      
      if (err.response) {
        if (err.response.status === 400) {
          errorMessage = 'Données invalides. Veuillez vérifier les informations saisies.';
        } else if (err.response.status === 401) {
          errorMessage = 'Vous devez être connecté pour créer une offre.';
        } else if (err.response.status === 403) {
          errorMessage = 'Vous n\'avez pas les permissions nécessaires.';
        } else if (err.response.status === 500) {
          errorMessage = 'Erreur serveur. Veuillez réessayer plus tard.';
        }
      } else if (err.request) {
        errorMessage = 'Problème de connexion. Vérifiez votre réseau.';
      }
      
      showErrorToast(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      {/* HEADER */}
      <div className="space-y-2">
        <div className="flex items-center gap-4">
          <button
            onClick={onCancel}
            className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Retour
          </button>
        </div>
        <h1 className="text-3xl font-bold text-gray-900">
          Créer un offre pour {companyName}
        </h1>
        <p className="text-gray-600">Remplissez les informations pour publier une nouvelle offre</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* SECTION 1: Infos Stage */}
        <Paper className="p-6" elevation={3}>
          <div className="flex items-center gap-2 mb-4">
            <FileText className="text-blue-600 w-5 h-5" />
            <h2 className="text-lg font-semibold">Informations du stage</h2>
            <span className="text-red-500 ml-auto">* Champs obligatoires</span>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <TextField
              label="Sujet du stage *"
              variant="outlined"
              fullWidth
              required
              error={!formData.sujet_Stage.trim()}
              helperText={!formData.sujet_Stage.trim() ? "Ce champ est requis" : ""}
              value={formData.sujet_Stage}
              onChange={(e) => setFormData({ ...formData, sujet_Stage: e.target.value })}
            />
            
            <FormControl fullWidth>
              <InputLabel id="domaine-label">Domaine *</InputLabel>
              <Select
                labelId="domaine-label"
                multiple
                value={formData.domaine}
                onChange={handleDomaineChange}
                input={<OutlinedInput label="Domaine *" />}
                renderValue={(selected) => (
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                    {(selected as string[]).map((value) => (
                      <Chip key={value} label={value} />
                    ))}
                  </Box>
                )}
                error={formData.domaine.length === 0}
              >
                {domainesOptions.map((option) => (
                  <MenuItem key={option.value} value={option.value}>
                    {option.label}
                  </MenuItem>
                ))}
              </Select>
              {formData.domaine.length === 0 && (
                <span className="text-red-500 text-xs mt-1 ml-3">Au moins un domaine est requis</span>
              )}
            </FormControl>

            <TextField
              label="Durée (ex: 3 mois) *"
              variant="outlined"
              fullWidth
              required
              error={!formData.duree.trim()}
              helperText={!formData.duree.trim() ? "Ce champ est requis" : ""}
              value={formData.duree}
              onChange={(e) => setFormData({ ...formData, duree: e.target.value })}
            />
            
            <FormControl fullWidth>
              <InputLabel id="niveau-label">Niveau demandé</InputLabel>
              <Select
                labelId="niveau-label"
                value={formData.niveauDemande}
                label="Niveau demandé"
                onChange={(e) => setFormData({ ...formData, niveauDemande: e.target.value as string })}
              >
                {niveauxOptions.map((option) => (
                  <MenuItem key={option.value} value={option.value}>
                    {option.label}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            
            <TextField
              label="Description détaillée *"
              variant="outlined"
              fullWidth
              multiline
              rows={4}
              className="md:col-span-2"
              required
              error={!formData.description.trim()}
              helperText={!formData.description.trim() ? "Ce champ est requis" : ""}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            />
            
            <TextField
              label="Délivrables attendus"
              variant="outlined"
              fullWidth
              multiline
              rows={2}
              value={formData.delivrables_attendus}
              onChange={(e) =>
                setFormData({ ...formData, delivrables_attendus: e.target.value })
              }
            />
            
            <TextField
              label="Nombre de stagiaires"
              type="number"
              variant="outlined"
              fullWidth
              inputProps={{ min: 1 }}
              value={formData.nbre_stagaire}
              onChange={(e) =>
                setFormData({ ...formData, nbre_stagaire: Number(e.target.value) })
              }
            />
            
            <FormControl fullWidth>
              <InputLabel id="status-label">Statut</InputLabel>
              <Select
                labelId="status-label"
                value={formData.status}
                label="Statut"
                onChange={(e) => setFormData({ ...formData, status: e.target.value as 'Prive' | 'Public' })}
              >
                <MenuItem value="Prive">Privé</MenuItem>
                <MenuItem value="Public">Public</MenuItem>
              </Select>
            </FormControl>
          </div>
        </Paper>

        {/* SECTION 2: Technologies */}
        <Paper className="p-6" elevation={3}>
          <div className="flex items-center gap-2 mb-4">
            <Plus className="w-5 h-5 text-green-600" />
            <h2 className="text-lg font-semibold">Technologies *</h2>
            {formData.technologie.length === 0 && (
              <span className="text-red-500 text-sm">Au moins une technologie est requise</span>
            )}
          </div>
          <div className="flex gap-2 mb-3">
            <TextField
              label="Ajouter une technologie"
              variant="outlined"
              fullWidth
              value={technologieInput}
              onChange={(e) => setTechnologieInput(e.target.value)}
              onKeyPress={handleKeyPress}
            />
            <Button 
              onClick={addTechnologie}
              disabled={!technologieInput.trim()}
              className="bg-blue-600 hover:bg-blue-700"
            >
              Ajouter
            </Button>
          </div>
          <Stack direction="row" spacing={1} flexWrap="wrap">
            {formData.technologie.length > 0 ? (
              formData.technologie.map((tech) => (
                <div key={tech} className="flex items-center gap-1 mb-2">
                  <Chip
                    label={tech}
                    onDelete={() => removeTechnologie(tech)}
                    color="primary"
                  />
                </div>
              ))
            ) : (
              <div className="text-gray-500 italic p-2">
                Aucune technologie ajoutée. Veuillez en ajouter au moins une.
              </div>
            )}
          </Stack>
        </Paper>

        {/* SECTION 3: Conditions avec 3 options radio */}
        <Paper className="p-6" elevation={3}>
          <div className="flex items-center gap-2 mb-4">
            <CheckSquare className="text-green-600 w-5 h-5" />
            <h2 className="text-lg font-semibold">Conditions</h2>
          </div>
          
          {/* Options de rémunération */}
          <FormControl component="fieldset" className="w-full mb-6">
            <FormLabel component="legend" className="text-sm font-medium text-gray-700 mb-3">
              Type de rémunération *
            </FormLabel>
            <RadioGroup
              value={formData.remunerer}
              onChange={(e) => setFormData({ ...formData, remunerer: e.target.value as RemunerationType })}
              className="space-y-3"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Option 1: Rémunéré */}
                <div 
                  className={`border-2 rounded-lg p-4 cursor-pointer transition-all ${
                    formData.remunerer === RemunerationType.REMUNERE 
                      ? 'border-blue-500 bg-blue-50' 
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => setFormData({ ...formData, remunerer: RemunerationType.REMUNERE })}
                >
                  <FormControlLabel
                    value={RemunerationType.REMUNERE}
                    control={
                      <Radio 
                        sx={{
                          color: '#10b981',
                          '&.Mui-checked': {
                            color: '#10b981',
                          },
                        }}
                      />
                    }
                    label={
                      <div>
                        <div className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          <span className="font-medium text-green-700">Rémunéré</span>
                        </div>
                        <div className="text-sm text-green-600 mt-1">Avec gratification</div>
                      </div>
                    }
                  />
                </div>
                
                {/* Option 2: Non rémunéré */}
                <div 
                  className={`border-2 rounded-lg p-4 cursor-pointer transition-all ${
                    formData.remunerer === RemunerationType.NON_REMUNERE 
                      ? 'border-blue-500 bg-blue-50' 
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => setFormData({ ...formData, remunerer: RemunerationType.NON_REMUNERE })}
                >
                  <FormControlLabel
                    value={RemunerationType.NON_REMUNERE}
                    control={
                      <Radio 
                        sx={{
                          color: '#ef4444',
                          '&.Mui-checked': {
                            color: '#ef4444',
                          },
                        }}
                      />
                    }
                    label={
                      <div>
                        <div className="flex items-center gap-2">
                          <XCircle className="w-4 h-4 text-red-500" />
                          <span className="font-medium text-red-700">Non rémunéré</span>
                        </div>
                        <div className="text-sm text-red-600 mt-1">Sans gratification</div>
                      </div>
                    }
                  />
                </div>
                
                {/* Option 3: À négocier */}
                <div 
                  className={`border-2 rounded-lg p-4 cursor-pointer transition-all ${
                    formData.remunerer === RemunerationType.A_NEGOCIER 
                      ? 'border-blue-500 bg-blue-50' 
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => setFormData({ ...formData, remunerer: RemunerationType.A_NEGOCIER })}
                >
                  <FormControlLabel
                    value={RemunerationType.A_NEGOCIER}
                    control={
                      <Radio 
                        sx={{
                          color: '#f59e0b',
                          '&.Mui-checked': {
                            color: '#f59e0b',
                          },
                        }}
                      />
                    }
                    label={
                      <div>
                        <div className="flex items-center gap-2">
                          <AlertCircle className="w-4 h-4 text-amber-500" />
                          <span className="font-medium text-amber-700">À négocier</span>
                        </div>
                        <div className="text-sm text-amber-600 mt-1">À discuter avec l'entreprise</div>
                      </div>
                    }
                  />
                </div>
              </div>
            </RadioGroup>
          </FormControl>
          
          {/* Confirmation du stage */}
          <div className="mt-6 pt-6 border-t">
            <FormControlLabel
              control={
                <Checkbox
                  checked={formData.confirmation_stage}
                  onChange={(e) =>
                    setFormData({ ...formData, confirmation_stage: e.target.checked })
                  }
                />
              }
              label={
                <div>
                  <div className="font-medium">Stage déjà confirmé</div>
                  <div className="text-sm text-gray-500">Le stage est-il déjà validé et prêt à être attribué ?</div>
                </div>
              }
            />
          </div>
        </Paper>

        {/* SECTION 4: Commentaires */}
        <Paper className="p-6" elevation={3}>
          <div className="flex items-center gap-2 mb-4">
            <Mail className="text-purple-600 w-5 h-5" />
            <h2 className="text-lg font-semibold">Informations complémentaires</h2>
          </div>
          <TextField
            label="Comment postuler ?"
            variant="outlined"
            fullWidth
            multiline
            rows={3}
            placeholder="Ex: Envoyer CV et lettre de motivation à..."
            value={formData.comment_Postuler}
            onChange={(e) => setFormData({ ...formData, comment_Postuler: e.target.value })}
          />
          <TextField
            label="Commentaires internes"
            variant="outlined"
            fullWidth
            multiline
            rows={2}
            placeholder="Notes internes pour l'administration"
            value={formData.commentaires}
            onChange={(e) => setFormData({ ...formData, commentaires: e.target.value })}
            className="mt-3"
          />
        </Paper>

        {/* ACTIONS */}
        <div className="flex justify-end gap-4">
          <Button
            variant="secondary"
            onClick={() => {
              showInfoToast('Création annulée');
              onCancel();
            }}
            disabled={loading}
          >
            Annuler
          </Button>
          <Button
            type="submit"
            variant="primary"
            disabled={loading}
            className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800"
          >
            {loading ? 'Publication en cours...' : 'Publier l\'offre'}
          </Button>
        </div>
      </form>
    </div>
  );
};

// ---------------- Company List ----------------
const CompanyList: React.FC<{ 
  onSelectCompany: (company: Company) => void;
  onCreateOffer: (company: Company) => void;
}> = ({ onSelectCompany, onCreateOffer }) => {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [totalItems, setTotalItems] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [deleteLoading, setDeleteLoading] = useState<string | null>(null);

  const [filters, setFilters] = useState<FilterOptions>({
    page: 0,
    pageSize: 10,
    filterModel: { items: [] }
  });

  const fetchCompanies = async () => {
    try {
      setLoading(true);
      
      const data = await apiService.getCompanies({ 
        page: currentPage + 1,
        search: searchQuery || undefined 
      });
      
      setCompanies(data.results || []);
      setTotalItems(data.pagination?.count || 0);
       
    } catch (err) {
      console.error(err);
      showErrorToast('Erreur lors du chargement des entreprises');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { 
    fetchCompanies(); 
  }, [currentPage, pageSize, searchQuery]);

  const handleDelete = async (id: string) => {
    if (!window.confirm('Êtes-vous sûr de vouloir supprimer cette entreprise ? Cette action est irréversible.')) {
      showInfoToast('Suppression annulée');
      return;
    }
    
    try {
      setDeleteLoading(id);
      const loadingToast = showLoadingToast('Suppression en cours...');
      
      await apiService.deleteCompany(id);
      
      toast.dismiss(loadingToast);
      showSuccessToast('Entreprise supprimée avec succès');
      fetchCompanies();
    } catch (error: any) {
      console.error('Erreur suppression:', error);
      const errorMessage = error.response?.data?.message || 'Erreur lors de la suppression';
      showErrorToast(errorMessage);
    } finally {
      setDeleteLoading(null);
    }
  };

  const getConventionStatus = (accord: string) => {
    switch (accord) {
      case 'oui':
        return { label: 'Convention signée', color: 'bg-green-100 text-green-800', icon: CheckCircle };
      case 'non':
        return { label: 'À signer', color: 'bg-amber-100 text-amber-800', icon: AlertCircle };
      case 'en_cours':
        return { label: 'En cours', color: 'bg-blue-100 text-blue-800', icon: FileCheck };
      default:
        return { label: 'Inconnu', color: 'bg-gray-100 text-gray-800', icon: AlertCircle };
    }
  };

  const columns: GridColDef<Company>[] = useMemo(() => [
    {
      field: 'Entreprise_d_accueil',
      headerName: "Entreprise",
      flex: 1.5,
      minWidth: 200,
      renderCell: (params) => (
        <div className="flex items-center gap-3">
        
          <div>
            <div className="font-semibold text-gray-900">{params.value}</div>
            <div className="text-xs text-gray-500">
              <div className="flex items-center gap-1">
                <User className="w-3 h-3" />
                {params.row.Nom_premiere_personne_responsable}
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      field: 'accord_Convention',
      headerName: 'Convention',
      flex: 1,
      minWidth: 120,
      renderCell: (params) => {
        const status = getConventionStatus(params.value);
        const Icon = status.icon;
        return (
          <div className={`flex items-center gap-2 px-3 py-1 rounded-full ${status.color}`}>
            <Icon className="w-3 h-3" />
            <span className="text-xs font-medium">{status.label}</span>
          </div>
        );
      },
    },
    {
      field: 'contact',
      headerName: 'Contact',
      flex: 1,
      minWidth: 180,
      renderCell: (params) => (
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-sm">
            <Mail className="w-3 h-3 text-gray-400" />
            <span className="text-gray-700 truncate">{params.row.email || 'Non renseigné'}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Phone className="w-3 h-3 text-gray-400" />
            <span className="text-gray-700">{params.row.tel || 'Non renseigné'}</span>
          </div>
        </div>
      ),
    },
    {
      field: 'fonction',
      headerName: 'Fonction',
      flex: 1,
      minWidth: 120,
      renderCell: (params) => (
        <div className="text-gray-700">
          {params.value || 'Non spécifié'}
        </div>
      ),
    },
    {
      field: 'actions',
      headerName: 'Actions',
      flex: 1,
      minWidth: 220,
      sortable: false,
      filterable: false,
      renderCell: (params) => (
        <div className="flex gap-2">
          <button
            onClick={() => onSelectCompany(params.row)}
            className="px-4 py-2 text-sm font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors flex items-center gap-2"
            title="Voir les détails"
          >
            <Eye className="w-4 h-4" />
            Détails
          </button>
          <button
            onClick={() => onCreateOffer(params.row)}
            className="px-4 py-2 text-sm font-medium text-green-700 bg-green-50 hover:bg-green-100 rounded-lg transition-colors flex items-center gap-2"
            title="Créer une offre"
          >
            <Plus className="w-4 h-4" />
            Offre
          </button>
          <button
            onClick={() => handleDelete(params.row.id!)}
            disabled={deleteLoading === params.row.id}
            className="px-3 py-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            title="Supprimer l'entreprise"
          >
            {deleteLoading === params.row.id ? (
              <div className="w-4 h-4 border-2 border-red-600 border-t-transparent rounded-full animate-spin" />
            ) : (
              <Trash2 className="w-4 h-4" />
            )}
          </button>
        </div>
      ),
    },
  ], [onSelectCompany, onCreateOffer, deleteLoading]);

  const [file, setFile] = useState<File | null>(null);
 const handleImport = async () => {
    if (!file) {
      alert("Veuillez sélectionner un fichier !");
      return;
    }
    try {
      const resp = await apiService.importEntreprises(file);
      console.log("Import réussi :", resp);
    } catch (error) {
      console.error("Erreur lors de l'import :", error);
    }
  };

  return (
    <div className="w-100">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
            <Building2 className="w-7 h-7 text-blue-600" />
            Gestion des entreprises partenaires
          </h2>
          <p className="text-gray-600 mt-1">
            Consultez et gérez les entreprises partenaires de stage
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          {/* Search Bar */}
         
          
          {/* <Button
            className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800"
            onClick={() => {
              hadnelimport()
            }}
          >
            <Plus className="w-4 h-4" />
             entreprise
          </Button> */}
        </div>
      </div>

      

      {/* Table */}
      <Paper elevation={1} className="rounded-xl overflow-hidden">
        <Box sx={{ width: '100%' }}>
          <DataGrid
            rows={companies.map(company => ({
              ...company,
              id: company.id || `temp-${Math.random()}`
            }))}
            columns={columns}
            loading={loading}
            pageSizeOptions={[10, 20, 50]}
            paginationModel={{
              page: currentPage,
              pageSize: pageSize,
            }}
            onPaginationModelChange={(model) => {
              setCurrentPage(model.page);
              setPageSize(model.pageSize);
              showInfoToast(`Page ${model.page + 1} sur ${Math.ceil(totalItems / model.pageSize)}`);
            }}
            filterMode="client"
            filterModel={filters.filterModel}
            onFilterModelChange={(model) => {
              setFilters((p) => ({
                ...p,
                filterModel: model,
                page: 0,
              }));
              if (model.items.length > 0) {
                showInfoToast('Filtres appliqués');
              }
            }}
            slots={{ toolbar: GridToolbar }}
            disableRowSelectionOnClick
            rowCount={totalItems}
            paginationMode="server"
            sx={{
              '& .MuiDataGrid-columnHeaders': {
                backgroundColor: '#f9fafb',
                fontWeight: 'bold',
              },
              '& .MuiDataGrid-row:hover': {
                backgroundColor: '#f3f4f6',
              },
              '& .MuiDataGrid-cell': {
                padding: '0 16px',
              },
              '& .MuiDataGrid-virtualScroller': {
                minHeight: '200px',
              },
            }}
          />
        </Box>
      </Paper>
    </div>
  );
};

// ---------------- Company Details ----------------
const CompanyDetails: React.FC<{ 
  company: Company;
  onBack: () => void;
  onCreateOffer: (company: Company) => void;
}> = ({ company, onBack, onCreateOffer }) => {
  const [details, setDetails] = useState<CompanyDetailsType | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'info' | 'offers'>('info');

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        setLoading(true);
        
        const data = await apiService.getCompanyDetails(company.id!);
        setDetails(data);
        
      } catch (err) {
        console.error(err);
        showErrorToast('Erreur lors du chargement des détails');
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
  }, [company]);

  const getConventionStatus = (accord: string) => {
    switch (accord) {
      case 'oui':
        return { label: 'Convention signée', color: 'bg-green-100 text-green-800', icon: CheckCircle };
      case 'non':
        return { label: 'À signer', color: 'bg-amber-100 text-amber-800', icon: AlertCircle };
      case 'en_cours':
        return { label: 'En cours', color: 'bg-blue-100 text-blue-800', icon: FileCheck };
      default:
        return { label: 'Inconnu', color: 'bg-gray-100 text-gray-800', icon: AlertCircle };
    }
  };

  // Fonction pour afficher le type de rémunération
  const getRemunerationLabel = (type: RemunerationType) => {
    switch(type) {
      case RemunerationType.REMUNERE:
        return { 
          label: 'Rémunéré', 
          color: 'text-green-700', 
          bgColor: 'bg-green-100',
          icon: CheckCircle 
        };
      case RemunerationType.NON_REMUNERE:
        return { 
          label: 'Non rémunéré', 
          color: 'text-red-700', 
          bgColor: 'bg-red-100',
          icon: XCircle 
        };
      case RemunerationType.A_NEGOCIER:
        return { 
          label: 'À négocier', 
          color: 'text-amber-700', 
          bgColor: 'bg-amber-100',
          icon: AlertCircle 
        };
      default:
        return { 
          label: 'Non spécifié', 
          color: 'text-gray-700', 
          bgColor: 'bg-gray-100',
          icon: AlertCircle 
        };
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!details) {
    return (
      <div className="text-center py-12">
        <AlertCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-gray-500 mb-2">Aucun détail disponible</h3>
        <p className="text-gray-400">Impossible de charger les informations de l'entreprise</p>
      </div>
    );
  }

  const conventionStatus = getConventionStatus(details.accord_Convention);
  const Icon = conventionStatus.icon;

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
      {/* Header with back button */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => {
            onBack();
          }}
          className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
          Retour à la liste
        </button>
        <div className="flex items-center gap-3">
          <div className={`flex items-center gap-2 px-4 py-2 ${conventionStatus.color} rounded-lg`}>
            <Icon className="w-4 h-4" />
            <span className="font-medium">{conventionStatus.label}</span>
          </div>
          <Button
            onClick={() => onCreateOffer(company)}
            className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
          >
            <Plus className="w-4 h-4" />
            Nouvelle offre
          </Button>
        </div>
      </div>

      {/* Company Header */}
      <div className="flex items-start gap-6 mb-8 p-4 bg-gradient-to-r from-blue-50 to-gray-50 rounded-xl border">
        <div className="flex-shrink-0 w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
          <Building2 className="w-10 h-10 text-white" />
        </div>
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{details.Entreprise_d_accueil}</h1>
          <div className="flex flex-wrap gap-4 text-gray-600">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4" />
              <span className="font-medium">{details.Nom_premiere_personne_responsable}</span>
            </div>
            {details.fonction && (
              <div className="flex items-center gap-2">
                <Briefcase className="w-4 h-4" />
                <span>{details.fonction}</span>
              </div>
            )}
          </div>
        </div>
        <div className="flex flex-col items-end">
          <div className="text-center mb-2">
            <div className="text-2xl font-bold text-blue-700">{details.nombre_offres || 0}</div>
            <div className="text-sm text-gray-500">offres publiées</div>
          </div>
          <Button
            onClick={() => {
              setActiveTab('offers');
              showInfoToast('Affichage des offres');
            }}
            className="bg-blue-600 hover:bg-blue-700"
          >
            <ExternalLink className="w-4 h-4" />
            Voir les offres
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 mb-6">
        <div className="flex gap-6">
          <button
            onClick={() => {
              setActiveTab('info');
            }}
            className={`pb-3 px-1 font-medium transition-colors ${
              activeTab === 'info'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <span className="flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Informations générales
            </span>
          </button>
          <button
            onClick={() => {
              setActiveTab('offers');
            }}
            className={`pb-3 px-1 font-medium transition-colors ${
              activeTab === 'offers'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <span className="flex items-center gap-2">
              <Briefcase className="w-4 h-4" />
              Offres de stage ({details.offres_details?.length || 0})
            </span>
          </button>
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === 'info' ? (
        <div className="space-y-8">
          {/* Contact Information */}
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Contact & Convention</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="border border-green-200 rounded-xl p-4">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <Mail className="w-5 h-5 text-green-600" />
                  </div>
                  <span className="text-sm font-medium text-green-700">Email professionnel</span>
                </div>
                <p className={`text-lg font-semibold text-green-900 ${!details.email ? 'italic text-gray-500' : ''}`}>
                  {details.email || 'Non renseigné'}
                </p>
              </div>
              
              <div className="border border-purple-200 rounded-xl p-4">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-purple-100 rounded-lg">
                    <Phone className="w-5 h-5 text-purple-600" />
                  </div>
                  <span className="text-sm font-medium text-purple-700">Téléphone</span>
                </div>
                <p className={`text-lg font-semibold text-purple-900 ${!details.tel ? 'italic text-gray-500' : ''}`}>
                  {details.tel || 'Non renseigné'}
                </p>
              </div>
            </div>
          </div>

          {/* Additional Information */}
          {details.commentaire && (
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-6">Commentaires & Notes</h3>
              <div className="border border-amber-200 rounded-xl p-6">
                <p className="text-gray-700 whitespace-pre-line">{details.commentaire}</p>
              </div>
            </div>
          )}

          {/* Offers Summary */}
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Synthèse des offres</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="border border-green-200 rounded-xl p-6">
                <div className="text-center">
                  <div className="text-4xl font-bold text-green-800 mb-2">
                    {details.nombre_offres || 0}
                  </div>
                  <div className="text-green-700 font-medium">Total offres</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          {details.offres_details && details.offres_details.length > 0 ? (
            <div className="border border-gray-200 rounded-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="min-w-full">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="px-3 py-2 text-left text-xs font-medium text-gray-500">Sujet</th>
                      <th className="px-3 py-2 text-left text-xs font-medium text-gray-500">Rémunération</th>
                      <th className="px-3 py-2 text-left text-xs font-medium text-gray-500">Durée</th>
                    </tr>
                  </thead>
                  <tbody>
                    {details.offres_details.map((offer: OfferDetails & { remunerer?: RemunerationType }, index) => {
                      const remunerationInfo = getRemunerationLabel(offer.remunerer || RemunerationType.NON_REMUNERE);
                      const RemunerationIcon = remunerationInfo.icon;
                      
                      return (
                        <tr 
                          key={offer.id} 
                          className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}
                        >
                          <td className="px-3 py-2">
                            <div className="text-sm font-medium text-gray-900">{offer.sujet_Stage}</div>
                          </td>
                          <td className="px-3 py-2">
                            <div className={`px-2 py-1 rounded-full text-xs font-medium ${remunerationInfo.bgColor} ${remunerationInfo.color} flex items-center gap-1`}>
                              <RemunerationIcon className="w-3 h-3" />
                              {remunerationInfo.label}
                            </div>
                          </td>
                        
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              <div className="px-3 py-2 bg-gray-50 border-t border-gray-200 text-xs text-gray-500">
                {details.offres_details.length} offre(s)
              </div>
            </div>
          ) : (
            <div className="text-center py-4 border border-dashed border-gray-300 rounded-lg">
              <Briefcase className="w-8 h-8 text-gray-300 mx-auto mb-1" />
              <p className="text-sm text-gray-500">Aucune offre de stage</p>
              <Button
                onClick={() => onCreateOffer(company)}
                className="mt-2 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
              >
                <Plus className="w-4 h-4" />
                Créer une première offre
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

// ---------------- Page principale ----------------
export default function AdminDetailsOffreEntreprise() {
  const [viewMode, setViewMode] = useState<'list' | 'details' | 'createOffer'>('list');
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);

  const handleSelectCompany = (company: Company) => {
    setSelectedCompany(company);
    setViewMode('details');
  };

  const handleCreateOffer = (company: Company) => {
    setSelectedCompany(company);
    setViewMode('createOffer');
  };

  const handleBackToList = () => {
    setViewMode('list');
    setSelectedCompany(null);
  };

  const handleOfferCreated = () => {
    showSuccessToast('Offre créée avec succès !');
    // Rafraîchir les données si nécessaire
    if (selectedCompany) {
      setViewMode('details');
    } else {
      setViewMode('list');
    }
  };

  return (
    <>
      {/* Toast Container */}
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />

      <div className="min-h-screen p-6 bg-gradient-to-b from-gray-50 to-gray-100">
        <div className="max-w-7xl mx-auto">
          {/* Affichage conditionnel selon le mode */}
          {viewMode === 'list' && (
            <CompanyList 
              onSelectCompany={handleSelectCompany}
              onCreateOffer={handleCreateOffer}
            />
          )}

          {viewMode === 'details' && selectedCompany && (
            <CompanyDetails 
              company={selectedCompany}
              onBack={handleBackToList}
              onCreateOffer={handleCreateOffer}
            />
          )}

          {viewMode === 'createOffer' && selectedCompany && (
            <CreateOffreForm
              companyId={selectedCompany.id!}
              companyName={selectedCompany.Entreprise_d_accueil}
              onCancel={() => setViewMode(selectedCompany ? 'details' : 'list')}
              onSuccess={handleOfferCreated}
            />
          )}
        </div>
      </div>
    </>
  );
}