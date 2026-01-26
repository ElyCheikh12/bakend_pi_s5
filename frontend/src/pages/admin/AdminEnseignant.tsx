// import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
// import { toast, ToastContainer } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';
// import apiService from './apiserver';
// import type { Teacher, TeacherDetails } from './types';
// import { Users, Upload, UserPlus, AlertCircle, Eye, Calendar, UserCheck } from 'lucide-react';

// import Box from '@mui/material/Box';
// import { DataGrid, GridColDef, GridFilterModel, GridToolbar } from '@mui/x-data-grid';
// import { Button } from '../Etudiant/SharedUI';
// import { 
//   Paper, 
//   TextField, 
//   Dialog, 
//   DialogTitle, 
//   DialogContent, 
//   DialogActions,
//   Chip,
//   Stack,
//   Typography
// } from '@mui/material';

// interface FilterOptions {
//   page: number;
//   pageSize: number;
//   filterModel: GridFilterModel;
// }



// export default function AdminEnseignant() {
//   // ---------------- STATES ----------------
//   const [teachers, setTeachers] = useState<Teacher[]>([]);
//   const [loading, setLoading] = useState(false);
//   const [uploading, setUploading] = useState(false);
//   const [openAddModal, setOpenAddModal] = useState(false);
//   const [openDetailsModal, setOpenDetailsModal] = useState(false);
//   const [selectedTeacher, setSelectedTeacher] = useState<Teacher | null>(null);
//   const [teacherDetails, setTeacherDetails] = useState<TeacherDetails | null>(null);
//   const [loadingDetails, setLoadingDetails] = useState(false);
//   const [newTeacher, setNewTeacher] = useState({
//     nom: '',
//     prenom: '',
//   });

//   const [filters, setFilters] = useState<FilterOptions>({
//     page: 0,
//     pageSize: 10,
//     filterModel: { items: [] },
//   });

//   const fileInputRef = useRef<HTMLInputElement>(null);

//   // ---------------- FETCH ----------------
//   const fetchEnseignants = useCallback(async () => {
//     try {
//       setLoading(true);
//       const data = await apiService.getEnseignants();
//       console.log('Données enseignants:', data);
//       setTeachers(data);
//     } catch (err) {
//       console.error('Erreur chargement enseignants', err);
//       toast.error('Erreur lors du chargement des enseignants', {
//         position: "top-right",
//         autoClose: 5000,
//       });
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchEnseignants();
//   }, [fetchEnseignants]);

//   // ---------------- FETCH TEACHER DETAILS ----------------
//   const fetchTeacherDetails = useCallback(async (teacherId: number) => {
//     try {
//       setLoadingDetails(true);
//       const data = await apiService.getEnseignant(teacherId);
//       setTeacherDetails(data);
//     } catch (err) {
//       console.error('Erreur chargement détails enseignant:', err);
//       toast.error('Erreur lors du chargement des détails', {
//         position: "top-right",
//         autoClose: 3000,
//       });
//       setTeacherDetails(null);
//     } finally {
//       setLoadingDetails(false);
//     }
//   }, []);

//   const handleViewDetails = async (teacher: Teacher) => {
//     setSelectedTeacher(teacher);
//     setOpenDetailsModal(true);
//     await fetchTeacherDetails(teacher.id);
//   };

//   const handleCloseDetailsModal = () => {
//     setOpenDetailsModal(false);
//     setSelectedTeacher(null);
//     setTeacherDetails(null);
//   };

//   // ---------------- IMPORT EXCEL ----------------
//   const handleFileClick = () => fileInputRef.current?.click();

//   const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
//     const file = e.target.files?.[0];
//     if (!file) return;

//     const validExtensions = ['.xls', '.xlsx'];
//     const fileExtension = file.name.toLowerCase().slice(file.name.lastIndexOf('.'));
    
//     if (!validExtensions.includes(fileExtension)) {
//       toast.error('Veuillez sélectionner un fichier Excel (.xls ou .xlsx)', {
//         position: "top-right",
//         autoClose: 5000,
//       });
//       return;
//     }

//     try {
//       setUploading(true);
//       toast.info('Importation en cours...', {
//         position: "top-right",
//         autoClose: false,
//         toastId: 'upload-toast',
//       });
      
//       await apiService.uploadFileXlTeacher(file);
      
//       toast.dismiss('upload-toast');
      
//       toast.success('Importation réussie !', {
//         position: "top-right",
//         autoClose: 3000,
//       });
      
//       await fetchEnseignants();
//     } catch (err: any) {
//       console.error('Erreur importation:', err);
      
//       toast.dismiss('upload-toast');
      
