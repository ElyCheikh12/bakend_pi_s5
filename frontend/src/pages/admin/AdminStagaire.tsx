// import React, { useState, useEffect, useCallback, useMemo } from 'react';
// import apiService from './apiserver';
// import type { Stage, PaginatedResponse, Teacher, StudentWithStage } from './types';

// import {
//   FileText,
//   Eye,
//   CheckCircle,
//   XCircle,
//   AlertCircle,
//   Clock,
//   Bell,
//   Send,
//   X,
//   CheckSquare,
//   Square,
//   User,
//   Users,
//   Filter,
//   ChevronDown,
//   Calendar,
//   BarChart3
// } from 'lucide-react';

// import Box from '@mui/material/Box';
// import { DataGrid, GridColDef, GridFilterModel } from '@mui/x-data-grid';
// import { Button } from '../Etudiant/SharedUI';

// /* ================= TYPES ================= */

// interface FilterOptions {
//   page: number;
//   pageSize: number;
//   filterModel: GridFilterModel;
// }



// /* ================= COMPONENT ================= */

// export default function AdminStagaire() {
//   const [data, setData] = useState<PaginatedResponse<Stage> | null>(null);
//   const [loading, setLoading] = useState(true);
//   const [modalDocumentType, setModalDocumentType] = useState<'convention' | 'attestation' | null>(null);
//   const [messageBody, setMessageBody] = useState('');
//   const [selectedStudents, setSelectedStudents] = useState<Set<number>>(new Set());
//   const [teachers, setTeachers] = useState<Teacher[]>([]);
//   const [loadingTeachers, setLoadingTeachers] = useState(false);
//   const [teacherModalOpen, setTeacherModalOpen] = useState(false);
//   const [selectedTeacher, setSelectedTeacher] = useState<number | ''>('');
//   const [assigning, setAssigning] = useState(false);
//    const [selectedSemester, setSelectedSemester] = useState('');
//   const [selectedSpecialite, setSelectedSpecialite] = useState('');

//     const [dropdownSemesterOpen, setDropdownSemesterOpen] = useState(false);
//     const [dropdownSpecialiteOpen, setDropdownSpecialiteOpen] = useState(false);
//   const [studentsData, setStudentsData] = useState<StudentWithStage[]>([]);
//    const semesterOptions = [
//     { value: '', label: 'Tous les semestres' },
//     { value: 'S2', label: 'Semestre 2' },
//     { value: 'S4', label: 'Semestre 4' },
//     { value: 'S6', label: 'Semestre 6' }
//   ];

//   const specialiteOptions = ['DSI', 'RSS', 'DWM'];

//    const currentSemesterLabel = semesterOptions.find(opt => opt.value === selectedSemester)?.label || 'Tous les semestres';
//   const currentSpecialiteLabel = selectedSpecialite || 'Toutes les spécialités';
//   const [filters, setFilters] = useState<FilterOptions>({
//     page: 0,
//     pageSize: 10,
//     filterModel: { items: [] }
//   });

//   /* ===== MODAL ===== */
//   const [selectedStage, setSelectedStage] = useState<Stage | null>(null);
//   const [showModal, setShowModal] = useState(false);
//   const [sending, setSending] = useState(false);

//   /* ================= FETCH ================= */

//   const fetchStages = useCallback(async () => {
//     try {
//       setLoading(true);
      
//       const params: any = {
//         page: filters.page + 1,
//         page_size: filters.pageSize,
//       };

//       filters.filterModel.items.forEach(filter => {
//         if (filter.value !== undefined && filter.value !== '') {
//           const field = filter.field;
//           const value = filter.value;

//           if (field === 'matricule') {
//             params.matricule = value;
//           } else if (field === 'idProgramme') {
//             params.specialty = value;
//           } else if (field === 'etudiant' || field === 'entreprise') {
//             params.search = value;
//           } else if (field === 'statut') {
//             params.status = value;
//           } else if (field === 'documents') {
//             params.documentType = value;
//           } else if (field === 'niveau') {
//             params.niveau = value;
//           }
//         }
//       });

//       const res = await apiService.getInternships(params);
//       console.log('Stages:', res);
//       setData(res);
//     } catch (e) {
//       console.error('Erreur lors du chargement des stages:', e);
//     } finally {
//       setLoading(false);
//     }
//   }, [filters]);

//   const fetchTeachers = useCallback(async () => {
//     try {
//       setLoadingTeachers(true);
//       console.log('Chargement des enseignants...');
//       const res = await apiService.getEnseignants();
//       console.log('Réponse enseignants:', res);
//       setTeachers(res);
//     } catch (error) {
//       console.error('Erreur lors du chargement des enseignants:', error);
//       setTeachers([]);
//     } finally {
//       setLoadingTeachers(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchStages();
//     fetchTeachers();
//   }, [fetchStages, fetchTeachers]);

//   /* ================= HELPERS ================= */

//   const getStatusInfo = (status: string) => {
//     switch (status) {
//       case 'En attente':
//         return { icon: Clock, color: 'bg-yellow-100 text-yellow-800' };
//       case 'En cours':
//         return { icon: AlertCircle, color: 'bg-blue-100 text-blue-800' };
//       case 'Terminé':
//         return { icon: CheckCircle, color: 'bg-green-100 text-green-800' };
//       default:
//         return { icon: AlertCircle, color: 'bg-gray-100 text-gray-800' };
//     }
//   };

//   /* ================= ACTIONS ================= */

//   const handleCancelStage = useCallback(async (studentId: number) => {
//     if (!confirm(`Êtes-vous sûr de vouloir annuler le stage ?`)) {
//       return;
//     }

//     try {
//       setLoading(true);
//       await apiService.cancelStudentStage(studentId);
//       alert('Stage annulé avec succès !');
//       await fetchStages();
//     } catch (error) {
//       console.error('Erreur lors de l\'annulation du stage:', error);
//       alert('Erreur lors de l\'annulation du stage.');
//     } finally {
//       setLoading(false);
//     }
//   }, [fetchStages]);

//   /* ================= BOUTON ÉTUDIANT AVEC CHECKBOX ================= */
  
//   const handleStudentClick = useCallback((studentId: number, studentName: string, stageId?: number, matricule?: string) => {
//     console.log(`ID de l'étudiant: ${studentId}`);
//     console.log(`ID du stage: ${stageId}`);
   
    
//     setSelectedStudents(prev => {
//       const newSet = new Set(prev);
//       if (newSet.has(studentId)) {
//         newSet.delete(studentId);
        
