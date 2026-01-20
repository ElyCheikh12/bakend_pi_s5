// import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
// import apiService from './apiserver';
// import type { Student, PaginatedResponse } from './types';
// import {
//   Users,
//   Eye,
//   CheckCircle,
//   AlertCircle,
//   UserCheck,
//   X,
//   Building,
//   Send,
//   Filter,
//   ChevronDown
// } from 'lucide-react';
// import Box from '@mui/material/Box';
// import { DataGrid, GridColDef, GridFilterModel, GridToolbar } from '@mui/x-data-grid';
// import SendCVModal from './SendCVModal';

// interface FilterOptions {
//   page: number;
//   pageSize: number;
//   filterModel: GridFilterModel;
// }

// export default function AdminStudents() {
//   // États principaux
//   const [studentsData, setStudentsData] = useState<PaginatedResponse<Student> | null>(null);
//   const [loading, setLoading] = useState(true);
  
//   const [filters, setFilters] = useState<FilterOptions>({
//     page: 0,
//     pageSize: 10,
//     filterModel: { items: [] }
//   });

//   // États pour les filtres supplémentaires
//   const [selectedSemester, setSelectedSemester] = useState('');
//   const [selectedSpecialite, setSelectedSpecialite] = useState('');
//   const [dropdownSemesterOpen, setDropdownSemesterOpen] = useState(false);
//   const [dropdownSpecialiteOpen, setDropdownSpecialiteOpen] = useState(false);

//   const [selectionModel, setSelectionModel] = useState<string[]>([]);
//   const [showModal, setShowModal] = useState(false);
//   const [modalAction, setModalAction] = useState<'assign' | 'sendCV'>('assign');
//   const [companyName, setCompanyName] = useState('');
//   const [loadingAction, setLoadingAction] = useState(false);

//   // États pour l'import de fichier
//   const [selectedFile, setSelectedFile] = useState<File | null>(null);
//   const [uploading, setUploading] = useState(false);
//   const fileInputRef = useRef<HTMLInputElement>(null);

//   // Options pour les filtres
//   const semesterOptions = [
//     { value: '', label: 'Tous les semestres' },
//     { value: 'S2', label: 'Semestre 2' },
//     { value: 'S4', label: 'Semestre 4' },
//     { value: 'S6', label: 'Semestre 6' }
//   ];

//   const specialiteOptions = ['DSI', 'RSS', 'DWM'];

//   const currentSemesterLabel = semesterOptions.find(opt => opt.value === selectedSemester)?.label || 'Tous les semestres';
//   const currentSpecialiteLabel = selectedSpecialite || 'Toutes les spécialités';

//   // Fetch des étudiants avec filtres backend
//   const fetchStudents = useCallback(async () => {
//     try {
//       setLoading(true);
      
//       // Convertir le filterModel en paramètres backend
//       const params: any = {
//         page: filters.page + 1, // Backend attend page 1-based
//         page_size: filters.pageSize,
//       };

//       // 🔹 Ajouter les filtres semester et speciality
//       if (selectedSemester) {
//         params.semester = selectedSemester;
//       }
      
//       if (selectedSpecialite) {
//         params.speciality = selectedSpecialite;
//       }

//       // Traiter chaque filtre du DataGrid
//       filters.filterModel.items.forEach(filter => {
//         if (filter.value !== undefined && filter.value !== '') {
//           const field = filter.field;
//           const value = filter.value;

//           // Mapper les champs vers les paramètres backend
//           if (field === 'matricule') {
//             params.search = value;
//           } else if (field === 'niveau') {
//             params.level = value;
//           } else if (field === 'idProgramme') {
//             params.speciality = value;
//           } else if (field === 'has_stage') {
//             params.stage = value ? 'true' : 'false';
//           }
//         }
//       });

//       console.log('Paramètres envoyés à l\'API étudiants:', params);
//       const data = await apiService.getStudents(params);
//       setStudentsData(data);
//     } catch (error) {
//       console.error('Erreur lors du chargement des étudiants:', error);
//     } finally {
//       setLoading(false);
//     }
//   }, [filters, selectedSemester, selectedSpecialite]);

//   useEffect(() => {
//     fetchStudents();
//   }, [fetchStudents]);

//   // Refetch quand les filtres changent
//   useEffect(() => {
//     fetchStudents();
//   }, [selectedSemester, selectedSpecialite, filters, fetchStudents]);

//   // Réinitialiser la sélection quand la page change
//   useEffect(() => {
//     setSelectionModel([]);
//   }, [filters.page]);

//   // Vue du profil étudiant
//   const handleView = useCallback((shareToken: string) => {
//     // Ouvrir dans un nouvel onglet
//     window.open(`/partage-profil/${shareToken}`, '_blank');
//   }, []);

//   // Annuler le stage d'un étudiant
//   const handleCancelStage = useCallback(async (studentId: number) => {
//     if (!confirm(`Êtes-vous sûr de vouloir annuler le stage de cet étudiant ?`)) {
//       return;
//     }

//     try {
//       setLoading(true);
//       await apiService.cancelStudentStage(studentId);
//       alert('Stage annulé avec succès !');
//       await fetchStudents();
//     } catch (error) {
//       console.error('Erreur lors de l\'annulation du stage:', error);
//       alert('Erreur lors de l\'annulation du stage.');
//     } finally {
//       setLoading(false);
//     }
//   }, [fetchStudents]);

