// import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
// import { toast, ToastContainer } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';
// import apiService from './apiserver';
// import type { Teacher } from './types';
// import { Users, Upload, UserPlus, AlertCircle } from 'lucide-react';

// import Box from '@mui/material/Box';
// import { DataGrid, GridColDef, GridFilterModel, GridToolbar } from '@mui/x-data-grid';
// import { Button } from '../Etudiant/SharedUI';
// import { Paper, TextField, Dialog, DialogTitle, DialogContent, DialogActions } from '@mui/material';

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

//   // ---------------- IMPORT EXCEL ----------------
//   const handleFileClick = () => fileInputRef.current?.click();

//   const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
//     const file = e.target.files?.[0];
//     if (!file) return;

//     // Vérification de l'extension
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
      
//       // Fermer le toast d'info
//       toast.dismiss('upload-toast');
      
//       toast.success('Importation réussie !', {
//         position: "top-right",
//         autoClose: 3000,
//       });
      
//       await fetchEnseignants();
//     } catch (err: any) {
//       console.error('Erreur importation:', err);
      
//       // Fermer le toast d'info s'il existe
//       toast.dismiss('upload-toast');
      
//       let errorMessage = 'Erreur lors de l\'importation';
      
//       if (err.response?.data) {
//         // Gérer les erreurs de validation du backend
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
//       // Réinitialiser l'input file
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
//     // Validation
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
      
//       // Appel à l'API pour créer un enseignant
//       await apiService.createTeacher(newTeacher);
      
//       // Fermer le toast d'info
//       toast.dismiss('add-toast');
      
//       toast.success('Enseignant ajouté avec succès', {
//         position: "top-right",
//         autoClose: 3000,
//       });
      
//       handleCloseAddModal();
//       await fetchEnseignants(); // Rafraîchir la liste
//     } catch (err: any) {
//       console.error('Erreur création enseignant:', err);
      
//       // Fermer le toast d'info
//       toast.dismiss('add-toast');
      
//       let errorMessage = 'Erreur lors de l\'ajout de l\'enseignant';
      
//       if (err.response?.data) {
//         // Gérer les erreurs de validation du backend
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
//       },
//       {
//         field: 'prenom',
//         headerName: 'Prénom',
//         flex: 1,
//         minWidth: 150,
//         filterable: true,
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
//           <h1 className="text-2xl font-bold flex items-center gap-2 text-gray-800">
//             <Users className="w-6 h-6 text-primary-600" />
//             Gestion des enseignants
//           </h1>
//           <p className="text-gray-600 mt-1">
//             {teachers.length} enseignant(s) enregistré(s)
//           </p>
//         </div>

//         <div className="flex flex-wrap gap-3">
//           <Button
//             variant="primary"
//             onClick={handleOpenAddModal}
//             disabled={loading}
//             className="flex items-center gap-2"
//           >
//             <UserPlus size={18} />
//             Ajouter un enseignant
//           </Button>

//           <Button
//             variant="primary"
//             onClick={handleFileClick}
//             disabled={uploading || loading}
//             className="flex items-center gap-2"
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
//           </Button>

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

//       {/* TABLE */}
//       <Paper elevation={1} className="rounded-xl overflow-hidden">
//         <Box sx={{  width: '100%' }}>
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

//       {/* INFORMATIONS */}
      
//     </div>
//   );
// }