//         // Retirer de studentsData
//         setStudentsData(prevData => 
//           prevData.filter(item => item.idStudent !== studentId)
//         );
//       } else {
//         newSet.add(studentId);
//         console.log(`Étudiant ${studentName} sélectionné`);
        
//         // Ajouter à studentsData
//         if (stageId && matricule) {
//           setStudentsData(prevData => [
//             ...prevData,
//             {
//               idStage: stageId,
//               idStudent: studentId,
//             }
//           ]);
//         }
//       }
      
//       console.log('Étudiants sélectionnés:', Array.from(newSet));
//       console.log('StudentsData:', studentsData);
//       return newSet;
//     });
//   }, [studentsData]);

//   /* ================= FILTRER ÉTUDIANTS SANS ENSEIGNANT ================= */
  
//   const getStudentsWithoutTeacher = useCallback(() => {
//     if (!data || !data.results) return [];
    
//     const selectedRows = rows.filter(row => selectedStudents.has(row.idEtdData));
//     return selectedRows.filter(row => !row.enseignant || row.enseignant.trim() === '');
//   }, [data, selectedStudents]);

//   /* ================= ASSIGNER ENSEIGNANT ================= */

//   const handleAssignTeacher = useCallback(async () => {
//     if (!selectedTeacher) {
//       alert('Veuillez sélectionner un enseignant');
//       return;
//     }

//     const studentsToAssign = getStudentsWithoutTeacher();
//     if (studentsToAssign.length === 0) {
//       alert('Aucun étudiant sélectionné sans enseignant');
//       return;
//     }

//     if (!confirm(`Assigner cet enseignant à ${studentsToAssign.length} étudiant(s) ?`)) {
//       return;
//     }

//     try {
//       setAssigning(true);
      
//       const teacherId = Number(selectedTeacher);
      
//       // Utiliser les données de studentsData pour récupérer les IDs
//       const studentIds = studentsData
//         .filter(student => studentsToAssign.some(s => s.idEtdData === student.idStudent))
//         .map(student => student.idStudent);
      
//       console.log('Assignation en masse:', {
//         teacherId,
//         studentIds,
//         studentCount: studentIds.length,
//         studentsData: studentsData.filter(s => studentIds.includes(s.idStudent))
//       });
      
//       // Utiliser l'API batch
//       console.log('IDs envoyés à l\'API:', studentIds);
//       const assignmentResult = await apiService.assignTeacherToStudent(
//         studentsData, 
//         teacherId
//       );
      
//       console.log('Résultat de l\'assignation:', assignmentResult);
      
//       alert(`${studentsToAssign.length} étudiant(s) ont été assignés avec succès !`);
      
//       // Fermer le modal et réinitialiser
//       setTeacherModalOpen(false);
//       setSelectedTeacher('');
      
//       // Rafraîchir les données pour voir les changements
//       await fetchStages();
      
//     } catch (error: any) {
//       console.error('Erreur lors de l\'assignation:', error);
      
//       // Message d'erreur plus informatif
//       const errorMessage = error.response?.data?.error || 
//                           error.message || 
//                           'Erreur lors de l\'assignation de l\'enseignant';
      
//       alert(`Erreur: ${errorMessage}\nVoir la console pour plus de détails.`);
//     } finally {
//       setAssigning(false);
//     }
//   }, [selectedTeacher, getStudentsWithoutTeacher, studentsData, fetchStages]);

//   /* ================= DATAGRID ================= */

//   const rows = (data?.results || []).map(s => ({ 
//     ...s, 
//     id: s.id, // ID du stage pour DataGrid
//     idEtdData: s.idEtdData // ID de l'étudiant pour l'assignation
//   }));

//   const columns: GridColDef<Stage>[] = useMemo(() => [
//     {
//       field: 'etudiant',
//       headerName: 'Étudiant',
//       flex: 1.5,
//       filterable: true,
//       renderCell: p => {
//         const isSelected = selectedStudents.has(p.row.idEtdData);
//         const hasTeacher = p.row.enseignant && p.row.enseignant.trim() !== '';
        
//         return (
//           <div className="flex items-center gap-2">
//             <button
//   onClick={(e) => {
//     e.stopPropagation();

//     // Vérifier si l'étudiant a déjà un enseignant
//     if (hasTeacher) return; // ❌ Ne fait rien si déjà assigné