//       let errorMessage = 'Erreur lors de l\'importation';
      
//       if (err.response?.data) {
//         if (typeof err.response.data === 'object') {
//           const errors = Object.entries(err.response.data)
//             .map(([field, messages]) => `${field}: ${Array.isArray(messages) ? messages.join(', ') : messages}`)
//             .join('; ');
//           errorMessage = `Erreurs de validation: ${errors}`;
//         } else if (typeof err.response.data === 'string') {
//           errorMessage = err.response.data;
//         }
//       } else if (err.message?.includes('Network Error')) {
//         errorMessage = 'Erreur de connexion au serveur';
//       }
      
//       toast.error(errorMessage, {
//         position: "top-right",
//         autoClose: 5000,
//       });
//     } finally {
//       setUploading(false);
//       if (fileInputRef.current) {
//         fileInputRef.current.value = '';
//       }
//     }
//   };

//   // ---------------- AJOUT MANUEL ----------------
//   const handleOpenAddModal = () => {
//     setNewTeacher({ nom: '', prenom: '' });
//     setOpenAddModal(true);
//   };

//   const handleCloseAddModal = () => {
//     setOpenAddModal(false);
//   };

//   const handleAddTeacher = async () => {
//     if (!newTeacher.nom.trim() || !newTeacher.prenom.trim()) {
//       toast.error('Veuillez remplir tous les champs', {
//         position: "top-right",
//         autoClose: 3000,
//       });
//       return;
//     }

//     try {
//       setLoading(true);
//       toast.info('Ajout en cours...', {
//         position: "top-right",
//         autoClose: false,
//         toastId: 'add-toast',
//       });
      
//       await apiService.createTeacher(newTeacher);
      
//       toast.dismiss('add-toast');
      
//       toast.success('Enseignant ajouté avec succès', {
//         position: "top-right",
//         autoClose: 3000,
//       });
      
//       handleCloseAddModal();
//       await fetchEnseignants();
//     } catch (err: any) {
//       console.error('Erreur création enseignant:', err);
      
//       toast.dismiss('add-toast');
      
//       let errorMessage = 'Erreur lors de l\'ajout de l\'enseignant';
      
//       if (err.response?.data) {
//         if (typeof err.response.data === 'object') {
//           const errors = Object.entries(err.response.data)
//             .map(([field, messages]) => {
//               const fieldName = field === 'nom' ? 'Nom' : field === 'prenom' ? 'Prénom' : field;
//               return `${fieldName}: ${Array.isArray(messages) ? messages.join(', ') : messages}`;
//             })
//             .join('; ');
//           errorMessage = `Erreurs de validation: ${errors}`;
//         } else if (typeof err.response.data === 'string') {
//           errorMessage = err.response.data;
//         }
//       } else if (err.message?.includes('Network Error')) {
//         errorMessage = 'Erreur de connexion au serveur';
//       }
      
//       toast.error(errorMessage, {
//         position: "top-right",
//         autoClose: 5000,
//       });
//     } finally {
//       setLoading(false);
//     }
//   };

//   // ---------------- GRID ----------------
//   const columns: GridColDef<Teacher>[] = useMemo(
//     () => [
//       {
//         field: 'nom',
//         headerName: 'Nom',
//         flex: 1,
//         minWidth: 150,
//         filterable: true,
//         renderCell: (params) => (
//           <div className="font-medium text-gray-900">
//             {params.value}
//           </div>
//         ),
//       },
//       {
//         field: 'prenom',
//         headerName: 'Prénom',
//         flex: 1,
//         minWidth: 150,
//         filterable: true,
//         renderCell: (params) => (
//           <div className="text-gray-700">
//             {params.value}
//           </div>
//         ),
//       },
     
//       {
//         field: 'actions',
//         headerName: 'Actions',
//         flex: 1,
//         minWidth: 150,
//         sortable: false,
//         filterable: false,
//         renderCell: (params) => (
//           <div className="flex gap-2">
//             <button
//               onClick={() => handleViewDetails(params.row)}
//               className="px-4 py-2 text-sm font-medium text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors flex items-center gap-2"
//               title="Voir les détails"
//             >
//               <Eye className="w-4 h-4" />
//               View
//             </button>
//           </div>
//         ),
//       },
//     ],
//     []
//   );

//   // ---------------- RENDER ----------------
//   return (
//     <div className="p-6 space-y-6">
//       {/* TOAST CONTAINER */}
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