//   // Modals
//   const openModal = (action: 'assign' | 'sendCV') => {
//     if (selectionModel.length === 0) return;
//     setModalAction(action);
//     setShowModal(true);
//     setCompanyName('');
//   };

//   const closeModal = () => {
//     setShowModal(false);
//     setCompanyName('');
//   };

//   // Confirmer action assign
//   const handleActionConfirm = async () => {
//     if (selectionModel.length === 0 || !companyName.trim()) return;

//     try {
//       setLoadingAction(true);
//       await apiService.assignStudentsWithCompanyNameToStage({
//         studentIds: selectionModel,
//         companyName: companyName.trim()
//       });
//       alert('Étudiants assignés avec succès !');
//       await fetchStudents();
//       setSelectionModel([]);
//       closeModal();
//     } catch (error) {
//       console.error('Erreur action:', error);
//       alert('Erreur lors de l\'action.');
//     } finally {
//       setLoadingAction(false);
//     }
//   };

//   // Envoyer email avec CV
//   const handleSendEmail = async (data: { 
//     to: string[]; 
//     cc: string[]; 
//     cci: string[]; 
//     subject: string; 
//     body: string 
//   }) => {
//     if (selectionModel.length === 0) return;
    
//     try {
//       setLoadingAction(true);
//       const payload = {
//         ...data,
//         students: selectionModel,
//       };
      
//       await apiService.sendCVToCompany(payload);
//       alert('CV envoyés avec succès !');
//       setSelectionModel([]);
//       closeModal();
//     } catch (error) {
//       console.error('Erreur lors de l\'envoi des CV :', error);   
//       alert('Erreur lors de l\'envoi des CV.');
//     } finally {
//       setLoadingAction(false);
//     }
//   };

//   // Import fichier
//   const handleClick = () => {
//     fileInputRef.current?.click();
//   };

//   const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
//     const file = event.target.files?.[0];
//     if (!file) return;

//     setSelectedFile(file);
//     setUploading(true);

//     try {
//       const response = await apiService.uploadFileXl(file);
//       console.log("Upload réussi :", response);
//       alert("Fichier importé avec succès !");
//       fetchStudents();
//     } catch (error) {
//       console.error("Erreur lors de l'upload :", error);
//       alert("Erreur lors de l'import du fichier !");
//     } finally {
//       setUploading(false);
//     }
//   };

//   // Handlers pour les filtres
//   const handleSemesterChange = (semester: string) => {
//     setSelectedSemester(semester);
//     setDropdownSemesterOpen(false);
//   };

//   const handleSpecialiteChange = (specialite: string) => {
//     setSelectedSpecialite(specialite);
//     setDropdownSpecialiteOpen(false);
//   };

//   // DataGrid columns
//   const students = studentsData?.results || [];
//   const pagination = studentsData?.pagination;

//   const columns: GridColDef<Student>[] = useMemo(() => [
//     { 
//       field: 'matricule', 
//       headerName: 'Matricule', 
//       flex: 1,
//       minWidth: 180,
//       filterable: true
//     },
//     { 
//       field: 'niveau', 
//       headerName: 'Niveau', 
//       flex: 0.7,
//       minWidth: 100,
//       filterable: true,
//       type: 'singleSelect',
//       valueOptions: ['L1', 'L2', 'L3', 'M1', 'M2']
//     },
//     { 
//       field: 'idProgramme', 
//       headerName: 'Spécialité', 
//       flex: 0.8,
//       minWidth: 120,
//       filterable: true,
//       type: 'singleSelect',
//       valueOptions: ['DSI', 'RSS', 'DWM']
//     },
//     {
//       field: 'has_stage',
//       headerName: 'Statut de stage',
//       flex: 1,
//       minWidth: 150,
//       filterable: true,
//       type: 'singleSelect',
//       valueOptions: [
//         { value: true, label: 'En Stage' },
//         { value: false, label: 'Pas en stage' }
//       ],
//       renderCell: (params) => params.value
//         ? <span className="text-green-600 flex items-center gap-1">
//             <CheckCircle className="w-4 h-4" />En Stage
//           </span>
//         : <span className="text-gray-600 flex items-center gap-1">
//             <AlertCircle className="w-4 h-4" />Pas en stage
//           </span>
//     },
//     {
//       field: 'share_token',
//       headerName: 'Actions',
//       flex: 1,
//       minWidth: 160,
//       sortable: false,
//       filterable: false,
//       renderCell: (params) => (
//         <div className="flex items-center gap-2">
//           <button 
//             onClick={() => handleView(params.value)} 
//             className="p-1 text-gray-600 hover:text-blue-600 transition-colors"
//             title="Voir profil"
//           >
//             <Eye className="w-5 h-5" />
//           </button>
          
//           {params.row.has_stage ? (
//             <button
//               onClick={() => handleCancelStage(params.row.id)}
//               className="px-2 py-1 text-xs bg-red-100 text-red-700 rounded hover:bg-red-200 transition-colors flex items-center gap-1"
//               title="Annuler le stage"
//             >
//               <X className="w-3 h-3" />
//               Annuler
//             </button>
//           ) : null}
//         </div>
//       )
//     }
//   ], [handleView, handleCancelStage]);