//     // Appeler handleStudentClick avec toutes les informations
//     handleStudentClick(
//       p.row.idEtdData, 
//       p.row.etudiant, 
//       p.row.id, 
//       p.row.matricule
//     );
//   }}
//   className={`p-1 rounded transition-colors ${
//     isSelected
//       ? 'bg-blue-100 text-blue-600 hover:bg-blue-200'
//       : hasTeacher
//       ? 'bg-gray-200 text-gray-400 cursor-not-allowed' // style désactivé
//       : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
//   }`}
//   title={
//     hasTeacher
//       ? `${p.row.etudiant} a déjà un enseignant`
//       : isSelected
//       ? `Désélectionner ${p.row.etudiant}`
//       : `Sélectionner ${p.row.etudiant}`
//   }
//   disabled={hasTeacher} // ✅ bloque le clic
// >
//   {isSelected ? (
//     <CheckSquare className="w-5 h-5" />
//   ) : (
//     <Square className="w-5 h-5" />
//   )}
// </button>

            
//             <div>
//               <div className="font-medium flex items-center gap-1">
//                 {p.row.etudiant}
//                 {/* {hasTeacher && (
//                   <span className="text-xs text-green-600" title="A un enseignant">
//                     ✓
//                   </span>
//                 )} */}
//               </div>
//               <div className="text-xs text-gray-500">
//                 {p.row.matricule} (ID Étudiant: {p.row.idEtdData}, ID Stage: {p.row.id})
//               </div>
//             </div>
//           </div>
//         );
//       }
//     },
//     {
//       field: 'matricule',
//       headerName: 'Matricule',
//       flex: 1,
//       filterable: true,
//     },
//     {
//       field: 'entreprise',
//       headerName: 'Entreprise',
//       flex: 1,
//       filterable: true,
//     },
//     {
//       field: 'contact_entrprise',
//       headerName: 'Contact entreprise',
//       flex: 1,
//       filterable: true,
//     },
//     {
//       field: 'sujet_stage',
//       headerName: 'Sujet',
//       flex: 1,
//       filterable: true,
//     },
//     {
//       field: 'enseignant',
//       headerName: 'Enseignant',
//       flex: 1,
//       filterable: true,
//       renderCell: p => (
//         <div>
//           {p.row.enseignant && p.row.enseignant.trim() !== '' ? (
//             <span className="">{p.row.enseignant}</span>
//           ) : (
//             <span className="text-red-500 text-sm">Non assigné</span>
//           )}
//         </div>
//       )
//     },
//     {
//       field: 'idProgramme',
//       headerName: 'Spécialité',
//       flex: 1,
//       filterable: true,
//     },
//     {
//       field: 'statut',
//       headerName: 'Statut',
//       flex: 1,
//       filterable: true,
//       type: 'singleSelect',
//       valueOptions: ['En attente', 'En cours', 'Terminé'],
//       renderCell: p => {
//         const info = getStatusInfo(p.value);
//         const Icon = info.icon;
//         return (
//           <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs ${info.color}`}>
//             <Icon className="w-3 h-3 mr-1" />
//             {p.value}
//           </span>
//         );
//       }
//     },
//     {
//       field: 'has_convention',
//       headerName: 'Convention',
//       flex: 1,
//       filterable: true,
//       renderCell: (params) => (
//         <div className="flex items-center gap-2">
//           <span className={`text-xs ${params.value ? 'text-green-600' : 'text-red-600'}`}>
//             {params.value ? 'Existante' : 'Manquante'}
//           </span>
//           {params.value && params.row.convention_url ? (
//             <>
//               <button
//                 onClick={() => window.open(params.row.convention_url, "_blank")}
//                 className="text-xs text-blue-600 hover:underline"
//               >
//                 Voir
//               </button>
//               <button
//                 onClick={() => {
//                   setSelectedStage(params.row);
//                   setModalDocumentType('convention');
//                   setShowModal(true);
//                 }}
//                 className="text-xs text-blue-600 hover:underline"
//               >
//                 Envoyer rappel
//               </button>
//             </>
//           ) : (
//             <button
//               onClick={() => {
//                 setSelectedStage(params.row);
//                 setModalDocumentType('convention');
//                 setShowModal(true);
//               }}
//               className="text-xs text-blue-600 hover:underline"
//             >
//               Envoyer rappel
//             </button>
//           )}
//         </div>
//       )
//     },
//     {
//       field: 'has_attestation',
//       headerName: 'Attestation',
//       flex: 1,
//       filterable: true,
//       renderCell: (params) => (
//         <div className="flex items-center gap-2">
//           <span className={`text-xs ${params.value ? 'text-green-600' : 'text-red-600'}`}>
//             {params.value ? 'Existante' : 'Manquante'}
//           </span>
//           {params.value && params.row.attestation_url ? (
//             <>
//               <button
//                 onClick={() => window.open(params.row.attestation_url, "_blank")}
//                 className="text-xs text-blue-600 hover:underline"
//               >
//                 Voir
//               </button>
//               <button
//                 onClick={() => {
//                   setSelectedStage(params.row);
//                   setModalDocumentType('attestation');
//                   setShowModal(true);
//                 }}
//                 className="text-xs text-blue-600 hover:underline"
//               >
//                 Envoyer rappel
//               </button>
//             </>
//           ) : (
//             <button
//               onClick={() => {
//                 setSelectedStage(params.row);
//                 setModalDocumentType('attestation');
//                 setShowModal(true);
//               }}
//               className="text-xs text-blue-600 hover:underline"
//             >
//               Envoyer rappel
//             </button>
//           )}
//         </div>
//       )
//     },
//     {
//       field: 'actions',
//       headerName: 'Actions',
//       flex: 1,
//       sortable: false,
//       filterable: false,
//       renderCell: (p) => (
//         <div className="flex gap-1">
//           {p.row.id ? (
//             <button
//               onClick={() => handleCancelStage(p.row.id)}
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
//   ], [handleCancelStage, handleStudentClick, selectedStudents]);

//   /* ================= ACTIONS GLOBALES ================= */
  
//   const handleSelectAll = useCallback(() => {
//     if (selectedStudents.size === rows.length) {
//       setSelectedStudents(new Set());
//       setStudentsData([]);
//       console.log('Tous les étudiants désélectionnés');
//     } else {
//       // Sélectionner les idEtdData de tous les étudiants
//       const allIds = rows.map(row => row.idEtdData);
//       setSelectedStudents(new Set(allIds));
      
//       // Mettre à jour studentsData avec tous les étudiants
//       const allStudentsData = rows.map(row => ({
//         idStage: row.id,
//         idStudent: row.idEtdData,
//         studentName: row.etudiant,
//         matricule: row.matricule
//       }));
//       setStudentsData(allStudentsData);
      
//       console.log('Tous les étudiants sélectionnés:', allIds);
//     }
//   }, [rows, selectedStudents.size]);

//   const handleClearSelection = useCallback(() => {
//     setSelectedStudents(new Set());
//     setStudentsData([]);
//     console.log('Sélection effacée');
//   }, []);


//   const handleSemesterChange = (semester) => {
//     setSelectedSemester(semester);
//     setDropdownSemesterOpen(false);
//   };
//   /* ================= RENDER ================= */

//   const studentsWithoutTeacher = getStudentsWithoutTeacher();

//   // S'assurer que teachers est toujours un tableau
//   const safeTeachers = Array.isArray(teachers) ? teachers : [];


//    const handleSpecialiteChange = (specialite) => {
//     setSelectedSpecialite(specialite);
//     setDropdownSpecialiteOpen(false);
//   };
//   return (



//     <div className="min-h-screen bg-gray-50 p-6">


//       <header className="bg-white border-b border-gray-200">
//         <div className="px-6 py-4 flex justify-between items-center">
//           <div className="flex items-center gap-3">
//             <div className="w-10 h-10 bg-indigo-600 rounded-md flex items-center justify-center">
//               <BarChart3 className="w-6 h-6 text-white" />
//             </div>
//             <div>
//               <h1 className="text-xl font-semibold text-gray-900">Gestion des Stages</h1>
//               <p className="text-sm text-gray-500">Tableau de bord administratif</p>
//             </div>
//           </div>

//           <div className="flex items-center gap-4">


  