//       {/* HEADER */}
//       <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
//         <div>
//           {/* INFORMATION BANNER */}
//           <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
//             <div className="flex items-start gap-3">
//               <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
//               <div>
//                 <h3 className="font-semibold text-blue-800 mb-1">
//                   Page de gestion des enseignants
//                 </h3>
//                 <p className="text-blue-700 text-sm">
//                   Cette page affiche la liste complète des enseignants enregistrés dans le système. 
//                   Vous pouvez : ajouter manuellement un enseignant, importer une liste via Excel, 
//                   ou consulter les détails d'un enseignant spécifique incluant son historique d'encadrement.
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="flex flex-wrap gap-3">
//           <button
//             onClick={handleOpenAddModal}
//             disabled={loading}
//             className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 border border-blue-200 rounded-lg hover:bg-blue-100 text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"

//           >
//             <UserPlus size={18} />
//             Ajouter un enseignant
//           </button>

//           <button
//             onClick={handleFileClick}
//             disabled={uploading || loading}
//             className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 border border-blue-200 rounded-lg hover:bg-blue-100 text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"

//           >
//             {uploading ? (
//               <>
//                 <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
//                 Importation...
//               </>
//             ) : (
//               <>
//                 <Upload size={18} />
//                 Importer Excel
//               </>
//             )}
//           </button>

//           <input
//             type="file"
//             ref={fileInputRef}
//             className="hidden"
//             accept=".xls,.xlsx"
//             onChange={handleFileChange}
//           />
//         </div>
//       </div>

//       {/* MODAL AJOUT ENSEIGNANT */}
//       <Dialog 
//         open={openAddModal} 
//         onClose={handleCloseAddModal}
//         maxWidth="sm"
//         fullWidth
//       >
//         <DialogTitle className="bg-gray-50 border-b">
//           <div className="flex items-center gap-2">
//             <UserPlus className="w-5 h-5 text-primary-600" />
//             Ajouter un nouvel enseignant
//           </div>
//         </DialogTitle>
        
//         <DialogContent className="pt-6">
//           <div className="space-y-4">
//             <TextField
//               fullWidth
//               label="Nom"
//               value={newTeacher.nom}
//               onChange={(e) => setNewTeacher({...newTeacher, nom: e.target.value})}
//               required
//               variant="outlined"
//               placeholder="Ex: DUPONT"
//               disabled={loading}
//             />
            
//             <TextField
//               fullWidth
//               label="Prénom"
//               value={newTeacher.prenom}
//               onChange={(e) => setNewTeacher({...newTeacher, prenom: e.target.value})}
//               required
//               variant="outlined"
//               placeholder="Ex: Jean"
//               disabled={loading}
//             />
//           </div>
//         </DialogContent>
        
//         <DialogActions className="border-t p-4">
//           <Button
//             variant="outline"
//             onClick={handleCloseAddModal}
//             disabled={loading}
//           >
//             Annuler
//           </Button>
          
//           <Button
//             variant="primary"
//             onClick={handleAddTeacher}
//             disabled={loading || !newTeacher.nom.trim() || !newTeacher.prenom.trim()}
//             className="flex items-center gap-2"
//           >
//             {loading ? 'Ajout en cours...' : 'Ajouter'}
//           </Button>
//         </DialogActions>
//       </Dialog>

//       {/* MODAL DÉTAILS ENSEIGNANT */}
//       <Dialog 
//         open={openDetailsModal} 
//         onClose={handleCloseDetailsModal}
//         maxWidth="md"
//         fullWidth
//       >
//         <DialogTitle className="bg-gray-50 border-b">
//           <div className="flex items-center gap-3">
//             <UserCheck className="w-6 h-6 text-primary-600" />
//             <div>
//               <h3 className="text-lg font-bold text-gray-900">
//                 Détails de l'enseignant
//               </h3>
//               {selectedTeacher && (
//                 <p className="text-gray-600 text-sm">
//                   {selectedTeacher.prenom} {selectedTeacher.nom}
//                 </p>
//               )}
//             </div>
//           </div>
//         </DialogTitle>
        
//         <DialogContent className="pt-6">
//           {loadingDetails ? (
//             <div className="flex justify-center py-8">
//               <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
//             </div>
//           ) : teacherDetails ? (
//             <div className="space-y-6">
//               {/* Statistiques principales */}
              
               

//               {/* Détails par année */}
//               <div>
//                 <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
//                   <Calendar className="w-5 h-5 text-gray-500" />
//                   Répartition par année académique
//                 </h4>
                