//   return (
//     <div className="min-h-screen bg-gray-50 p-4 md:p-6">
//       <div className="max-w-7xl mx-auto">

//         {/* Header et import */}
//         <div className="mb-6 bg-white p-4 rounded-xl shadow">
//           <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
//             <div>
//               <h1 className="text-2xl font-bold flex items-center gap-2">
//                 <Users className="w-8 h-8 text-blue-600" /> 
//                 Gestion des Étudiants
//               </h1>
//               <p className="text-gray-600 text-sm mt-1">
//                 Total: {pagination?.count || 0} étudiants
//               </p>
//             </div>

//             {/* Filtres Semestre et Spécialité */}
//             <div className="flex items-center gap-4">
//               {/* Filtre Semestre */}
//               <div className="relative">
//                 <button
//                   onClick={() => setDropdownSemesterOpen(!dropdownSemesterOpen)}
//                   className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-md hover:bg-gray-50 text-sm font-medium text-gray-700"
//                 >
//                   <Filter className="w-4 h-4" />
//                   {currentSemesterLabel}
//                   <ChevronDown className={`w-4 h-4 transition-transform ${dropdownSemesterOpen ? 'rotate-180' : ''}`} />
//                 </button>
//                 {dropdownSemesterOpen && (
//                   <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-20">
//                     {semesterOptions.map(option => (
//                       <button
//                         key={option.value}
//                         onClick={() => handleSemesterChange(option.value)}
//                         className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 ${
//                           selectedSemester === option.value ? 'bg-blue-50 text-blue-700 font-medium' : 'text-gray-700'
//                         }`}
//                       >
//                         {option.label}
//                       </button>
//                     ))}
//                   </div>
//                 )}
//               </div>

//               {/* Filtre Spécialité */}
//               <div className="relative">
//                 <button
//                   onClick={() => setDropdownSpecialiteOpen(!dropdownSpecialiteOpen)}
//                   className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-md hover:bg-gray-50 text-sm font-medium text-gray-700"
//                 >
//                   <Filter className="w-4 h-4" />
//                   {currentSpecialiteLabel}
//                   <ChevronDown className={`w-4 h-4 transition-transform ${dropdownSpecialiteOpen ? 'rotate-180' : ''}`} />
//                 </button>
//                 {dropdownSpecialiteOpen && (
//                   <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-20">
//                     <button
//                       onClick={() => handleSpecialiteChange('')}
//                       className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 ${
//                         selectedSpecialite === '' ? 'bg-blue-50 text-blue-700 font-medium' : 'text-gray-700'
//                       }`}
//                     >
//                       Toutes les spécialités
//                     </button>
//                     {specialiteOptions.map(option => (
//                       <button
//                         key={option}
//                         onClick={() => handleSpecialiteChange(option)}
//                         className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 ${
//                           selectedSpecialite === option ? 'bg-blue-50 text-blue-700 font-medium' : 'text-gray-700'
//                         }`}
//                       >
//                         {option}
//                       </button>
//                     ))}
//                   </div>
//                 )}
//               </div>

//               {/* Import fichier */}
//               <div className="bg-gray-50 rounded-lg border border-gray-200 p-3">
//                 <button
//                   type="button"
//                   onClick={handleClick}
//                   className="bg-blue-500 text-white font-semibold px-5 py-2 rounded-lg shadow hover:bg-blue-600 disabled:bg-blue-300 disabled:cursor-not-allowed transition-colors duration-200"
//                   disabled={uploading}
//                 >
//                   {uploading ? (
//                     <span className="flex items-center justify-center gap-2">
//                       <svg
//                         className="w-4 h-4 animate-spin text-white"
//                         xmlns="http://www.w3.org/2000/svg"
//                         fill="none"
//                         viewBox="0 0 24 24"
//                       >
//                         <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
//                         <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
//                       </svg>
//                       Importation...
//                     </span>
//                   ) : (
//                     "Importer Excel"
//                   )}
//                 </button>

//                 <input
//                   type="file"
//                   ref={fileInputRef}
//                   onChange={handleFileChange}
//                   className="hidden"
//                   accept=".xls,.xlsx"
//                 />

//                 {selectedFile && (
//                   <p className="mt-2 text-sm text-gray-700 truncate">
//                     <span className="font-medium">{selectedFile.name}</span>
//                   </p>
//                 )}
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* DataGrid avec filtres */}
//         <div className="bg-white rounded-xl shadow overflow-hidden">
//           <Box sx={{ width: '100%', height: 650 }}>
//             <DataGrid
//               rows={students.map(s => ({ ...s, id: s.id }))}
//               columns={columns}
//               loading={loading}
              
//               // Pagination côté serveur
//               paginationMode="server"
//               rowCount={pagination?.count || 0}
//               pageSizeOptions={[5, 10, 25, 50, 100]}
//               paginationModel={{
//                 page: filters.page,
//                 pageSize: filters.pageSize,
//               }}
//               onPaginationModelChange={(model) => {
//                 setFilters(prev => ({
//                   ...prev,
//                   page: model.page,
//                   pageSize: model.pageSize
//                 }));
//               }}

//               // Filtrage côté serveur
//               filterMode="server"
//               filterModel={filters.filterModel}
//               onFilterModelChange={(newFilterModel) => {
//                 setFilters(prev => ({
//                   ...prev,
//                   filterModel: newFilterModel,
//                   page: 0 // Reset à la première page lors du filtrage
//                 }));
//               }}