//             <div className="flex items-center gap-2 text-sm text-gray-600">
//               <Calendar className="w-4 h-4" />
//               <span> Année académique  {data.results.length >0 ? data.results[0]?.annee : '' } </span>
//             </div>

//             {/* Filtre Semestre */}
//             <div className="relative">
//               <button
//                 onClick={() => setDropdownSemesterOpen(!dropdownSemesterOpen)}
//                 className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-md hover:bg-gray-50 text-sm font-medium text-gray-700"
//               >
//                 <Filter className="w-4 h-4" />
//                 {currentSemesterLabel}
//                 <ChevronDown className={`w-4 h-4 transition-transform ${dropdownSemesterOpen ? 'rotate-180' : ''}`} />
//               </button>
//               {dropdownSemesterOpen && (
//                 <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-20">
//                   {semesterOptions.map(option => (
//                     <button
//                       key={option.value}
//                       onClick={() => handleSemesterChange(option.value)}
//                       className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 ${
//                         selectedSemester === option.value ? 'bg-indigo-50 text-indigo-700 font-medium' : 'text-gray-700'
//                       }`}
//                     >
//                       {option.label}
//                     </button>
//                   ))}
//                 </div>
//               )}
//             </div>

//             {/* Filtre Spécialité */}
//             <div className="relative">
//               <button
//                 onClick={() => setDropdownSpecialiteOpen(!dropdownSpecialiteOpen)}
//                 className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-md hover:bg-gray-50 text-sm font-medium text-gray-700"
//               >
//                 <Filter className="w-4 h-4" />
//                 {currentSpecialiteLabel}
//                 <ChevronDown className={`w-4 h-4 transition-transform ${dropdownSpecialiteOpen ? 'rotate-180' : ''}`} />
//               </button>
//               {dropdownSpecialiteOpen && (
//                 <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-20">
//                   <button
//                     onClick={() => handleSpecialiteChange('')}
//                     className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 ${
//                       selectedSpecialite === '' ? 'bg-indigo-50 text-indigo-700 font-medium' : 'text-gray-700'
//                     }`}
//                   >
//                     Toutes les spécialités
//                   </button>
//                   {specialiteOptions.map(option => (
//                     <button
//                       key={option}
//                       onClick={() => handleSpecialiteChange(option)}
//                       className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 ${
//                         selectedSpecialite === option ? 'bg-indigo-50 text-indigo-700 font-medium' : 'text-gray-700'
//                       }`}
//                     >
//                       {option}
//                     </button>
//                   ))}
//                 </div>
//               )}
//             </div>

//           </div>
//         </div>
//       </header>


//       <div className="bg-white rounded-xl shadow p-4">
        

//         {/* Boutons d'action globale */}
//         <div className="flex gap-2 mb-4 flex-wrap">
          
          
//           {selectedStudents.size > 0 && (
//             <>

              
//               {studentsWithoutTeacher.length > 0 && (
//                 <Button
//                 variant='primary'

//                   onClick={() => setTeacherModalOpen(true)}
//                   className="px-3 py-1 text-sm bg-green-600 hover:bg-green-700 text-white rounded flex items-center gap-1"
//                 >
//                   <Users className="w-4 h-4" />
//                   Assigner enseignant ({studentsWithoutTeacher.length})
//                 </Button>
//               )}
//             </>
//           )}
//         </div>

//         <Box sx={{ width: '100%', height: 650 }}>
//           <DataGrid
//             rows={rows}
//             columns={columns}
//             loading={loading}
            
//             paginationMode="server"
//             rowCount={data?.pagination?.count || 0}
//             pageSizeOptions={[5, 10, 20, 50]}
//             paginationModel={{
//               page: filters.page,
//               pageSize: filters.pageSize
//             }}
//             onPaginationModelChange={(model) => {
//               setFilters(prev => ({
//                 ...prev,
//                 page: model.page,
//                 pageSize: model.pageSize
//               }));
//             }}

//             filterMode="server"
//             filterModel={filters.filterModel}
//             onFilterModelChange={(newFilterModel) => {
//               setFilters(prev => ({
//                 ...prev,
//                 filterModel: newFilterModel,
//                 page: 0
//               }));
//             }}

//             disableRowSelectionOnClick
//             slots={{
//               toolbar: () => null
//             }}
//           />
//         </Box>
//       </div>

//       {/* Modal d'assignation d'enseignant */}
//       {teacherModalOpen && (
//         <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
//           <div className="bg-white rounded-xl p-6 w-full max-w-md">
//             <div className="flex justify-between items-center mb-4">
//               <h3 className="font-bold text-lg">Assigner un enseignant</h3>
//               <button 
//                 onClick={() => setTeacherModalOpen(false)}
//                 className="p-1 hover:bg-gray-100 rounded"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <div className="mb-6">
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Sélectionner un enseignant
//               </label>
//               {loadingTeachers ? (
//                 <div className="flex items-center justify-center p-4">
//                   <div className="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
//                   <span className="ml-2 text-gray-600">Chargement des enseignants...</span>
//                 </div>
//               ) : (
//                 <>
//                   <select
//                     value={selectedTeacher}
//                     onChange={(e) => setSelectedTeacher(e.target.value === '' ? '' : Number(e.target.value))}
//                     className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                     disabled={safeTeachers.length === 0}
//                   >
//                     <option value="">-- Choisir un enseignant --</option>
//                     {safeTeachers.map(teacher => (
//                       <option key={teacher.id} value={teacher.id}>
//                         {teacher.nom} 
//                       </option>
//                     ))}
//                   </select>
                  
//                   {safeTeachers.length === 0 && !loadingTeachers && (
//                     <p className="text-red-500 text-sm mt-1">
//                       Aucun enseignant disponible. Veuillez d'abord ajouter des enseignants.
//                     </p>
//                   )}
//                 </>
//               )}
//             </div>

//             <div className="flex gap-3">
//               <Button
//               variant='outline'
//                 onClick={() => setTeacherModalOpen(false)}
//                 className="flex-1 px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded transition-colors"
//                 disabled={assigning}
//               >
//                 Annuler
//               </Button>
//               <Button
//               variant='primary'