//                 {teacherDetails.details_par_annee.length > 0 ? (
//                   <div className="space-y-3">
//                     {teacherDetails.details_par_annee.map((item, index) => (
//                       <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
//                         <div className="flex items-center gap-3">
//                           <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
//                             <span className="text-blue-700 font-bold">{item.nombre_stages}</span>
//                           </div>
//                           <div>
//                             <span className="font-medium text-gray-900">Année {item.annee}</span>
//                             <div className="text-sm text-gray-500">
//                               {item.nombre_stages} stage(s) encadré(s)
//                             </div>
//                           </div>
//                         </div>
                        
//                       </div>
//                     ))}
//                   </div>
//                 ) : (
//                   <div className="text-center py-6 border border-dashed border-gray-300 rounded-lg">
//                     <AlertCircle className="w-8 h-8 text-gray-300 mx-auto mb-2" />
//                     <p className="text-gray-500">Aucun stage encadré pour le moment</p>
//                   </div>
//                 )}
//               </div>

             
//             </div>
//           ) : (
//             <div className="text-center py-8">
//               <AlertCircle className="w-12 h-12 text-gray-300 mx-auto mb-3" />
//               <p className="text-gray-500">Impossible de charger les détails de l'enseignant</p>
//             </div>
//           )}
//         </DialogContent>
        
//         <DialogActions className="border-t p-4">
//           <Button
//             variant="outline"
//             onClick={handleCloseDetailsModal}
//           >
//             Fermer
//           </Button>
//         </DialogActions>
//       </Dialog>

//       {/* TABLE */}
//       <Paper elevation={1} className="rounded-xl overflow-hidden">
//         <Box sx={{ width: '100%' }}>
//           <DataGrid
//             rows={teachers}
//             columns={columns}
//             loading={loading}
//             pageSizeOptions={[10, 20, 50]}
//             paginationModel={{
//               page: filters.page,
//               pageSize: filters.pageSize,
//             }}
//             onPaginationModelChange={(model) =>
//               setFilters((p) => ({
//                 ...p,
//                 page: model.page,
//                 pageSize: model.pageSize,
//               }))
//             }
//             filterMode="client"
//             filterModel={filters.filterModel}
//             onFilterModelChange={(model) =>
//               setFilters((p) => ({
//                 ...p,
//                 filterModel: model,
//                 page: 0,
//               }))
//             }
//             slots={{ toolbar: GridToolbar }}
//             disableRowSelectionOnClick
//             getRowId={(row) => row.id}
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
//             }}
//           />
//         </Box>
//       </Paper>

    
//     </div>
//   );
// }

import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import apiService from './apiserver';
import type { Teacher, TeacherDetails } from './types';
import { 
  Users, 
  Upload, 
  UserPlus, 
  AlertCircle, 
  Eye, 
  Calendar, 
  UserCheck,
  FileSpreadsheet,
  Search,
  Filter,
  Download,
  MoreVertical,
  BarChart3,
  BookOpen,
  GraduationCap
} from 'lucide-react';

import Box from '@mui/material/Box';
import { DataGrid, GridColDef, GridFilterModel, GridToolbar } from '@mui/x-data-grid';
import { Button } from '../Etudiant/SharedUI';
import { 
  Paper, 
  TextField, 
  Dialog, 
  DialogTitle, 
  DialogContent, 
  DialogActions,
  Chip,
  Stack,
  Typography,
  Avatar,
  Card,
  CardContent,
  IconButton,
  Tooltip,
  Badge,
  InputAdornment,
  Menu,
  MenuItem,
  Divider,
  LinearProgress
} from '@mui/material';
import { alpha } from '@mui/material/styles';

interface FilterOptions {
  page: number;
  pageSize: number;
  filterModel: GridFilterModel;
}