//               // Sélection multiple
//               checkboxSelection
//               disableRowSelectionOnClick
//               isRowSelectable={(params) => !params.row.has_stage}
//               onRowSelectionModelChange={(newSelection) => {
//                 const idsSet = newSelection?.ids instanceof Set 
//                   ? newSelection.ids 
//                   : new Set<number>();
//                 const selectedIds = Array.from(idsSet);
//                 setSelectionModel(selectedIds.map(String));
//               }}

//               // Style des lignes - Griser les étudiants en stage
//               getRowClassName={(params) => 
//                 params.row.has_stage ? 'bg-gray-100 opacity-75' : ''
//               }

//               // Toolbar avec recherche
//               slots={{
//                 toolbar: GridToolbar
//               }}
//               slotProps={{
//                 toolbar: {
//                   showQuickFilter: true,
//                   quickFilterProps: { debounceMs: 500 }
//                 }
//               }}

//               // Style personnalisé pour les lignes
//               sx={{
//                 '& .bg-gray-100': {
//                   backgroundColor: '#f3f4f6',
//                   '&:hover': {
//                     backgroundColor: '#e5e7eb',
//                   }
//                 }
//               }}
//             />
//           </Box>

//           {/* Boutons d'actions flottants */}
//           {selectionModel.length > 0 && (
//             <div className="fixed bottom-6 right-6 z-50 flex gap-3 shadow-2xl">
//               <button 
//                 onClick={() => openModal('assign')} 
//                 className="px-5 py-3 bg-blue-600 text-white rounded-lg flex items-center gap-2 hover:bg-blue-700 shadow-lg"
//               >
//                 <UserCheck className="w-5 h-5" /> 
//                 Assigner au stage ({selectionModel.length})
//               </button>
//               <button 
//                 onClick={() => openModal('sendCV')} 
//                 className="px-5 py-3 bg-green-600 text-white rounded-lg flex items-center gap-2 hover:bg-green-700 shadow-lg"
//               >
//                 <Send className="w-5 h-5" /> 
//                 Envoyer CV ({selectionModel.length})
//               </button>
//             </div>
//           )}
//         </div>

//         {/* Modal envoyer CV */}
//         <SendCVModal
//           open={showModal && modalAction === 'sendCV'}
//           selectedCount={selectionModel.length}
//           onClose={closeModal}
//           onSend={handleSendEmail}
//         />

//         {/* Modal assign */}
//         {showModal && modalAction === 'assign' && (
//           <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
//             <div className="bg-white rounded-xl shadow-lg w-full max-w-md p-6">
//               <div className="flex justify-between items-center mb-4">
//                 <h3 className="text-lg font-bold flex items-center gap-2">
//                   <UserCheck className="w-6 h-6 text-blue-600" />
//                   Assigner au stage ({selectionModel.length})
//                 </h3>
//                 <button onClick={closeModal}>
//                   <X className="w-5 h-5" />
//                 </button>
//               </div>
              
//               <div className="mb-4">
//                 <label className="block mb-2 font-medium flex items-center gap-2">
//                   <Building className="w-4 h-4" /> 
//                   Nom de l'entreprise
//                 </label>
//                 <input
//                   type="text"
//                   value={companyName}
//                   onChange={e => setCompanyName(e.target.value)}
//                   placeholder="Ex: Société ABC"
//                   className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
//                   autoFocus
//                 />
//               </div>

//               <div className="flex gap-3">
//                 <button 
//                   onClick={closeModal} 
//                   className="flex-1 px-4 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
//                 >
//                   Annuler
//                 </button>
//                 <button 
//                   onClick={handleActionConfirm} 
//                   disabled={!companyName.trim() || loadingAction} 
//                   className="flex-1 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
//                 >
//                   {loadingAction ? (
//                     <div className="flex items-center justify-center gap-2">
//                       <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
//                       Assignation...
//                     </div>
//                   ) : (
//                     'Assigner'
//                   )}
//                 </button>
//               </div>
//             </div>
//           </div>
//         )}

//       </div>
//     </div>
//   );
// }


import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import apiService from './apiserver';
import type { Student, PaginatedResponse } from './types';
import {
  Users,
  Eye,
  CheckCircle,
  AlertCircle,
  UserCheck,
  X,
  Building,
  Send,
  Filter,
  ChevronDown,
  Upload,
  Download,
  Mail,
  UserX,
  FileSpreadsheet
} from 'lucide-react';
import Box from '@mui/material/Box';
import { DataGrid, GridColDef, GridFilterModel, GridToolbar } from '@mui/x-data-grid';
import SendCVModal from './SendCVModal';

interface FilterOptions {
  page: number;
  pageSize: number;
  filterModel: GridFilterModel;
}