//                 onClick={handleAssignTeacher}
//                 disabled={assigning || !selectedTeacher || safeTeachers.length === 0 || loadingTeachers}
//                 className="flex-1 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
//               >
//                 {assigning ? (
//                   <>
//                     <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
//                     Assignation...
//                   </>
//                 ) : (
//                   <>
//                     <CheckSquare className="w-4 h-4" />
//                     Confirmer l'assignation
//                   </>
//                 )}
//               </Button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Modal rappel document */}
//       {showModal && selectedStage && modalDocumentType && (
//         <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
//           <div className="bg-white rounded-xl p-6 w-full max-w-md">
//             <div className="flex justify-between mb-4">
//               <h3 className="font-bold">Envoyer rappel {modalDocumentType}</h3>
//               <button onClick={() => setShowModal(false)}><X /></button>
//             </div>

//             <textarea
//               value={messageBody}
//               onChange={(e) => setMessageBody(e.target.value)}
//               className="w-full p-2 border border-gray-300 rounded mb-4"
//               placeholder={`Écrire le message pour le rappel de ${modalDocumentType}`}
//             />

//             <button
//               disabled={sending || messageBody.trim() === ''}
//               onClick={async () => {
//                 if (!selectedStage || !modalDocumentType) return;
//                 try {
//                   setSending(true);
//                   await apiService.sendReminderWithBody(selectedStage.id, modalDocumentType, messageBody);
//                   alert('Rappel envoyé !');
//                   setShowModal(false);
//                   setMessageBody('');
//                 } catch (e) {
//                   console.error(e);
//                   alert('Erreur lors de l\'envoi du rappel.');
//                 } finally {
//                   setSending(false);
//                 }
//               }}
//               className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded"
//             >
//               Envoyer
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }


import React, { useState, useEffect, useCallback, useMemo } from 'react';
import apiService from './apiserver';
import type { Stage, PaginatedResponse, Teacher, StudentWithStage } from './types';

import {
  FileText,
  Eye,
  CheckCircle,
  XCircle,
  AlertCircle,
  Clock,
  Bell,
  Send,
  X,
  CheckSquare,
  Square,
  User,
  Users,
  Filter,
  ChevronDown,
  Calendar,
  BarChart3
} from 'lucide-react';

import Box from '@mui/material/Box';
import { DataGrid, GridColDef, GridFilterModel } from '@mui/x-data-grid';
import { Button } from '../Etudiant/SharedUI';

/* ================= TYPES ================= */

interface FilterOptions {
  page: number;
  pageSize: number;
  filterModel: GridFilterModel;
}

/* ================= COMPONENT ================= */