export default function AdminEnseignant() {
  // ---------------- STATES ----------------
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [openAddModal, setOpenAddModal] = useState(false);
  const [openDetailsModal, setOpenDetailsModal] = useState(false);
  const [selectedTeacher, setSelectedTeacher] = useState<Teacher | null>(null);
  const [teacherDetails, setTeacherDetails] = useState<TeacherDetails | null>(null);
  const [loadingDetails, setLoadingDetails] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [newTeacher, setNewTeacher] = useState({
    nom: '',
    prenom: '',
    email: '',
    telephone: ''
  });

  const [filters, setFilters] = useState<FilterOptions>({
    page: 0,
    pageSize: 10,
    filterModel: { items: [] },
  });

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const openMenu = Boolean(anchorEl);

  // ---------------- FILTERED TEACHERS ----------------
  const filteredTeachers = useMemo(() => {
    if (!searchQuery) return teachers;
    
    const query = searchQuery.toLowerCase();
    return teachers.filter(teacher =>
      teacher.nom.toLowerCase().includes(query) ||
      teacher.prenom.toLowerCase().includes(query) 
    );
  }, [teachers, searchQuery]);

  // ---------------- STATISTICS ----------------
  const stats = useMemo(() => {
    const totalTeachers = teachers.length;
    const activeTeachers = teachers.length; // Vous pouvez ajouter un champ "actif" plus tard
    
    return {
      total: totalTeachers,
      active: activeTeachers,
      // Calculer le nombre moyen de stages par enseignant
      avgStages: teacherDetails?.details_par_annee?.length || 0
    };
  }, [teachers, teacherDetails]);

  // ---------------- FETCH ----------------
  const fetchEnseignants = useCallback(async () => {
    try {
      setLoading(true);
      const data = await apiService.getEnseignants();
      console.log('Données enseignants:', data);
      setTeachers(data);
    } catch (err) {
      console.error('Erreur chargement enseignants', err);
      toast.error('Erreur lors du chargement des enseignants', {
        position: "top-right",
        autoClose: 5000,
      });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchEnseignants();
  }, [fetchEnseignants]);

  // ---------------- FETCH TEACHER DETAILS ----------------
  const fetchTeacherDetails = useCallback(async (teacherId: number) => {
    try {
      setLoadingDetails(true);
      const data = await apiService.getEnseignant(teacherId);
      setTeacherDetails(data);
    } catch (err) {
      console.error('Erreur chargement détails enseignant:', err);
      toast.error('Erreur lors du chargement des détails', {
        position: "top-right",
        autoClose: 3000,
      });
      setTeacherDetails(null);
    } finally {
      setLoadingDetails(false);
    }
  }, []);

  const handleViewDetails = async (teacher: Teacher) => {
    setSelectedTeacher(teacher);
    setOpenDetailsModal(true);
    await fetchTeacherDetails(teacher.id);
  };

  const handleCloseDetailsModal = () => {
    setOpenDetailsModal(false);
    setSelectedTeacher(null);
    setTeacherDetails(null);
  };

  // ---------------- IMPORT EXCEL ----------------
  const handleFileClick = () => fileInputRef.current?.click();

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const validExtensions = ['.xls', '.xlsx'];
    const fileExtension = file.name.toLowerCase().slice(file.name.lastIndexOf('.'));
    
    if (!validExtensions.includes(fileExtension)) {
      toast.error('Veuillez sélectionner un fichier Excel (.xls ou .xlsx)', {
        position: "top-right",
        autoClose: 5000,
      });
      return;
    }

    try {
      setUploading(true);
      toast.info('Importation en cours...', {
        position: "top-right",
        autoClose: false,
        toastId: 'upload-toast',
      });
      
      await apiService.uploadFileXlTeacher(file);
      
      toast.dismiss('upload-toast');
      
      toast.success('Importation réussie !', {
        position: "top-right",
        autoClose: 3000,
      });
      
      await fetchEnseignants();
    } catch (err: any) {
      console.error('Erreur importation:', err);
      
      toast.dismiss('upload-toast');
      
      let errorMessage = 'Erreur lors de l\'importation';
      
      if (err.response?.data) {
        if (typeof err.response.data === 'object') {
          const errors = Object.entries(err.response.data)
            .map(([field, messages]) => `${field}: ${Array.isArray(messages) ? messages.join(', ') : messages}`)
            .join('; ');
          errorMessage = `Erreurs de validation: ${errors}`;
        } else if (typeof err.response.data === 'string') {
          errorMessage = err.response.data;
        }
      } else if (err.message?.includes('Network Error')) {
        errorMessage = 'Erreur de connexion au serveur';
      }
      
      toast.error(errorMessage, {
        position: "top-right",
        autoClose: 5000,
      });
    } finally {
      setUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  // ---------------- AJOUT MANUEL ----------------
  const handleOpenAddModal = () => {
    setNewTeacher({ nom: '', prenom: '', email: '', telephone: '' });
    setOpenAddModal(true);
  };

  const handleCloseAddModal = () => {
    setOpenAddModal(false);
  };

  const handleAddTeacher = async () => {
    if (!newTeacher.nom.trim() || !newTeacher.prenom.trim()) {
      toast.error('Veuillez remplir tous les champs obligatoires', {
        position: "top-right",
        autoClose: 3000,
      });
      return;
    }

    try {
      setLoading(true);
      toast.info('Ajout en cours...', {
        position: "top-right",
        autoClose: false,
        toastId: 'add-toast',
      });
      
      await apiService.createTeacher(newTeacher);
      
      toast.dismiss('add-toast');
      
      toast.success('Enseignant ajouté avec succès', {
        position: "top-right",
        autoClose: 3000,
      });
      
      handleCloseAddModal();
      await fetchEnseignants();
    } catch (err: any) {
      console.error('Erreur création enseignant:', err);
      
      toast.dismiss('add-toast');
      
      let errorMessage = 'Erreur lors de l\'ajout de l\'enseignant';
      
      if (err.response?.data) {
        if (typeof err.response.data === 'object') {
          const errors = Object.entries(err.response.data)
            .map(([field, messages]) => {
              const fieldName = field === 'nom' ? 'Nom' : field === 'prenom' ? 'Prénom' : field;
              return `${fieldName}: ${Array.isArray(messages) ? messages.join(', ') : messages}`;
            })
            .join('; ');
          errorMessage = `Erreurs de validation: ${errors}`;
        } else if (typeof err.response.data === 'string') {
          errorMessage = err.response.data;
        }
      } else if (err.message?.includes('Network Error')) {
        errorMessage = 'Erreur de connexion au serveur';
      }
      
      toast.error(errorMessage, {
        position: "top-right",
        autoClose: 5000,
      });
    } finally {
      setLoading(false);
    }
  };

  // ---------------- MENU HANDLERS ----------------
  const handleMenuClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleExportExcel = () => {
    toast.info('Export en cours de développement...', {
      position: "top-right",
      autoClose: 3000,
    });
    handleMenuClose();
  };

  // ---------------- GRID ----------------
  const columns: GridColDef<Teacher>[] = useMemo(
    () => [
      {
        field: 'nom',
        headerName: 'Nom',
        flex: 1,
        minWidth: 150,
        filterable: true,
        renderCell: (params) => (
          <div className="font-semibold text-gray-900">
            {params.value}
          </div>
        ),
      },
      {
        field: 'prenom',
        headerName: 'Prénom',
        flex: 1,
        minWidth: 150,
        filterable: true,
        renderCell: (params) => (
          <div className="text-gray-700">
            {params.value}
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
          <Tooltip title="Voir les détails">
            <IconButton
              onClick={() => handleViewDetails(params.row)}
              sx={{
                color: 'primary.main',
                '&:hover': {
                  bgcolor: alpha('#3b82f6', 0.1),
                }
              }}
            >
              <Eye size={20} />
            </IconButton>
          </Tooltip>
        ),
      },
    ],
    []
  );

  // ---------------- RENDER ----------------
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 md:p-6">
      {/* TOAST CONTAINER */}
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

      {/* MAIN CONTENT */}
      <div className="max-w-7xl mx-auto space-y-6">
        {/* HEADER */}
        <div className="bg-white rounded-2xl  p-6 border border-gray-200">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
                    Gestion des Enseignants
                  </h1>
                  <p className="text-gray-600 mt-1">
                    Gérez l'ensemble du personnel enseignant de l'établissement
                  </p>
                </div>
              </div>

            

    
            </div>

            <input
              type="file"
              ref={fileInputRef}
              className="hidden"
              accept=".xls,.xlsx"
              onChange={handleFileChange}
            />
          </div>
        </div>

        {/* MAIN TABLE CARD */}
        <Card 
          sx={{ 
            borderRadius: '16px',
            overflow: 'hidden',
            // boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
            border: '1px solid #e5e7eb'
          }}
        >
          <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-gray-50 to-white">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                  <GraduationCap className="w-5 h-5 text-blue-600" />
                  Liste des enseignants
                </h2>
                <p className="text-gray-600 text-sm mt-1">
                  {filteredTeachers.length} enseignant(s) trouvé(s)
                </p>
              </div>
              
              <div className="flex items-center gap-2">
                <Tooltip title="Filtres">
                  <IconButton
                    sx={{
                      border: '1px solid #d1d5db',
                      borderRadius: '10px',
                      '&:hover': {
                        backgroundColor: '#f3f4f6',
                      }
                    }}
                  >
                    <Filter size={20} />
                  </IconButton>
                </Tooltip>
                
                <Tooltip title="Plus d'options">
                  <IconButton
                    onClick={handleMenuClick}
                    sx={{
                      border: '1px solid #d1d5db',
                      borderRadius: '10px',
                      '&:hover': {
                        backgroundColor: '#f3f4f6',
                      }
                    }}
                  >
                    <MoreVertical size={20} />
                  </IconButton>
                </Tooltip>
                
                <Menu
                  anchorEl={anchorEl}
                  open={openMenu}
                  onClose={handleMenuClose}
                >
                 <MenuItem onClick={() => {
                      handleFileClick();
                      handleMenuClose();
                  }}>
                    <Download className="w-4 h-4 mr-2" />
                    Importer Enseignant
                  </MenuItem>
                  <Divider />
                  <MenuItem onClick={() => {
                      setOpenAddModal(true);
                      handleMenuClose();
                  }}>
                    <BarChart3 className="w-4 h-4 mr-2" />
                    Ajouter Enseignant 
                  </MenuItem>
                </Menu>
              </div>
            </div>
          </div>

          <Box sx={{ width: '100%', height: '100%' }}>
            <DataGrid
              rows={filteredTeachers}
              columns={columns}
              loading={loading}
              pageSizeOptions={[10, 25, 50]}
              paginationModel={{
                page: filters.page,
                pageSize: filters.pageSize,
              }}
              onPaginationModelChange={(model) =>
                setFilters((p) => ({
                  ...p,
                  page: model.page,
                  pageSize: model.pageSize,
                }))
              }
              filterMode="client"
              filterModel={filters.filterModel}
              onFilterModelChange={(model) =>
                setFilters((p) => ({
                  ...p,
                  filterModel: model,
                  page: 0,
                }))
              }
              slots={{ 
                toolbar: GridToolbar,
              }}
              disableRowSelectionOnClick
              getRowId={(row) => row.id}
              sx={{
                border: 'none',
                '& .MuiDataGrid-columnHeaders': {
                  backgroundColor: '#f8fafc',
                  borderBottom: '2px solid #e2e8f0',
                  fontWeight: '700',
                  fontSize: '0.875rem',
                  color: '#475569',
                },
                '& .MuiDataGrid-row:hover': {
                  backgroundColor: alpha('#3b82f6', 0.04),
                },
                '& .MuiDataGrid-cell': {
                  borderBottom: '1px solid #f1f5f9',
                  padding: '16px',
                },
                '& .MuiDataGrid-cell:focus': {
                  outline: 'none',
                },
                '& .MuiDataGrid-cell:focus-within': {
                  outline: 'none',
                },
                '& .MuiDataGrid-footerContainer': {
                  borderTop: '2px solid #e2e8f0',
                  backgroundColor: '#f8fafc',
                },
                '& .MuiDataGrid-toolbarContainer': {
                  padding: '16px',
                  backgroundColor: '#f8fafc',
                  borderBottom: '1px solid #e2e8f0',
                },
                '& .MuiDataGrid-virtualScroller': {
                  backgroundColor: 'white',
                },
              }}
            />
          </Box>
        </Card>

        {/* MODAL AJOUT ENSEIGNANT */}
        <Dialog 
          open={openAddModal} 
          onClose={handleCloseAddModal}
          maxWidth="sm"
          fullWidth
          PaperProps={{
            sx: {
              borderRadius: '16px',
              overflow: 'hidden',
            }
          }}
        >
          <DialogTitle 
            sx={{ 
              
            
              py: 3,
            }}
          >
            <div className="flex items-center gap-3">
              <div className="p-2 bg-white/20 rounded-lg">
                <UserPlus className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold">Ajouter un nouvel enseignant</h3>
                <p className="text-sm opacity-90">Renseignez les informations de l'enseignant</p>
              </div>
            </div>
          </DialogTitle>
          
          <DialogContent className="pt-6">
            <div className="space-y-4">
                <TextField
                  fullWidth
                  label="Nom *"
                  value={newTeacher.nom}
                  onChange={(e) => setNewTeacher({...newTeacher, nom: e.target.value})}
                  required
                  variant="outlined"
                  placeholder="Ex: DUPONT"
                  disabled={loading}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: '10px',
                    }
                  }}
                />
                
                <TextField
                  fullWidth
                  label="Prénom *"
                  value={newTeacher.prenom}
                  onChange={(e) => setNewTeacher({...newTeacher, prenom: e.target.value})}
                  required
                  variant="outlined"
                  placeholder="Ex: Jean"
                  disabled={loading}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: '10px',
                    }
                  }}
                />
             
              
              
              
  
            </div>
          </DialogContent>
          
          <DialogActions className="border-t p-6">
            <button
              onClick={handleCloseAddModal}
              disabled={loading}
              className="px-6 py-2.5 text-gray-700 bg-gray-100 hover:bg-gray-200 font-medium rounded-lg transition-colors disabled:opacity-50"
            >
              Annuler
            </button>
            
            <button
              onClick={handleAddTeacher}
              disabled={loading || !newTeacher.nom.trim() || !newTeacher.prenom.trim()}
              className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-medium rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all disabled:opacity-50 flex items-center gap-2"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                  Ajout en cours...
                </>
              ) : 'Ajouter l\'enseignant'}
            </button>
          </DialogActions>
        </Dialog>

        {/* MODAL DÉTAILS ENSEIGNANT */}
        <Dialog 
          open={openDetailsModal} 
          onClose={handleCloseDetailsModal}
          maxWidth="md"
          fullWidth
          PaperProps={{
            sx: {
              borderRadius: '16px',
              overflow: 'hidden',
              maxHeight: '90vh',
            }
          }}
        >
          <DialogTitle 
            sx={{ 
              background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
              color: 'white',
              py: 3,
            }}
          >
            <div className="flex items-center gap-4">
              <div className="p-2 bg-white/20 rounded-lg">
                <UserCheck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold">Détails de l'enseignant</h3>
                {selectedTeacher && (
                  <p className="text-sm opacity-90">
                    {selectedTeacher.prenom} {selectedTeacher.nom}
                  </p>
                )}
              </div>
            </div>
          </DialogTitle>
          
          <DialogContent className="pt-6">
            {loadingDetails ? (
              <div className="flex flex-col items-center justify-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent mb-4"></div>
                <p className="text-gray-600">Chargement des détails...</p>
              </div>
            ) : teacherDetails ? (
              <div className="space-y-6">
                {/* Header info */}
                <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-6 border border-purple-100">
                  <div className="flex items-center gap-4">
                    <Avatar 
                      sx={{ 
                        width: 80, 
                        height: 80,
                        bgcolor: alpha('#8b5cf6', 0.1),
                        color: '#8b5cf6',
                        fontSize: '1.75rem',
                        fontWeight: 'bold'
                      }}
                    >
                      {selectedTeacher?.prenom.charAt(0).toUpperCase()}
                    </Avatar>
                    <div>
                      <h4 className="text-xl font-bold text-gray-900">
                        {selectedTeacher?.prenom} {selectedTeacher?.nom}
                      </h4>
                      <div className="flex flex-wrap gap-3 mt-2">
                        <Chip 
                          label="Enseignant" 
                          sx={{ 
                            bgcolor: alpha('#3b82f6', 0.1),
                            color: '#1d4ed8',
                            fontWeight: 500
                          }} 
                        />
                        <Chip 
                          label={`${teacherDetails.details_par_annee.reduce((acc, curr) => acc + curr.nombre_stages, 0)} stages`} 
                          sx={{ 
                            bgcolor: alpha('#10b981', 0.1),
                            color: '#047857',
                            fontWeight: 500
                          }} 
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Statistiques */}
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-purple-600" />
                    Répartition par année académique
                  </h4>
                  
                  {teacherDetails.details_par_annee.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {teacherDetails.details_par_annee.map((item, index) => (
                        <Card 
                          key={index}
                          sx={{ 
                            borderRadius: '12px',
                            border: '1px solid #e5e7eb',
                            transition: 'all 0.2s',
                            '&:hover': {
                              transform: 'translateY(-2px)',
                              boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)',
                            }
                          }}
                        >
                          <CardContent className="p-4">
                            <div className="flex items-center justify-between">
                              <div>
                                <p className="text-sm font-medium text-gray-600">Année</p>
                                <p className="text-xl font-bold text-gray-900">{item.annee}</p>
                              </div>
                              <div className="relative">
                                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                                  <span className="text-white font-bold text-lg">{item.nombre_stages}</span>
                                </div>
                              </div>
                            </div>
                            <div className="mt-3">
                              <div className="flex items-center justify-between text-sm">
                                <span className="text-gray-600">Stages encadrés</span>
                                <span className="font-semibold text-blue-700">{item.nombre_stages}</span>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8 border-2 border-dashed border-gray-300 rounded-xl">
                      <BookOpen className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                      <p className="text-gray-500 font-medium">Aucun stage encadré pour le moment</p>
                      <p className="text-gray-400 text-sm mt-1">
                        Cet enseignant n'a pas encore encadré de stages
                      </p>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="text-center py-8">
                <AlertCircle className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500 font-medium">Impossible de charger les détails</p>
                <p className="text-gray-400 text-sm mt-1">
                  Veuillez réessayer ou contacter l'administrateur
                </p>
              </div>
            )}
          </DialogContent>
          
          <DialogActions className="border-t p-6">
            <button
              onClick={handleCloseDetailsModal}
              className="px-6 py-2.5 bg-gradient-to-r from-purple-600 to-purple-700 text-white font-medium rounded-lg hover:from-purple-700 hover:to-purple-800 transition-all"
            >
              Fermer
            </button>
          </DialogActions>
        </Dialog>
      </div>
    </div>
  );
}