import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import apiService from './apiserver';
import type { Teacher, TeacherDetails } from './types';
import { Users, Upload, UserPlus, AlertCircle, Eye, Calendar, UserCheck } from 'lucide-react';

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
  Typography
} from '@mui/material';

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
  const [newTeacher, setNewTeacher] = useState({
    nom: '',
    prenom: '',
  });

  const [filters, setFilters] = useState<FilterOptions>({
    page: 0,
    pageSize: 10,
    filterModel: { items: [] },
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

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
    setNewTeacher({ nom: '', prenom: '' });
    setOpenAddModal(true);
  };

  const handleCloseAddModal = () => {
    setOpenAddModal(false);
  };

  const handleAddTeacher = async () => {
    if (!newTeacher.nom.trim() || !newTeacher.prenom.trim()) {
      toast.error('Veuillez remplir tous les champs', {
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
          <div className="font-medium text-gray-900">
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
        flex: 1,
        minWidth: 150,
        sortable: false,
        filterable: false,
        renderCell: (params) => (
          <div className="flex gap-2">
            <button
              onClick={() => handleViewDetails(params.row)}
              className="px-4 py-2 text-sm font-medium text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors flex items-center gap-2"
              title="Voir les détails"
            >
              <Eye className="w-4 h-4" />
              View
            </button>
          </div>
        ),
      },
    ],
    []
  );

  // ---------------- RENDER ----------------
  return (
    <div className="p-6 space-y-6">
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

      {/* HEADER */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2 text-gray-800">
            <Users className="w-6 h-6 text-primary-600" />
            Gestion des enseignants
          </h1>
          <p className="text-gray-600 mt-1">
            {teachers.length} enseignant(s) enregistré(s)
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Button
            variant="primary"
            onClick={handleOpenAddModal}
            disabled={loading}
            className="flex items-center gap-2"
          >
            <UserPlus size={18} />
            Ajouter un enseignant
          </Button>

          <Button
            variant="primary"
            onClick={handleFileClick}
            disabled={uploading || loading}
            className="flex items-center gap-2"
          >
            {uploading ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                Importation...
              </>
            ) : (
              <>
                <Upload size={18} />
                Importer Excel
              </>
            )}
          </Button>

          <input
            type="file"
            ref={fileInputRef}
            className="hidden"
            accept=".xls,.xlsx"
            onChange={handleFileChange}
          />
        </div>
      </div>

      {/* MODAL AJOUT ENSEIGNANT */}
      <Dialog 
        open={openAddModal} 
        onClose={handleCloseAddModal}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle className="bg-gray-50 border-b">
          <div className="flex items-center gap-2">
            <UserPlus className="w-5 h-5 text-primary-600" />
            Ajouter un nouvel enseignant
          </div>
        </DialogTitle>
        
        <DialogContent className="pt-6">
          <div className="space-y-4">
            <TextField
              fullWidth
              label="Nom"
              value={newTeacher.nom}
              onChange={(e) => setNewTeacher({...newTeacher, nom: e.target.value})}
              required
              variant="outlined"
              placeholder="Ex: DUPONT"
              disabled={loading}
            />
            
            <TextField
              fullWidth
              label="Prénom"
              value={newTeacher.prenom}
              onChange={(e) => setNewTeacher({...newTeacher, prenom: e.target.value})}
              required
              variant="outlined"
              placeholder="Ex: Jean"
              disabled={loading}
            />
          </div>
        </DialogContent>
        
        <DialogActions className="border-t p-4">
          <Button
            variant="outline"
            onClick={handleCloseAddModal}
            disabled={loading}
          >
            Annuler
          </Button>
          
          <Button
            variant="primary"
            onClick={handleAddTeacher}
            disabled={loading || !newTeacher.nom.trim() || !newTeacher.prenom.trim()}
            className="flex items-center gap-2"
          >
            {loading ? 'Ajout en cours...' : 'Ajouter'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* MODAL DÉTAILS ENSEIGNANT */}
      <Dialog 
        open={openDetailsModal} 
        onClose={handleCloseDetailsModal}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle className="bg-gray-50 border-b">
          <div className="flex items-center gap-3">
            <UserCheck className="w-6 h-6 text-primary-600" />
            <div>
              <h3 className="text-lg font-bold text-gray-900">
                Détails de l'enseignant
              </h3>
              {selectedTeacher && (
                <p className="text-gray-600 text-sm">
                  {selectedTeacher.prenom} {selectedTeacher.nom}
                </p>
              )}
            </div>
          </div>
        </DialogTitle>
        
        <DialogContent className="pt-6">
          {loadingDetails ? (
            <div className="flex justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            </div>
          ) : teacherDetails ? (
            <div className="space-y-6">
              {/* Statistiques principales */}
              
               

              {/* Détails par année */}
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-gray-500" />
                  Répartition par année académique
                </h4>
                
                {teacherDetails.details_par_annee.length > 0 ? (
                  <div className="space-y-3">
                    {teacherDetails.details_par_annee.map((item, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                            <span className="text-blue-700 font-bold">{item.nombre_stages}</span>
                          </div>
                          <div>
                            <span className="font-medium text-gray-900">Année {item.annee}</span>
                            <div className="text-sm text-gray-500">
                              {item.nombre_stages} stage(s) encadré(s)
                            </div>
                          </div>
                        </div>
                        
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-6 border border-dashed border-gray-300 rounded-lg">
                    <AlertCircle className="w-8 h-8 text-gray-300 mx-auto mb-2" />
                    <p className="text-gray-500">Aucun stage encadré pour le moment</p>
                  </div>
                )}
              </div>

             
            </div>
          ) : (
            <div className="text-center py-8">
              <AlertCircle className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500">Impossible de charger les détails de l'enseignant</p>
            </div>
          )}
        </DialogContent>
        
        <DialogActions className="border-t p-4">
          <Button
            variant="outline"
            onClick={handleCloseDetailsModal}
          >
            Fermer
          </Button>
        </DialogActions>
      </Dialog>

      {/* TABLE */}
      <Paper elevation={1} className="rounded-xl overflow-hidden">
        <Box sx={{ width: '100%' }}>
          <DataGrid
            rows={teachers}
            columns={columns}
            loading={loading}
            pageSizeOptions={[10, 20, 50]}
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
            slots={{ toolbar: GridToolbar }}
            disableRowSelectionOnClick
            getRowId={(row) => row.id}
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
            }}
          />
        </Box>
      </Paper>

    
    </div>
  );
}