export default function AdminStagaire() {
  // Initialiser data avec une structure par défaut
  const [data, setData] = useState<PaginatedResponse<Stage>>();
  const [loading, setLoading] = useState(true);
  const [modalDocumentType, setModalDocumentType] = useState<'convention' | 'attestation' | null>(null);
  const [messageBody, setMessageBody] = useState('');
  const [selectedStudents, setSelectedStudents] = useState<Set<number>>(new Set());
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [loadingTeachers, setLoadingTeachers] = useState(false);
  const [teacherModalOpen, setTeacherModalOpen] = useState(false);
  const [selectedTeacher, setSelectedTeacher] = useState<number | ''>('');
  const [assigning, setAssigning] = useState(false);
  const [selectedSemester, setSelectedSemester] = useState('');
  const [selectedSpecialite, setSelectedSpecialite] = useState('');
  const [dropdownSemesterOpen, setDropdownSemesterOpen] = useState(false);
  const [dropdownSpecialiteOpen, setDropdownSpecialiteOpen] = useState(false);
  const [studentsData, setStudentsData] = useState<StudentWithStage[]>([]);
  
  const semesterOptions = [
    { value: '', label: 'Tous les semestres' },
    { value: 'S2', label: 'Semestre 2' },
    { value: 'S4', label: 'Semestre 4' },
    { value: 'S6', label: 'Semestre 6' }
  ];

  const specialiteOptions = ['DSI', 'RSS', 'DWM'];

  const currentSemesterLabel = semesterOptions.find(opt => opt.value === selectedSemester)?.label || 'Tous les semestres';
  const currentSpecialiteLabel = selectedSpecialite || 'Toutes les spécialités';
  
  const [filters, setFilters] = useState<FilterOptions>({
    page: 0,
    pageSize: 10,
    filterModel: { items: [] }
  });

  /* ===== MODAL ===== */
  const [selectedStage, setSelectedStage] = useState<Stage | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [sending, setSending] = useState(false);

  /* ================= FETCH ================= */

  const fetchStages = useCallback(async () => {
    try {
      setLoading(true);
      
      const params: any = {
        page: filters.page + 1,
        page_size: filters.pageSize,
      };

      // Ajouter les filtres semester et speciality
      if (selectedSemester) {
        params.semester = selectedSemester;
      }
      
      if (selectedSpecialite) {
        params.speciality = selectedSpecialite;
      }

      filters.filterModel.items.forEach(filter => {
        if (filter.value !== undefined && filter.value !== '') {
          const field = filter.field;
          const value = filter.value;

          if (field === 'matricule') {
            params.matricule = value;
          } else if (field === 'idProgramme') {
            params.specialty = value;
          } else if (field === 'etudiant' || field === 'entreprise') {
            params.search = value;
          } else if (field === 'statut') {
            params.status = value;
          } else if (field === 'documents') {
            params.documentType = value;
          } else if (field === 'niveau') {
            params.niveau = value;
          }
        }
      });

      console.log('Paramètres de requête:', params);
      const res = await apiService.getInternships(params);
      console.log('Stages:', res);
      // S'assurer que res a toujours la structure attendue
      setData(res);
    } catch (e) {
      console.error('Erreur lors du chargement des stages:', e);
    } finally {
      setLoading(false);
    }
  }, [filters, selectedSemester, selectedSpecialite]);

  const fetchTeachers = useCallback(async () => {
    try {
      setLoadingTeachers(true);
      console.log('Chargement des enseignants...');
      const res = await apiService.getEnseignants();
      console.log('Réponse enseignants:', res);
      setTeachers(Array.isArray(res) ? res : []);
    } catch (error) {
      console.error('Erreur lors du chargement des enseignants:', error);
      setTeachers([]);
    } finally {
      setLoadingTeachers(false);
    }
  }, []);

  useEffect(() => {
    fetchStages();
    fetchTeachers();
  }, [fetchStages, fetchTeachers]);

  useEffect(() => {
    // Recharger les stages quand semester ou specialite change
    fetchStages();
  }, [selectedSemester, selectedSpecialite, fetchStages]);

  /* ================= HELPERS ================= */

  const getStatusInfo = (status: string) => {
    switch (status) {
      case 'En attente':
        return { icon: Clock, color: 'bg-yellow-100 text-yellow-800' };
      case 'En cours':
        return { icon: AlertCircle, color: 'bg-blue-100 text-blue-800' };
      case 'Terminé':
        return { icon: CheckCircle, color: 'bg-green-100 text-green-800' };
      default:
        return { icon: AlertCircle, color: 'bg-gray-100 text-gray-800' };
    }
  };

  /* ================= ACTIONS ================= */

  const handleCancelStage = useCallback(async (studentId: number) => {
    if (!confirm(`Êtes-vous sûr de vouloir annuler le stage ?`)) {
      return;
    }

    try {
      setLoading(true);
      await apiService.cancelStudentStage(studentId);
      alert('Stage annulé avec succès !');
      await fetchStages();
    } catch (error) {
      console.error('Erreur lors de l\'annulation du stage:', error);
      alert('Erreur lors de l\'annulation du stage.');
    } finally {
      setLoading(false);
    }
  }, [fetchStages]);

  /* ================= BOUTON ÉTUDIANT AVEC CHECKBOX ================= */
  
  const handleStudentClick = useCallback((studentId: number, studentName: string, stageId?: number, matricule?: string) => {
    console.log(`ID de l'étudiant: ${studentId}`);
    console.log(`ID du stage: ${stageId}`);
   
    
    setSelectedStudents(prev => {
      const newSet = new Set(prev);
      if (newSet.has(studentId)) {
        newSet.delete(studentId);
        
        // Retirer de studentsData
        setStudentsData(prevData => 
          prevData.filter(item => item.idStudent !== studentId)
        );
      } else {
        newSet.add(studentId);
        console.log(`Étudiant ${studentName} sélectionné`);
        
        // Ajouter à studentsData
        if (stageId && matricule) {
          setStudentsData(prevData => [
            ...prevData,
            {
              idStage: stageId,
              idStudent: studentId,
            }
          ]);
        }
      }
      
      console.log('Étudiants sélectionnés:', Array.from(newSet));
      console.log('StudentsData:', studentsData);
      return newSet;
    });
  }, [studentsData]);

  /* ================= FILTRER ÉTUDIANTS SANS ENSEIGNANT ================= */
  
  const getStudentsWithoutTeacher = useCallback(() => {
    if (!data || !data.results) return [];
    
    const selectedRows = rows.filter(row => selectedStudents.has(row.idEtdData));
    return selectedRows.filter(row => !row.enseignant || row.enseignant.trim() === '');
  }, [data, selectedStudents]);

  /* ================= ASSIGNER ENSEIGNANT ================= */

  const handleAssignTeacher = useCallback(async () => {
    if (!selectedTeacher) {
      alert('Veuillez sélectionner un enseignant');
      return;
    }

    const studentsToAssign = getStudentsWithoutTeacher();
    if (studentsToAssign.length === 0) {
      alert('Aucun étudiant sélectionné sans enseignant');
      return;
    }

    if (!confirm(`Assigner cet enseignant à ${studentsToAssign.length} étudiant(s) ?`)) {
      return;
    }

    try {
      setAssigning(true);
      
      const teacherId = Number(selectedTeacher);
      
      // Utiliser les données de studentsData pour récupérer les IDs
      const studentIds = studentsData
        .filter(student => studentsToAssign.some(s => s.idEtdData === student.idStudent))
        .map(student => student.idStudent);
      
      console.log('Assignation en masse:', {
        teacherId,
        studentIds,
        studentCount: studentIds.length,
        studentsData: studentsData.filter(s => studentIds.includes(s.idStudent))
      });
      
      // Utiliser l'API batch
      console.log('IDs envoyés à l\'API:', studentIds);
      const assignmentResult = await apiService.assignTeacherToStudent(
        studentsData, 
        teacherId
      );
      
      console.log('Résultat de l\'assignation:', assignmentResult);
      
      alert(`${studentsToAssign.length} étudiant(s) ont été assignés avec succès !`);
      
      // Fermer le modal et réinitialiser
      setTeacherModalOpen(false);
      setSelectedTeacher('');
      
      // Rafraîchir les données pour voir les changements
      await fetchStages();
      
    } catch (error: any) {
      console.error('Erreur lors de l\'assignation:', error);
      
      // Message d'erreur plus informatif
      const errorMessage = error.response?.data?.error || 
                          error.message || 
                          'Erreur lors de l\'assignation de l\'enseignant';
      
      alert(`Erreur: ${errorMessage}\nVoir la console pour plus de détails.`);
    } finally {
      setAssigning(false);
    }
  }, [selectedTeacher, getStudentsWithoutTeacher, studentsData, fetchStages]);

  /* ================= DATAGRID ================= */

  const rows = (data?.results || []).map(s => ({ 
    ...s, 
    id: s.id, // ID du stage pour DataGrid
    idEtdData: s.idEtdData // ID de l'étudiant pour l'assignation
  }));

  const columns: GridColDef<Stage>[] = useMemo(() => [
    {
      field: 'etudiant',
      headerName: 'Étudiant',
      flex: 1.5,
      filterable: true,
      renderCell: p => {
        const isSelected = selectedStudents.has(p.row.idEtdData);
        const hasTeacher = p.row.enseignant && p.row.enseignant.trim() !== '';
        
        return (
          <div className="flex items-center gap-2">
            <button
              onClick={(e) => {
                e.stopPropagation();

                // Vérifier si l'étudiant a déjà un enseignant
                if (hasTeacher) return; // ❌ Ne fait rien si déjà assigné

                // Appeler handleStudentClick avec toutes les informations
                handleStudentClick(
                  p.row.idEtdData, 
                  p.row.etudiant, 
                  p.row.id, 
                  p.row.matricule
                );
              }}
              className={`p-1 rounded transition-colors ${
                isSelected
                  ? 'bg-blue-100 text-blue-600 hover:bg-blue-200'
                  : hasTeacher
                  ? 'bg-gray-200 text-gray-400 cursor-not-allowed' // style désactivé
                  : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
              }`}
              title={
                hasTeacher
                  ? `${p.row.etudiant} a déjà un enseignant`
                  : isSelected
                  ? `Désélectionner ${p.row.etudiant}`
                  : `Sélectionner ${p.row.etudiant}`
              }
              disabled={hasTeacher} // ✅ bloque le clic
            >
              {isSelected ? (
                <CheckSquare className="w-5 h-5" />
              ) : (
                <Square className="w-5 h-5" />
              )}
            </button>

            
            <div>
              <div className="font-medium flex items-center gap-1">
                {p.row.etudiant}
              </div>
              <div className="text-xs text-gray-500">
                {p.row.matricule} (ID Étudiant: {p.row.idEtdData}, ID Stage: {p.row.id})
              </div>
            </div>
          </div>
        );
      }
    },
    {
      field: 'matricule',
      headerName: 'Matricule',
      flex: 1,
      filterable: true,
    },
    {
      field: 'entreprise',
      headerName: 'Entreprise',
      flex: 1,
      filterable: true,
    },
    {
      field: 'contact_entrprise',
      headerName: 'Contact entreprise',
      flex: 1,
      filterable: true,
    },
    {
      field: 'sujet_stage',
      headerName: 'Sujet',
      flex: 1,
      filterable: true,
    },
    {
      field: 'enseignant',
      headerName: 'Enseignant',
      flex: 1,
      filterable: true,
      renderCell: p => (
        <div>
          {p.row.enseignant && p.row.enseignant.trim() !== '' ? (
            <span className="">{p.row.enseignant}</span>
          ) : (
            <span className="text-red-500 text-sm">Non assigné</span>
          )}
        </div>
      )
    },
    {
      field: 'idProgramme',
      headerName: 'Spécialité',
      flex: 1,
      filterable: true,
    },
    {
      field: 'statut',
      headerName: 'Statut',
      flex: 1,
      filterable: true,
      type: 'singleSelect',
      valueOptions: ['En attente', 'En cours', 'Terminé'],
      renderCell: p => {
        const info = getStatusInfo(p.value);
        const Icon = info.icon;
        return (
          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs ${info.color}`}>
            <Icon className="w-3 h-3 mr-1" />
            {p.value}
          </span>
        );
      }
    },
    {
      field: 'has_convention',
      headerName: 'Convention',
      flex: 1,
      filterable: true,
      renderCell: (params) => (
        <div className="flex items-center gap-2">
          <span className={`text-xs ${params.value ? 'text-green-600' : 'text-red-600'}`}>
            {params.value ? 'Existante' : 'Manquante'}
          </span>
          {params.value && params.row.convention_url ? (
            <>
              <button
                onClick={() => window.open(params.row.convention_url, "_blank")}
                className="text-xs text-blue-600 hover:underline"
              >
                Voir
              </button>
              <button
                onClick={() => {
                  setSelectedStage(params.row);
                  setModalDocumentType('convention');
                  setShowModal(true);
                }}
                className="text-xs text-blue-600 hover:underline"
              >
                Envoyer rappel
              </button>
            </>
          ) : (
            <button
              onClick={() => {
                setSelectedStage(params.row);
                setModalDocumentType('convention');
                setShowModal(true);
              }}
              className="text-xs text-blue-600 hover:underline"
            >
              Envoyer rappel
            </button>
          )}
        </div>
      )
    },
    {
      field: 'has_attestation',
      headerName: 'Attestation',
      flex: 1,
      filterable: true,
      renderCell: (params) => (
        <div className="flex items-center gap-2">
          <span className={`text-xs ${params.value ? 'text-green-600' : 'text-red-600'}`}>
            {params.value ? 'Existante' : 'Manquante'}
          </span>
          {params.value && params.row.attestation_url ? (
            <>
              <button
                onClick={() => window.open(params.row.attestation_url, "_blank")}
                className="text-xs text-blue-600 hover:underline"
              >
                Voir
              </button>
              <button
                onClick={() => {
                  setSelectedStage(params.row);
                  setModalDocumentType('attestation');
                  setShowModal(true);
                }}
                className="text-xs text-blue-600 hover:underline"
              >
                Envoyer rappel
              </button>
            </>
          ) : (
            <button
              onClick={() => {
                setSelectedStage(params.row);
                setModalDocumentType('attestation');
                setShowModal(true);
              }}
              className="text-xs text-blue-600 hover:underline"
            >
              Envoyer rappel
            </button>
          )}
        </div>
      )
    },
    {
      field: 'actions',
      headerName: 'Actions',
      flex: 1,
      sortable: false,
      filterable: false,
      renderCell: (p) => (
        <div className="flex gap-1">
          {p.row.id ? (
            <button
              onClick={() => handleCancelStage(p.row.id)}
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
  ], [handleCancelStage, handleStudentClick, selectedStudents]);

  /* ================= ACTIONS GLOBALES ================= */
  
  const handleSelectAll = useCallback(() => {
    if (selectedStudents.size === rows.length) {
      setSelectedStudents(new Set());
      setStudentsData([]);
      console.log('Tous les étudiants désélectionnés');
    } else {
      // Sélectionner les idEtdData de tous les étudiants
      const allIds = rows.map(row => row.idEtdData);
      setSelectedStudents(new Set(allIds));
      
      // Mettre à jour studentsData avec tous les étudiants
      const allStudentsData = rows.map(row => ({
        idStage: row.id,
        idStudent: row.idEtdData,
        studentName: row.etudiant,
        matricule: row.matricule
      }));
      setStudentsData(allStudentsData);
      
      console.log('Tous les étudiants sélectionnés:', allIds);
    }
  }, [rows, selectedStudents.size]);

  const handleClearSelection = useCallback(() => {
    setSelectedStudents(new Set());
    setStudentsData([]);
    console.log('Sélection effacée');
  }, []);

  const handleSemesterChange = (semester: string) => {
    setSelectedSemester(semester);
    setDropdownSemesterOpen(false);
  };

  const handleSpecialiteChange = (specialite: string) => {
    console.log(specialite);
    setSelectedSpecialite(specialite);
    setDropdownSpecialiteOpen(false);
  };

  /* ================= RENDER ================= */

  const studentsWithoutTeacher = getStudentsWithoutTeacher();
  const safeTeachers = Array.isArray(teachers) ? teachers : [];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <header className="bg-white border-b border-gray-200">
        <div className="px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-md flex items-center justify-center">
              {/* <BarChart3 className="w-6 h-6 text-white" /> */}
            </div>
            <div>
              <h1 className="text-xl font-semibold text-gray-900">Gestion des Stagaire</h1>
              <p className="text-sm text-gray-500">Tableau de bord administratif</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Calendar className="w-4 h-4" />
              {/* Correction ici : vérifier data.results avant d'y accéder */}
              <span>Année académique {data?.results?.length > 0 ? data.results[0]?.annee : ''}</span>
            </div>

            {/* Filtre Semestre */}
            <div className="relative">
              <button
                onClick={() => setDropdownSemesterOpen(!dropdownSemesterOpen)}
                className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-md hover:bg-gray-50 text-sm font-medium text-gray-700"
              >
                <Filter className="w-4 h-4" />
                {currentSemesterLabel}
                <ChevronDown className={`w-4 h-4 transition-transform ${dropdownSemesterOpen ? 'rotate-180' : ''}`} />
              </button>
              {dropdownSemesterOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-20">
                  {semesterOptions.map(option => (
                    <button
                      key={option.value}
                      onClick={() => handleSemesterChange(option.value)}
                      className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 ${
                        selectedSemester === option.value ? 'bg-indigo-50 text-indigo-700 font-medium' : 'text-gray-700'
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
                className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-md hover:bg-gray-50 text-sm font-medium text-gray-700"
              >
                <Filter className="w-4 h-4" />
                {currentSpecialiteLabel}
                <ChevronDown className={`w-4 h-4 transition-transform ${dropdownSpecialiteOpen ? 'rotate-180' : ''}`} />
              </button>
              {dropdownSpecialiteOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-20">
                  <button
                    onClick={() => handleSpecialiteChange('')}
                    className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 ${
                      selectedSpecialite === '' ? 'bg-indigo-50 text-indigo-700 font-medium' : 'text-gray-700'
                    }`}
                  >
                    Toutes les spécialités
                  </button>
                  {specialiteOptions.map(option => (
                    <button
                      key={option}
                      onClick={() => handleSpecialiteChange(option)}
                      className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 ${
                        selectedSpecialite === option ? 'bg-indigo-50 text-indigo-700 font-medium' : 'text-gray-700'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="bg-white rounded-xl shadow p-4">
        {/* Boutons d'action globale */}
        <div className="flex gap-2 mb-4 flex-wrap">
          {selectedStudents.size > 0 && (
            <>
              {studentsWithoutTeacher.length > 0 && (
                <Button
                  variant='primary'
                  onClick={() => setTeacherModalOpen(true)}
                  className="px-3 py-1 text-sm bg-green-600 hover:bg-green-700 text-white rounded flex items-center gap-1"
                >
                  <Users className="w-4 h-4" />
                  Assigner enseignant ({studentsWithoutTeacher.length})
                </Button>
              )}
            </>
          )}
        </div>

        <Box sx={{ width: '100%', height: 650 }}>
          <DataGrid
            rows={rows}
            columns={columns}
            loading={loading}
            paginationMode="server"
            rowCount={data?.pagination?.count || 0}
            pageSizeOptions={[5, 10, 20, 50]}
            paginationModel={{
              page: filters.page,
              pageSize: filters.pageSize
            }}
            onPaginationModelChange={(model) => {
              setFilters(prev => ({
                ...prev,
                page: model.page,
                pageSize: model.pageSize
              }));
            }}
            filterMode="server"
            filterModel={filters.filterModel}
            onFilterModelChange={(newFilterModel) => {
              setFilters(prev => ({
                ...prev,
                filterModel: newFilterModel,
                page: 0
              }));
            }}
            disableRowSelectionOnClick
            slots={{
              toolbar: () => null
            }}
          />
        </Box>
      </div>

      {/* Modal d'assignation d'enseignant */}
      {teacherModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-lg">Assigner un enseignant</h3>
              <button 
                onClick={() => setTeacherModalOpen(false)}
                className="p-1 hover:bg-gray-100 rounded"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Sélectionner un enseignant
              </label>
              {loadingTeachers ? (
                <div className="flex items-center justify-center p-4">
                  <div className="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                  <span className="ml-2 text-gray-600">Chargement des enseignants...</span>
                </div>
              ) : (
                <>
                  <select
                    value={selectedTeacher}
                    onChange={(e) => setSelectedTeacher(e.target.value === '' ? '' : Number(e.target.value))}
                    className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    disabled={safeTeachers.length === 0}
                  >
                    <option value="">-- Choisir un enseignant --</option>
                    {safeTeachers.map(teacher => (
                      <option key={teacher.id} value={teacher.id}>
                        {teacher.nom} 
                      </option>
                    ))}
                  </select>
                  
                  {safeTeachers.length === 0 && !loadingTeachers && (
                    <p className="text-red-500 text-sm mt-1">
                      Aucun enseignant disponible. Veuillez d'abord ajouter des enseignants.
                    </p>
                  )}
                </>
              )}
            </div>

            <div className="flex gap-3">
              <Button
                variant='outline'
                onClick={() => setTeacherModalOpen(false)}
                className="flex-1 px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded transition-colors"
                disabled={assigning}
              >
                Annuler
              </Button>
              <Button
                variant='primary'
                onClick={handleAssignTeacher}
                disabled={assigning || !selectedTeacher || safeTeachers.length === 0 || loadingTeachers}
                className="flex-1 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {assigning ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Assignation...
                  </>
                ) : (
                  <>
                    <CheckSquare className="w-4 h-4" />
                    Confirmer l'assignation
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Modal rappel document */}
      {showModal && selectedStage && modalDocumentType && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md">
            <div className="flex justify-between mb-4">
              <h3 className="font-bold">Envoyer rappel {modalDocumentType}</h3>
              <button onClick={() => setShowModal(false)}><X /></button>
            </div>

            <textarea
              value={messageBody}
              onChange={(e) => setMessageBody(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded mb-4"
              placeholder={`Écrire le message pour le rappel de ${modalDocumentType}`}
            />

            <button
              disabled={sending || messageBody.trim() === ''}
              onClick={async () => {
                if (!selectedStage || !modalDocumentType) return;
                try {
                  setSending(true);
                  await apiService.sendReminderWithBody(selectedStage.id, modalDocumentType, messageBody);
                  alert('Rappel envoyé !');
                  setShowModal(false);
                  setMessageBody('');
                } catch (e) {
                  console.error(e);
                  alert('Erreur lors de l\'envoi du rappel.');
                } finally {
                  setSending(false);
                }
              }}
              className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded"
            >
              Envoyer
            </button>
          </div>
        </div>
      )}
    </div>
  );
}