export default function AdminStudents() {
  // États principaux
  const [studentsData, setStudentsData] = useState<PaginatedResponse<Student> | null>(null);
  const [loading, setLoading] = useState(true);
  
  const [filters, setFilters] = useState<FilterOptions>({
    page: 0,
    pageSize: 10,
    filterModel: { items: [] }
  });

  // États pour les filtres supplémentaires
  const [selectedSemester, setSelectedSemester] = useState('');
  const [selectedSpecialite, setSelectedSpecialite] = useState('');
  const [dropdownSemesterOpen, setDropdownSemesterOpen] = useState(false);
  const [dropdownSpecialiteOpen, setDropdownSpecialiteOpen] = useState(false);

  const [selectionModel, setSelectionModel] = useState<string[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [modalAction, setModalAction] = useState<'assign' | 'sendCV'>('assign');
  const [companyName, setCompanyName] = useState('');
  const [loadingAction, setLoadingAction] = useState(false);

  // États pour l'import de fichier
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Options pour les filtres
  const semesterOptions = [
    { value: '', label: 'Tous les semestres' },
    { value: 'S2', label: 'Semestre 2' },
    { value: 'S4', label: 'Semestre 4' },
    { value: 'S6', label: 'Semestre 6' }
  ];

  const specialiteOptions = ['DSI', 'RSS', 'DWM'];

  const currentSemesterLabel = semesterOptions.find(opt => opt.value === selectedSemester)?.label || 'Tous les semestres';
  const currentSpecialiteLabel = selectedSpecialite || 'Toutes les spécialités';

  // Fetch des étudiants avec filtres backend
  const fetchStudents = useCallback(async () => {
    try {
      setLoading(true);
      
      // Convertir le filterModel en paramètres backend
      const params: any = {
        page: filters.page + 1, // Backend attend page 1-based
        page_size: filters.pageSize,
      };

      // 🔹 Ajouter les filtres semester et speciality
      if (selectedSemester) {
        params.semester = selectedSemester;
      }
      
      if (selectedSpecialite) {
        params.speciality = selectedSpecialite;
      }

      // Traiter chaque filtre du DataGrid
      filters.filterModel.items.forEach(filter => {
        if (filter.value !== undefined && filter.value !== '') {
          const field = filter.field;
          const value = filter.value;

          // Mapper les champs vers les paramètres backend
          if (field === 'matricule') {
            params.search = value;
          } else if (field === 'niveau') {
            params.level = value;
          } else if (field === 'idProgramme') {
            params.speciality = value;
          } else if (field === 'has_stage') {
            params.stage = value ? 'true' : 'false';
          }
        }
      });

      console.log('Paramètres envoyés à l\'API étudiants:', params);
      const data = await apiService.getStudents(params);
      setStudentsData(data);
      
    } catch (error) {
      console.error('Erreur lors du chargement des étudiants:', error);
      toast.error('Erreur lors du chargement des étudiants');
    } finally {
      setLoading(false);
    }
  }, [filters, selectedSemester, selectedSpecialite]);

  useEffect(() => {
    fetchStudents();
  }, [fetchStudents]);

  // Refetch quand les filtres changent
  useEffect(() => {
    fetchStudents();
  }, [selectedSemester, selectedSpecialite, filters, fetchStudents]);

  // Réinitialiser la sélection quand la page change
  useEffect(() => {
    setSelectionModel([]);
  }, [filters.page]);

  // Vue du profil étudiant
  const handleView = useCallback((shareToken: string) => {
    // Ouvrir dans un nouvel onglet
    window.open(`/partage-profil/${shareToken}`, '_blank');
    toast.info('Profil ouvert dans un nouvel onglet');
  }, []);

  // Annuler le stage d'un étudiant
  const handleCancelStage = useCallback(async (studentId: number) => {
    const confirmCancel = window.confirm(`Êtes-vous sûr de vouloir annuler le stage de cet étudiant ?`);
    if (!confirmCancel) {
      toast.info('Annulation du stage annulée');
      return;
    }

    try {
      setLoading(true);
      const loadingToast = toast.loading('Annulation du stage en cours...');
      
      await apiService.cancelStudentStage(studentId);
      
      toast.dismiss(loadingToast);
      toast.success('Stage annulé avec succès !', {
        icon: () => <UserX className="w-5 h-5" />,
      });
      
      await fetchStudents();
    } catch (error) {
      console.error('Erreur lors de l\'annulation du stage:', error);
      toast.error('Erreur lors de l\'annulation du stage');
    } finally {
      setLoading(false);
    }
  }, [fetchStudents]);

  // Modals
  const openModal = (action: 'assign' | 'sendCV') => {
    if (selectionModel.length === 0) {
      toast.warning('Veuillez sélectionner au moins un étudiant', {
        icon: () => <AlertCircle className="w-5 h-5" />,
      });
      return;
    }
    
    // Vérifier que seuls les étudiants non-stagiaires sont sélectionnés
    const selectedStudents = students.filter(s => selectionModel.includes(String(s.id)));
    const hasStageStudents = selectedStudents.filter(s => s.has_stage);
    
    if (hasStageStudents.length > 0 && action === 'assign') {
      toast.warning(`${hasStageStudents.length} étudiant(s) sélectionné(s) sont déjà en stage`, {
        icon: () => <AlertCircle className="w-5 h-5" />,
      });
      return;
    }
    
    setModalAction(action);
    setShowModal(true);
    setCompanyName('');
    
  
  };

  const closeModal = () => {
    setShowModal(false);
    setCompanyName('');
  };

  // Confirmer action assign
  const handleActionConfirm = async () => {
    if (selectionModel.length === 0) {
      toast.error('Aucun étudiant sélectionné');
      return;
    }
    
    if (!companyName.trim()) {
      toast.error('Veuillez entrer un nom d\'entreprise', {
        icon: () => <Building className="w-5 h-5" />,
      });
      return;
    }

    try {
      setLoadingAction(true);
      const loadingToast = toast.loading(`Assignation de ${selectionModel.length} étudiant(s) à ${companyName}...`);
      
      await apiService.assignStudentsWithCompanyNameToStage({
        studentIds: selectionModel,
        companyName: companyName.trim()
      });
      
      toast.dismiss(loadingToast);
       toast.success(`${selectionModel.length} étudiant(s) assigné(s) avec succès à ${companyName} !`, {
        icon: () => <UserCheck className="w-5 h-5" />,
      });
      
      await fetchStudents();
      setSelectionModel([]);
      closeModal();
    } catch (error: any) {
      console.error('Erreur lors de l\'assignation:', error);
      const errorMessage = error.response?.data?.message || 'Erreur lors de l\'assignation des étudiants';
      toast.error(errorMessage);
    } finally {
      setLoadingAction(false);
    }
  };

  // Envoyer email avec CV
  const handleSendEmail = async (data: { 
    to: string[]; 
    cc: string[]; 
    cci: string[]; 
    subject: string; 
    body: string 
  }) => {
    if (selectionModel.length === 0) {
      toast.error('Aucun étudiant sélectionné');
      return;
    }
    
    try {
      setLoadingAction(true);
      const loadingToast = toast.loading(`Envoi des CV de ${selectionModel.length} étudiant(s)...`);
      
      const payload = {
        ...data,
        students: selectionModel,
      };
      
      await apiService.sendCVToCompany(payload);
      
      toast.dismiss(loadingToast);
      toast.success(`CV de ${selectionModel.length} étudiant(s) envoyés avec succès !`, {
        icon: () => <Send className="w-5 h-5" />,
      });
      
      setSelectionModel([]);
      closeModal();
    } catch (error: any) {
      console.error('Erreur lors de l\'envoi des CV :', error);
      const errorMessage = error.response?.data?.message || 'Erreur lors de l\'envoi des CV';
      toast.error(errorMessage);
    } finally {
      setLoadingAction(false);
    }
  };

  // Import fichier
  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Vérifier l'extension
    const validExtensions = ['.xls', '.xlsx'];
    const fileExtension = file.name.substring(file.name.lastIndexOf('.')).toLowerCase();
    
    if (!validExtensions.includes(fileExtension)) {
      toast.error('Format de fichier invalide. Veuillez sélectionner un fichier Excel (.xls ou .xlsx)', {
        icon: () => <FileSpreadsheet className="w-5 h-5" />,
      });
      return;
    }

    // Vérifier la taille (max 10MB)
    const maxSize = 10 * 1024 * 1024; // 10MB
    if (file.size > maxSize) {
      toast.error('Fichier trop volumineux. Maximum 10MB autorisé');
      return;
    }

    setSelectedFile(file);
    setUploading(true);

    try {
      const loadingToast = toast.loading(`Import du fichier ${file.name}...`);
      
      const response = await apiService.uploadFileXl(file);
      console.log("Upload réussi :", response);
      
      toast.dismiss(loadingToast);
      toast.success('Fichier importé avec succès !', {
        icon: () => <Upload className="w-5 h-5" />,
      });
      
      fetchStudents();
    } catch (error: any) {
      console.error("Erreur lors de l'upload :", error);
      const errorMessage = error.response?.data?.message || "Erreur lors de l'import du fichier";
      toast.error(errorMessage);
    } finally {
      setUploading(false);
      // Réinitialiser l'input file
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
      setSelectedFile(null);
    }
  };

  // Handlers pour les filtres
  const handleSemesterChange = (semester: string) => {
    setSelectedSemester(semester);
    setDropdownSemesterOpen(false);
    
  
  };

  const handleSpecialiteChange = (specialite: string) => {
    setSelectedSpecialite(specialite);
    setDropdownSpecialiteOpen(false);
    
  };



  // DataGrid columns
  const students = studentsData?.results || [];
  const pagination = studentsData?.pagination;

  const columns: GridColDef<Student>[] = useMemo(() => [
    { 
      field: 'matricule', 
      headerName: 'Matricule', 
      flex: 1,
      minWidth: 180,
      filterable: true
    },
    { 
      field: 'niveau', 
      headerName: 'Niveau', 
      flex: 0.7,
      minWidth: 100,
      filterable: true,
      type: 'singleSelect',
      valueOptions: ['L1', 'L2', 'L3', 'M1', 'M2']
    },
    { 
      field: 'idProgramme', 
      headerName: 'Spécialité', 
      flex: 0.8,
      minWidth: 120,
      filterable: true,
      type: 'singleSelect',
      valueOptions: ['DSI', 'RSS', 'DWM']
    },
    {
      field: 'has_stage',
      headerName: 'Statut de stage',
      flex: 1,
      minWidth: 150,
      filterable: true,
      type: 'singleSelect',
      valueOptions: [
        { value: true, label: 'En Stage' },
        { value: false, label: 'Pas en stage' }
      ],
      renderCell: (params) => params.value
        ? <span className="text-green-600 flex items-center gap-1">
            <CheckCircle className="w-4 h-4" />En Stage
          </span>
        : <span className="text-gray-600 flex items-center gap-1">
            <AlertCircle className="w-4 h-4" />Pas en stage
          </span>
    },
    {
      field: 'share_token',
      headerName: 'Actions',
      flex: 1,
      minWidth: 160,
      sortable: false,
      filterable: false,
      renderCell: (params) => (
        <div className="flex items-center gap-2">
          <button 
            onClick={() => handleView(params.value)} 
            className="p-1 text-gray-600 hover:text-blue-600 transition-colors"
            title="Voir profil"
          >
            <Eye className="w-5 h-5" />
          </button>
          
          {params.row.has_stage ? (
            <button
              onClick={() => handleCancelStage(params.row.id)}
              className="px-2 py-1 text-xs bg-red-100 text-red-700 rounded hover:bg-red-200 transition-colors flex items-center gap-1"
              title="Annuler le stage"
            >
              <X className="w-3 h-3" />
              Annuler
            </button>
          ) : null}
        </div>
      )
    }
  ], [handleView, handleCancelStage]);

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
        style={{ marginTop: '60px' }}
      />

      <div className="min-h-screen bg-gray-50 p-4 md:p-6">
        <div className="max-w-7xl mx-auto">

          {/* Header et import */}
          <div className="mb-6 bg-white p-4 rounded-xl shadow">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <h1 className="text-2xl font-bold flex items-center gap-2">
                  <Users className="w-8 h-8 text-blue-600" /> 
                  Gestion des Étudiants
                </h1>
              
              </div>

              {/* Filtres et boutons d'actions */}
              <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
                {/* Filtres Semestre et Spécialité */}
                <div className="flex items-center gap-3">
                  {/* Filtre Semestre */}
                  <div className="relative">
                    <button
                      onClick={() => setDropdownSemesterOpen(!dropdownSemesterOpen)}
                      className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 text-sm font-medium text-gray-700 transition-colors"
                    >
                      <Filter className="w-4 h-4" />
                      {currentSemesterLabel}
                      <ChevronDown className={`w-4 h-4 transition-transform ${dropdownSemesterOpen ? 'rotate-180' : ''}`} />
                    </button>
                    {dropdownSemesterOpen && (
                      <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-20">
                        {semesterOptions.map(option => (
                          <button
                            key={option.value}
                            onClick={() => handleSemesterChange(option.value)}
                            className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 transition-colors ${
                              selectedSemester === option.value ? 'bg-blue-50 text-blue-700 font-medium' : 'text-gray-700'
                            }`}
                          >
                            {option.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Filtre Spécialité */}
                  <div className="relative">
                    <button
                      onClick={() => setDropdownSpecialiteOpen(!dropdownSpecialiteOpen)}
                      className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 text-sm font-medium text-gray-700 transition-colors"
                    >
                      <Filter className="w-4 h-4" />
                      {currentSpecialiteLabel}
                      <ChevronDown className={`w-4 h-4 transition-transform ${dropdownSpecialiteOpen ? 'rotate-180' : ''}`} />
                    </button>
                    {dropdownSpecialiteOpen && (
                      <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-20">
                        <button
                          onClick={() => handleSpecialiteChange('')}
                          className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 transition-colors ${
                            selectedSpecialite === '' ? 'bg-blue-50 text-blue-700 font-medium' : 'text-gray-700'
                          }`}
                        >
                          Toutes les spécialités
                        </button>
                        {specialiteOptions.map(option => (
                          <button
                            key={option}
                            onClick={() => handleSpecialiteChange(option)}
                            className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 transition-colors ${
                              selectedSpecialite === option ? 'bg-blue-50 text-blue-700 font-medium' : 'text-gray-700'
                            }`}
                          >
                            {option}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Boutons d'actions */}
                <div className="flex items-center gap-3">
                

                

                  {/* Import fichier */}
                  <div className="relative">
                    <button
                      type="button"
                      onClick={handleClick}
                      className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 border border-blue-200 rounded-lg hover:bg-blue-100 text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      disabled={uploading}
                      title="Importer un fichier Excel"
                    >
                      {uploading ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-700"></div>
                          Import...
                        </>
                      ) : (
                        <>
                          <Upload className="w-4 h-4" />
                          Importer Excel
                        </>
                      )}
                    </button>

                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={handleFileChange}
                      className="hidden"
                      accept=".xls,.xlsx"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Zone d'actions au-dessus du tableau */}
          {selectionModel.length > 0 && (
            <div className="mb-4 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl p-4 shadow-sm animate-fadeIn">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <h3 className="font-semibold text-blue-800 flex items-center gap-2">
                    <Users className="w-5 h-5" />
                    {selectionModel.length} étudiant(s) sélectionné(s)
                  </h3>
                  <p className="text-sm text-blue-600 mt-1">
                    {students.filter(s => selectionModel.includes(String(s.id)) && !s.has_stage).length} disponible(s) pour stage
                  </p>
                </div>
                
                <div className="flex flex-wrap gap-3">
                  <button 
                    onClick={() => openModal('assign')} 
                    className="px-5 py-2.5 bg-blue-600 text-white rounded-lg flex items-center gap-2 hover:bg-blue-700 shadow-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    title="Assigner les étudiants sélectionnés à une entreprise"
                    disabled={selectionModel.some(id => {
                      const student = students.find(s => String(s.id) === id);
                      return student?.has_stage;
                    })}
                  >
                    <UserCheck className="w-4 h-4" /> 
                    Assigner au stage
                  </button>
                  <button 
                    onClick={() => openModal('sendCV')} 
                    className="px-5 py-2.5 bg-green-600 text-white rounded-lg flex items-center gap-2 hover:bg-green-700 shadow-md transition-colors"
                    title="Envoyer les CV des étudiants sélectionnés"
                  >
                    <Mail className="w-4 h-4" /> 
                    Envoyer CV
                  </button>
                  <button 
                    onClick={() => {
                      setSelectionModel([]);
                      toast.info('Sélection annulée');
                    }} 
                    className="px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                    title="Annuler la sélection"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* DataGrid avec filtres */}
          <div className="bg-white rounded-xl shadow overflow-hidden">
            <Box sx={{ width: '100%', height: 650 }}>
              <DataGrid
                rows={students.map(s => ({ ...s, id: s.id }))}
                columns={columns}
                loading={loading}
                
                // Pagination côté serveur
                paginationMode="server"
                rowCount={pagination?.count || 0}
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
                  toast.info(`Page ${model.page + 1} sur ${Math.ceil((pagination?.count || 0) / model.pageSize)}`);
                }}

                // Filtrage côté serveur
                filterMode="server"
                filterModel={filters.filterModel}
                onFilterModelChange={(newFilterModel) => {
                  setFilters(prev => ({
                    ...prev,
                    filterModel: newFilterModel,
                    page: 0 // Reset à la première page lors du filtrage
                  }));
                  if (newFilterModel.items.length > 0) {
                    toast.info('Filtres appliqués');
                  }
                }}

                // Sélection multiple
                checkboxSelection
                disableRowSelectionOnClick
                isRowSelectable={(params) => !params.row.has_stage}
                onRowSelectionModelChange={(newSelection) => {
                  const idsSet = newSelection?.ids instanceof Set 
                    ? newSelection.ids 
                    : new Set<number>();
                  const selectedIds = Array.from(idsSet);
                  setSelectionModel(selectedIds.map(String));
                  
                  if (selectedIds.length > 0) {
                    const availableCount = selectedIds.filter(id => {
                      const student = students.find(s => s.id === id);
                      return student && !student.has_stage;
                    }).length;
                    
                    if (availableCount < selectedIds.length) {
                      toast.warning(`${selectedIds.length - availableCount} étudiant(s) déjà en stage ne peuvent pas être sélectionnés`);
                    }
                  }
                }}

                // Style des lignes - Griser les étudiants en stage
                getRowClassName={(params) => 
                  params.row.has_stage ? 'bg-gray-100 opacity-75 cursor-not-allowed' : 'hover:bg-blue-50'
                }

                // Toolbar avec recherche
                slots={{
                  toolbar: GridToolbar
                }}
                slotProps={{
                  toolbar: {
                    showQuickFilter: true,
                    quickFilterProps: { debounceMs: 500 }
                  }
                }}

                // Style personnalisé pour les lignes
                sx={{
                  '& .bg-gray-100': {
                    backgroundColor: '#f3f4f6',
                    '&:hover': {
                      backgroundColor: '#e5e7eb',
                    }
                  },
                  '& .MuiDataGrid-row:hover': {
                    backgroundColor: '#f8fafc',
                  },
                  '& .MuiDataGrid-row.Mui-selected': {
                    backgroundColor: '#eff6ff',
                    '&:hover': {
                      backgroundColor: '#dbeafe',
                    }
                  },
                  '& .MuiDataGrid-cell:focus': {
                    outline: 'none',
                  },
                  '& .MuiDataGrid-columnHeaders': {
                    backgroundColor: '#f9fafb',
                    borderBottom: '2px solid #e5e7eb',
                  }
                }}
              />
            </Box>
          </div>

          {/* Modal envoyer CV */}
          <SendCVModal
            open={showModal && modalAction === 'sendCV'}
            selectedCount={selectionModel.length}
            onClose={closeModal}
            onSend={handleSendEmail}
          />

          {/* Modal assign */}
          {showModal && modalAction === 'assign' && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 animate-fadeIn">
              <div className="bg-white rounded-xl shadow-lg w-full max-w-md p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-bold flex items-center gap-2">
                    <UserCheck className="w-6 h-6 text-blue-600" />
                    Assigner au stage ({selectionModel.length})
                  </h3>
                  <button 
                    onClick={closeModal}
                    className="p-1 hover:bg-gray-100 rounded transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                
                <div className="mb-4">
                  <label className="block mb-2 font-medium flex items-center gap-2">
                    <Building className="w-4 h-4" /> 
                    Nom de l'entreprise
                  </label>
                  <input
                    type="text"
                    value={companyName}
                    onChange={e => setCompanyName(e.target.value)}
                    placeholder="Ex: Société ABC"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                    autoFocus
                  />
                  <p className="text-sm text-gray-500 mt-1">
                    Cette entreprise sera assignée à tous les étudiants sélectionnés
                  </p>
                </div>

                <div className="flex gap-3">
                  <button 
                    onClick={closeModal} 
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    Annuler
                  </button>
                  <button 
                    onClick={handleActionConfirm} 
                    disabled={!companyName.trim() || loadingAction} 
                    className="flex-1 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    {loadingAction ? (
                      <div className="flex items-center justify-center gap-2">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        Assignation...
                      </div>
                    ) : (
                      'Assigner'
                    )}
                  </button>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
      
    </>
  );
}