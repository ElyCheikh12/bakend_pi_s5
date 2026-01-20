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
//   Send,
//   X,
//   CheckSquare,
//   Square,
//   User,
//   Users,
//   Filter,
//   ChevronDown,
//   Calendar,
//   Building,
//   BookOpen,
//   Mail,
//   ExternalLink,
//   AlertTriangle,
//   Award,
//   Search,
//   Download,
//   RefreshCw
// } from 'lucide-react';
// import Box from '@mui/material/Box';
// import { DataGrid, GridColDef, GridFilterModel } from '@mui/x-data-grid';
// import { Button } from '../Etudiant/SharedUI';
// import Modal from '@mui/material/Modal';

// /* ================= TYPES ================= */
// interface FilterOptions {
//   page: number;
//   pageSize: number;
//   filterModel: GridFilterModel;
// }

// interface ActionButtonsProps {
//   onRefresh: () => void;
//   onExport: () => void;
//   disabled?: boolean;
// }

// /* ================= COMPONENT ================= */
// export default function AdminStagiaires() {
//   // États principaux
//   const [data, setData] = useState<PaginatedResponse<Stage>>();
//   const [loading, setLoading] = useState(true);
//   const [loadingTeachers, setLoadingTeachers] = useState(false);
  
//   // États de sélection
//   const [selectedStudents, setSelectedStudents] = useState<Set<number>>(new Set());
//   const [selectedTeacher, setSelectedTeacher] = useState<number | ''>('');
//   const [selectedSemester, setSelectedSemester] = useState('');
//   const [selectedSpecialite, setSelectedSpecialite] = useState('');
  
//   // États modaux
//   const [modalDocumentType, setModalDocumentType] = useState<'convention' | 'attestation' | null>(null);
//   const [teacherModalOpen, setTeacherModalOpen] = useState(false);
//   const [detailsModalOpen, setDetailsModalOpen] = useState(false);
//   const [showReminderModal, setShowReminderModal] = useState(false);
  
//   // États des données
//   const [teachers, setTeachers] = useState<Teacher[]>([]);
//   const [studentsData, setStudentsData] = useState<StudentWithStage[]>([]);
//   const [selectedStage, setSelectedStage] = useState<Stage | null>(null);
//   const [selectedStageForModal, setSelectedStageForModal] = useState<Stage | null>(null);
  
//   // États UI
//   const [messageBody, setMessageBody] = useState('');
//   const [assigning, setAssigning] = useState(false);
//   const [sending, setSending] = useState(false);
//   const [dropdownSemesterOpen, setDropdownSemesterOpen] = useState(false);
//   const [dropdownSpecialiteOpen, setDropdownSpecialiteOpen] = useState(false);
//   const [searchTerm, setSearchTerm] = useState('');
  
//   // Filtres
//   const [filters, setFilters] = useState<FilterOptions>({
//     page: 0,
//     pageSize: 10,
//     filterModel: { items: [] }
//   });

//   /* ================= CONSTANTS ================= */
//   const semesterOptions = [
//     { value: '', label: 'Tous les semestres' },
//     { value: 'S2', label: 'Semestre 2' },
//     { value: 'S4', label: 'Semestre 4' },
//     { value: 'S6', label: 'Semestre 6' }
//   ];

//   const specialiteOptions = [
//     { value: '', label: 'Toutes les spécialités' },
//     { value: 'DSI', label: 'DSI' },
//     { value: 'RSS', label: 'RSS' },
//     { value: 'DWM', label: 'DWM' }
//   ];

//   const currentSemesterLabel = semesterOptions.find(opt => opt.value === selectedSemester)?.label || 'Tous les semestres';
//   const currentSpecialiteLabel = specialiteOptions.find(opt => opt.value === selectedSpecialite)?.label || 'Toutes les spécialités';

//   /* ================= FETCH FUNCTIONS ================= */
//   const fetchStages = useCallback(async () => {
//     try {
//       setLoading(true);
      
//       const params: any = {
//         page: filters.page + 1,
//         page_size: filters.pageSize,
//       };

//       // Filtres de base
//       if (selectedSemester) params.semester = selectedSemester;
//       if (selectedSpecialite) params.speciality = selectedSpecialite;
//       if (searchTerm) params.search = searchTerm;

//       // Filtres DataGrid
//       filters.filterModel.items.forEach(filter => {
//         if (filter.value !== undefined && filter.value !== '') {
//           const fieldMap: Record<string, string> = {
//             'matricule': 'matricule',
//             'idProgramme': 'specialty',
//             'statut': 'status',
//             'documents': 'documentType',
//             'niveau': 'niveau'
//           };
          
//           if (fieldMap[filter.field]) {
//             params[fieldMap[filter.field]] = filter.value;
//           }
//         }
//       });

//       const res = await apiService.getInternships(params);
//       setData(res);
//     } catch (error) {
//       console.error('Erreur lors du chargement des stages:', error);
//       alert('Impossible de charger les données. Veuillez réessayer.');
//     } finally {
//       setLoading(false);
//     }
//   }, [filters, selectedSemester, selectedSpecialite, searchTerm]);

//   const fetchTeachers = useCallback(async () => {
//     try {
//       setLoadingTeachers(true);
//       const res = await apiService.getEnseignants();
//       setTeachers(Array.isArray(res) ? res : []);
//     } catch (error) {
//       console.error('Erreur lors du chargement des enseignants:', error);
//       setTeachers([]);
//     } finally {
//       setLoadingTeachers(false);
//     }
//   }, []);

//   /* ================= EFFECTS ================= */
//   useEffect(() => {
//     fetchStages();
//     fetchTeachers();
//   }, [fetchStages, fetchTeachers]);

//   /* ================= HELPERS ================= */
//   const getStatusInfo = (status: string) => {
//     const statusMap: Record<string, { icon: any, color: string, label: string }> = {
//       'En attente': { 
//         icon: Clock, 
//         color: 'bg-yellow-50 text-yellow-700 border-yellow-200',
//         label: 'En attente'
//       },
//       'En cours': { 
//         icon: AlertCircle, 
//         color: 'bg-blue-50 text-blue-700 border-blue-200',
//         label: 'En cours'
//       },
//       'Terminé': { 
//         icon: CheckCircle, 
//         color: 'bg-green-50 text-green-700 border-green-200',
//         label: 'Terminé'
//       },
//       'Annulé': { 
//         icon: XCircle, 
//         color: 'bg-red-50 text-red-700 border-red-200',
//         label: 'Annulé'
//       }
//     };
    
//     return statusMap[status] || { 
//       icon: AlertCircle, 
//       color: 'bg-gray-50 text-gray-700 border-gray-200',
//       label: status 
//     };
//   };

//   /* ================= ACTIONS ================= */
//   const handleCancelStage = useCallback(async (stageId: number, studentName: string) => {
//     if (!confirm(`Êtes-vous sûr de vouloir annuler le stage de ${studentName} ? Cette action est irréversible.`)) {
//       return;
//     }

//     try {
//       setLoading(true);
//       await apiService.cancelStudentStage(stageId);
//       alert('Stage annulé avec succès !');
//       await fetchStages();
//     } catch (error) {
//       console.error('Erreur lors de l\'annulation du stage:', error);
//       alert('Erreur lors de l\'annulation du stage.');
//     } finally {
//       setLoading(false);
//     }
//   }, [fetchStages]);

//   const handleExportData = () => {
//     // Logique d'export
//     alert('Export des données (fonctionnalité à implémenter)');
//   };

//   /* ================= MODAL HANDLERS ================= */
//   const openDetailsModal = useCallback((stage: Stage) => {
//     setSelectedStageForModal(stage);
//     setDetailsModalOpen(true);
//   }, []);

//   const closeDetailsModal = useCallback(() => {
//     setDetailsModalOpen(false);
//     setSelectedStageForModal(null);
//   }, []);

//   /* ================= SELECTION HANDLERS ================= */
//   const handleStudentClick = useCallback((studentId: number, studentName: string, stageId?: number, matricule?: string) => {
//     setSelectedStudents(prev => {
//       const newSet = new Set(prev);
//       if (newSet.has(studentId)) {
//         newSet.delete(studentId);
//         setStudentsData(prevData => 
//           prevData.filter(item => item.idStudent !== studentId)
//         );
//       } else {
//         newSet.add(studentId);
//         if (stageId && matricule) {
//           setStudentsData(prevData => [
//             ...prevData,
//             { idStage: stageId, idStudent: studentId }
//           ]);
//         }
//       }
//       return newSet;
//     });
//   }, []);

//   const getStudentsWithoutTeacher = useCallback(() => {
//     if (!data || !data.results) return [];
    
//     const rowsWithId = rows.map(row => ({ ...row, idEtdData: row.idEtdData }));
//     const selectedRows = rowsWithId.filter(row => selectedStudents.has(row.idEtdData));
//     return selectedRows.filter(row => !row.enseignant || row.enseignant.trim() === '');
//   }, [data, selectedStudents]);

//   const handleSelectAll = useCallback(() => {
//     if (selectedStudents.size === rows.length) {
//       setSelectedStudents(new Set());
//       setStudentsData([]);
//     } else {
//       const allIds = rows.map(row => row.idEtdData);
//       setSelectedStudents(new Set(allIds));
      
//       const allStudentsData = rows.map(row => ({
//         idStage: row.id,
//         idStudent: row.idEtdData,
//         studentName: row.etudiant,
//         matricule: row.matricule
//       }));
//       setStudentsData(allStudentsData);
//     }
//   }, [ selectedStudents.size]);

//   const handleClearSelection = useCallback(() => {
//     setSelectedStudents(new Set());
//     setStudentsData([]);
//   }, []);

//   /* ================= TEACHER ASSIGNMENT ================= */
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
      
//       const studentIds = studentsData
//         .filter(student => studentsToAssign.some(s => s.idEtdData === student.idStudent))
//         .map(student => student.idStudent);
      
//       await apiService.assignTeacherToStudent(studentsData, teacherId);
      
//       alert(`${studentsToAssign.length} étudiant(s) assigné(s) avec succès !`);
//       setTeacherModalOpen(false);
//       setSelectedTeacher('');
//       await fetchStages();
      
//     } catch (error: any) {
//       console.error('Erreur lors de l\'assignation:', error);
//       const errorMessage = error.response?.data?.error || 
//                           error.message || 
//                           'Erreur lors de l\'assignation de l\'enseignant';
//       alert(`Erreur: ${errorMessage}`);
//     } finally {
//       setAssigning(false);
//     }
//   }, [selectedTeacher, getStudentsWithoutTeacher, studentsData, fetchStages]);

//   /* ================= DATAGRID CONFIGURATION ================= */
//   const rows = useMemo(() => (data?.results || []).map(s => ({ 
//     ...s, 
//     id: s.id,
//     idEtdData: s.idEtdData
//   })), [data]);

//   const columns: GridColDef<Stage>[] = useMemo(() => [
//     {
//       field: 'selection',
//       headerName: 'Sélection',
//       flex:1,
//       width: 80,
//       sortable: false,
//       filterable: false,
//       renderCell: (params) => {
//         const isSelected = selectedStudents.has(params.row.idEtdData);
//         const hasTeacher = params.row.enseignant && params.row.enseignant.trim() !== '';
        
//         return (
//           <button
//             onClick={(e) => {
//               e.stopPropagation();
//               if (hasTeacher) return;
//               handleStudentClick(
//                 params.row.idEtdData, 
//                 params.row.etudiant, 
//                 params.row.id, 
//                 params.row.matricule
//               );
//             }}
//             className={`p-2 rounded transition-all ${
//               isSelected
//                 ? 'bg-blue-100 text-blue-600 hover:bg-blue-200'
//                 : hasTeacher
//                 ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
//                 : 'bg-gray-100 text-gray-600 hover:bg-gray-200 hover:text-gray-800'
//             }`}
//             disabled={hasTeacher}
//             title={hasTeacher ? "Déjà assigné à un enseignant" : "Sélectionner"}
//           >
//             {isSelected ? (
//               <CheckSquare className="w-5 h-5" />
//             ) : (
//               <Square className="w-5 h-5" />
//             )}
//           </button>
//         );
//       }
//     },
//     {
//       field: 'matricule',
//       headerName: 'Matricule',
//       width: 120,
//       filterable: true,
//        flex:1,
//     },
//     {
//       field: 'etudiant',
//       headerName: 'Étudiant',
//       width: 200,
//       filterable: true,
//        flex:1,
//     },
//     {
//       field: 'enseignant',
//       headerName: 'Encadrant',
//       width: 180,
//        flex:1,
//       filterable: true,
//       renderCell: (params) => (
//         <div className="flex items-center gap-2">
//           {params.row.enseignant && params.row.enseignant.trim() !== '' ? (
//             <>
//               <span className="text-gray-700">{params.row.enseignant}</span>
//             </>
//           ) : (
//             <div className="flex items-center gap-1 text-amber-600 bg-amber-50 px-2 py-1 rounded">
//               <AlertTriangle className="w-3 h-3" />
//               <span className="text-xs font-medium">À assigner</span>
//             </div>
//           )}
//         </div>
//       )
//     },
//     {
//       field: 'statut',
//       headerName: 'Statut',
//        flex:1,
//       width: 130,
//       filterable: true,
//       type: 'singleSelect',
//       valueOptions: ['En attente', 'En cours', 'Terminé', 'Annulé'],
//       renderCell: (params) => {
//         const info = getStatusInfo(params.value);
//         const Icon = info.icon;
//         return (
//           <div className={`inline-flex items-center px-3 py-1 rounded-full border ${info.color}`}>
//             <Icon className="w-3 h-3 mr-2" />
//             <span className="text-sm font-medium">{info.label}</span>
//           </div>
//         );
//       }
//     },
//     {
//       field: 'attestation',
//        flex:1,
//       headerName: 'Attestation',
//       width: 120,
//       renderCell: (params) => (
//         <div className="flex justify-center">
//           <button 
//             onClick={() => {
//               if (params.row.has_attestation && params.row.attestation_url) {
//                 window.open(params.row.attestation_url, "_blank");
//               }
//             }}
//             className={`p-2 rounded transition-colors ${params.row.has_attestation 
//               ? 'bg-green-100 text-green-700 hover:bg-green-200 cursor-pointer' 
//               : 'bg-gray-100 text-gray-400 cursor-default'}`}
//             title={params.row.has_attestation ? "Voir l'attestation" : "Attestation non disponible"}
//             disabled={!params.row.has_attestation}
//           >
//             <FileText className="w-4 h-4" />
//           </button>
//         </div>
//       )
//     },
//     {
//       field: 'convention',
//        flex:1,
//       headerName: 'Convention',
//       width: 120,
//       renderCell: (params) => (
//         <div className="flex justify-center">
//           <button 
//             onClick={() => {
//               if (params.row.has_convention && params.row.convention_url) {
//                 window.open(params.row.convention_url, "_blank");
//               }
//             }}
//             className={`p-2 rounded transition-colors ${params.row.has_convention 
//               ? 'bg-green-100 text-green-700 hover:bg-green-200 cursor-pointer' 
//               : 'bg-gray-100 text-gray-400 cursor-default'}`}
//             title={params.row.has_convention ? "Voir la convention" : "Convention non disponible"}
//             disabled={!params.row.has_convention}
//           >
//             <FileText className="w-4 h-4" />
//           </button>
//         </div>
//       )
//     },
//     {
//       field: 'actions',
//       headerName: 'Actions',
//       width: 300,
//        flex:4,
//       sortable: false,
//       filterable: false,
//       renderCell: (params) => (
//         <div className="flex flex-wrap gap-2">
//           <button
//             onClick={() => openDetailsModal(params.row)}
//             className="px-3 py-1.5 bg-blue-50 text-blue-700 hover:bg-blue-100 rounded text-xs font-medium transition-colors flex items-center gap-1"
//             title="Voir les détails"
//           >
//             <Eye className="w-3 h-3" />
//             Détails
//           </button>
//           <button
//             onClick={() => {
//               setSelectedStage(params.row);
//               setModalDocumentType('attestation');
//               setShowReminderModal(true);
//             }}
//             className="px-3 py-1.5 bg-amber-50 text-amber-700 hover:bg-amber-100 rounded text-xs font-medium transition-colors flex items-center gap-1"
//             title="Envoyer un rappel pour l'attestation"
//           >
//             <Send className="w-3 h-3" />
//             Attestation
//           </button>
//           <button
//             onClick={() => {
//               setSelectedStage(params.row);
//               setModalDocumentType('convention');
//               setShowReminderModal(true);
//             }}
//             className="px-3 py-1.5 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 rounded text-xs font-medium transition-colors flex items-center gap-1"
//             title="Envoyer un rappel pour la convention"
//           >
//             <Send className="w-3 h-3" />
//             Convention
//           </button>
//           <button
//             onClick={() => handleCancelStage(params.row.id, params.row.etudiant)}
//             className="px-3 py-1.5 bg-red-50 text-red-700 hover:bg-red-100 rounded text-xs font-medium transition-colors flex items-center gap-1"
//             title="Annuler le stage"
//           >
//             <X className="w-3 h-3" />
//             Annuler
//           </button>
//         </div>
//       )
//     }
//   ], [openDetailsModal, handleCancelStage, handleStudentClick, selectedStudents]);

//   /* ================= ACTION BUTTONS COMPONENT ================= */
//   const ActionButtons: React.FC<ActionButtonsProps> = ({ onRefresh, onExport, disabled }) => (
//     <div className="flex gap-2">
//       <button
//         onClick={onRefresh}
//         disabled={disabled}
//         className="px-3 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 text-sm font-medium"
//       >
//         <RefreshCw className="w-4 h-4" />
//         Actualiser
//       </button>
//       <button
//         onClick={onExport}
//         className="px-3 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2 text-sm font-medium"
//       >
//         <Download className="w-4 h-4" />
//         Exporter
//       </button>
//     </div>
//   );

//   /* ================= FILTER DROPDOWN COMPONENT ================= */
//   const FilterDropdown: React.FC<{
//     label: string;
//     value: string;
//     options: Array<{ value: string, label: string }>;
//     isOpen: boolean;
//     onToggle: () => void;
//     onChange: (value: string) => void;
//   }> = ({ label, value, options, isOpen, onToggle, onChange }) => (
//     <div className="relative">
//       <button
//         onClick={onToggle}
//         className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 text-sm font-medium text-gray-700 transition-colors"
//       >
//         <Filter className="w-4 h-4" />
//         <span>{label}</span>
//         <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
//       </button>
//       {isOpen && (
//         <div className="absolute left-0 mt-2 w-56 bg-white border border-gray-200 rounded-lg shadow-lg z-20">
//           {options.map(option => (
//             <button
//               key={option.value}
//               onClick={() => onChange(option.value)}
//               className={`w-full text-left px-4 py-3 text-sm hover:bg-gray-50 border-b border-gray-100 last:border-b-0 ${
//                 value === option.value ? 'bg-blue-50 text-blue-700 font-semibold' : 'text-gray-700'
//               }`}
//             >
//               <div className="flex items-center gap-2">
//                 {value === option.value && <CheckSquare className="w-3.5 h-3.5" />}
//                 <span>{option.label}</span>
//               </div>
//             </button>
//           ))}
//         </div>
//       )}
//     </div>
//   );

//   /* ================= MAIN RENDER ================= */
//   return (
//     <div className="min-h-screen bg-gray-50 p-6">
//       {/* Header Principal */}
//       <div className="mb-6">
//         <div className="flex justify-between items-start mb-4">
//           <div>
//             <h1 className="text-2xl font-bold text-gray-900">Gestion des Stagiaires</h1>
//             <p className="text-gray-600 mt-1">Administration et suivi des stages étudiants</p>
//           </div>
//           <ActionButtons onRefresh={fetchStages} onExport={handleExportData} disabled={loading} />
//         </div>

//         {/* Barre de recherche et filtres */}
//         <div className="bg-white rounded-xl shadow-sm p-4 mb-4">
//           <div className="flex flex-col lg:flex-row gap-4">
//             {/* Barre de recherche */}
//             <div className="flex-1">
//               <div className="relative">
               
               
//               </div>
//             </div>

//             {/* Filtres */}
//             <div className="flex flex-wrap gap-2">
//               <FilterDropdown
//                 label={currentSemesterLabel}
//                 value={selectedSemester}
//                 options={semesterOptions}
//                 isOpen={dropdownSemesterOpen}
//                 onToggle={() => setDropdownSemesterOpen(!dropdownSemesterOpen)}
//                 onChange={(value) => {
//                   setSelectedSemester(value);
//                   setDropdownSemesterOpen(false);
//                 }}
//               />
              
//               <FilterDropdown
//                 label={currentSpecialiteLabel}
//                 value={selectedSpecialite}
//                 options={specialiteOptions}
//                 isOpen={dropdownSpecialiteOpen}
//                 onToggle={() => setDropdownSpecialiteOpen(!dropdownSpecialiteOpen)}
//                 onChange={(value) => {
//                   setSelectedSpecialite(value);
//                   setDropdownSpecialiteOpen(false);
//                 }}
//               />
//             </div>
//           </div>
//         </div>

//         {/* Actions de sélection */}
//         {selectedStudents.size > 0 && (
//           <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-4">
//             <div className="flex flex-wrap items-center justify-between gap-4">
//               <div className="flex items-center gap-3">
//                 <div className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full font-medium">
//                   {selectedStudents.size} étudiant(s) sélectionné(s)
//                 </div>
//                 <div className="text-sm text-blue-700">
//                   {getStudentsWithoutTeacher().length} sans enseignant
//                 </div>
//               </div>
              
//               <div className="flex gap-2">
//                 <button
//                   onClick={handleSelectAll}
//                   className="px-3 py-1.5 text-sm bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 flex items-center gap-2"
//                 >
//                   {selectedStudents.size === rows.length ? (
//                     <>
//                       <Square className="w-4 h-4" />
//                       Tout désélectionner
//                     </>
//                   ) : (
//                     <>
//                       <CheckSquare className="w-4 h-4" />
//                       Tout sélectionner
//                     </>
//                   )}
//                 </button>
                
//                 {getStudentsWithoutTeacher().length > 0 && (
//                   <button
//                     onClick={() => setTeacherModalOpen(true)}
//                     className="px-4 py-1.5 text-sm bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center gap-2"
//                   >
//                     <Users className="w-4 h-4" />
//                     Assigner enseignant ({getStudentsWithoutTeacher().length})
//                   </button>
//                 )}
                
//                 <button
//                   onClick={handleClearSelection}
//                   className="px-3 py-1.5 text-sm bg-gray-600 text-white rounded-lg hover:bg-gray-700 flex items-center gap-2"
//                 >
//                   <X className="w-4 h-4" />
//                   Effacer
//                 </button>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>

//       {/* Tableau principal */}
//       <div className="bg-white rounded-xl shadow-sm overflow-hidden">
//         <Box sx={{ width: '100%', height: 600 }}>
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
//             sx={{
//               '& .MuiDataGrid-row:hover': {
//                 backgroundColor: '#f8fafc',
//               },
//               '& .MuiDataGrid-cell': {
//                 borderBottom: '1px solid #f1f5f9',
//               },
//               '& .MuiDataGrid-columnHeaders': {
//                 backgroundColor: '#f8fafc',
//                 borderBottom: '2px solid #e2e8f0',
//               },
//               '& .MuiDataGrid-columnHeaderTitle': {
//                 fontWeight: 600,
//               }
//             }}
//           />
//         </Box>
//       </div>

//       {/* Modal Détails du Stage */}
//       {selectedStageForModal && (
//         <Modal open={detailsModalOpen} onClose={closeDetailsModal}>
//           <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-2xl shadow-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
//             <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
//               <div>
//                 <h2 className="text-xl font-bold text-gray-900">Détails du Stage</h2>
//                 <p className="text-gray-600 text-sm">{selectedStageForModal.etudiant} • {selectedStageForModal.matricule}</p>
//               </div>
//               <button onClick={closeDetailsModal} className="p-2 hover:bg-gray-100 rounded-lg">
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
            
//             {/* Contenu du modal */}
//             <div className="p-6">
//               <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
//                 {/* Étudiant */}
//                 <div className="bg-gray-50 rounded-xl p-5">
//                   <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
//                     <User className="w-5 h-5 text-blue-500" />
//                     Informations de l'Étudiant
//                   </h3>
//                   <div className="space-y-3">
//                     <div>
//                       <p className="text-sm text-gray-500 mb-1">Nom complet</p>
//                       <p className="font-medium">{selectedStageForModal.etudiant}</p>
//                     </div>
//                     <div>
//                       <p className="text-sm text-gray-500 mb-1">Spécialité</p>
//                       <div className="flex items-center gap-2">
//                         <BookOpen className="w-4 h-4 text-gray-400" />
//                         <span className="font-medium">{selectedStageForModal.idProgramme}</span>
//                       </div>
//                     </div>
//                   </div>
//                 </div>

//                 {/* Enseignant */}
//                 <div className="bg-gray-50 rounded-xl p-5">
//                   <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
//                     <User className="w-5 h-5 text-purple-500" />
//                     Enseignant Assigné
//                   </h3>
//                   <div className="space-y-4">
//                     {selectedStageForModal.enseignant ? (
//                       <div>
//                         <p className="text-sm text-gray-500 mb-1">Nom de l'enseignant</p>
//                         <p className="font-medium">{selectedStageForModal.enseignant}</p>
//                       </div>
//                     ) : (
//                       <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
//                         <div className="flex items-center gap-2">
//                           <AlertTriangle className="w-5 h-5 text-yellow-600" />
//                           <p className="font-medium text-yellow-800">Aucun enseignant assigné</p>
//                         </div>
//                       </div>
//                     )}
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </Modal>
//       )}

//       {/* Modal Assignation Enseignant */}
//       {teacherModalOpen && (
//         <Modal open={teacherModalOpen} onClose={() => setTeacherModalOpen(false)}>
//           <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-2xl p-6 w-full max-w-md">
//             <div className="flex justify-between items-center mb-6">
//               <h3 className="text-lg font-bold text-gray-900">Assigner un Enseignant</h3>
//               <button onClick={() => setTeacherModalOpen(false)} className="p-1 hover:bg-gray-100 rounded">
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <div className="mb-6">
//               <div className="bg-blue-50 p-4 rounded-lg mb-4">
//                 <p className="text-sm text-blue-800">
//                   <strong>{selectedStudents.size}</strong> étudiant(s) sélectionné(s)
//                   <br />
//                   <strong>{getStudentsWithoutTeacher().length}</strong> sans enseignant
//                 </p>
//               </div>

//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Enseignant
//               </label>
              
//               {loadingTeachers ? (
//                 <div className="flex items-center justify-center p-4">
//                   <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-500"></div>
//                 </div>
//               ) : (
//                 <select
//                   value={selectedTeacher}
//                   onChange={(e) => setSelectedTeacher(e.target.value === '' ? '' : Number(e.target.value))}
//                   className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                 >
//                   <option value="">-- Sélectionner un enseignant --</option>
//                   {teachers.map(teacher => (
//                     <option key={teacher.id} value={teacher.id}>
//                       {teacher.nom}
//                     </option>
//                   ))}
//                 </select>
//               )}
//             </div>

//             <div className="flex gap-3">
//               <Button
//                 onClick={() => setTeacherModalOpen(false)}
//                 variant="secondary"
//                 className="flex-1"
//               >
//                 Annuler
//               </Button>
//               <Button
//                 onClick={handleAssignTeacher}
//                 disabled={!selectedTeacher || loadingTeachers}
//                 variant="primary"
//                 className="flex-1"
//               >
//                 {assigning ? 'Assignation en cours...' : 'Confirmer l\'assignation'}
//               </Button>
//             </div>
//           </div>
//         </Modal>
//       )}

//       {/* Modal Rappel */}
//       {showReminderModal && selectedStage && modalDocumentType && (
//         <Modal open={showReminderModal} onClose={() => setShowReminderModal(false)}>
//           <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-2xl p-6 w-full max-w-md">
//             <div className="flex justify-between items-center mb-6">
//               <div>
//                 <h3 className="font-bold text-lg">Envoyer un Rappel</h3>
//                 <p className="text-sm text-gray-600">
//                   {modalDocumentType === 'convention' ? 'Convention de stage' : 'Attestation de stage'}
//                 </p>
//               </div>
//               <button onClick={() => setShowReminderModal(false)} className="p-1 hover:bg-gray-100 rounded">
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <div className="mb-6">
//               <p className="text-sm text-gray-700 mb-4">
//                 Destinataire : <span className="font-medium">{selectedStage.etudiant}</span>
//               </p>
              
//               <textarea
//                 value={messageBody}
//                 onChange={(e) => setMessageBody(e.target.value)}
//                 placeholder={`Saisissez votre message de rappel pour la ${modalDocumentType}...`}
//                 className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                 rows={4}
//               />
//             </div>

//             <div className="flex gap-3">
//               <Button
//                 onClick={() => setShowReminderModal(false)}
//                 variant="secondary"
//                 className="flex-1"
//               >
//                 Annuler
//               </Button>
//               <Button
//                 onClick={async () => {
//                   try {
//                     setSending(true);
//                     await apiService.sendReminderWithBody(selectedStage.id, modalDocumentType, messageBody);
//                     alert('Rappel envoyé avec succès !');
//                     setShowReminderModal(false);
//                     setMessageBody('');
//                   } catch (error) {
//                     alert('Erreur lors de l\'envoi du rappel');
//                   } finally {
//                     setSending(false);
//                   }
//                 }}
//                 disabled={sending || !messageBody.trim()}
//                 variant="primary"
//                 className="flex-1"
//               >
//                 {sending ? 'Envoi en cours...' : 'Envoyer le rappel'}
//               </Button>
//             </div>
//           </div>
//         </Modal>
//       )}
//     </div>
//   );
// }



import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import apiService from './apiserver';
import type { Stage, PaginatedResponse, Teacher, StudentWithStage } from './types';
import {
  FileText,
  Eye,
  CheckCircle,
  XCircle,
  AlertCircle,
  Clock,
  Send,
  X,
  CheckSquare,
  Square,
  User,
  Users,
  Filter,
  ChevronDown,
  Calendar,
  Building,
  BookOpen,
  Mail,
  ExternalLink,
  AlertTriangle,
  Award,
  Search,
  Download,
  RefreshCw,
  FileCheck,
  FileX,
  Bell,
  UserPlus
} from 'lucide-react';
import Box from '@mui/material/Box';
import { DataGrid, GridColDef, GridFilterModel } from '@mui/x-data-grid';
import { Button } from '../Etudiant/SharedUI';
import Modal from '@mui/material/Modal';

/* ================= TYPES ================= */
interface FilterOptions {
  page: number;
  pageSize: number;
  filterModel: GridFilterModel;
}

interface ActionButtonsProps {
  onRefresh: () => void;
  onExport: () => void;
  disabled?: boolean;
}

/* ================= COMPONENT ================= */
export default function AdminStagiaires() {
  // États principaux
  const [data, setData] = useState<PaginatedResponse<Stage>>();
  const [loading, setLoading] = useState(true);
  const [loadingTeachers, setLoadingTeachers] = useState(false);
  
  // États de sélection
  const [selectedStudents, setSelectedStudents] = useState<Set<number>>(new Set());
  const [selectedTeacher, setSelectedTeacher] = useState<number | ''>('');
  const [selectedSemester, setSelectedSemester] = useState('');
  const [selectedSpecialite, setSelectedSpecialite] = useState('');
  
  // États modaux
  const [modalDocumentType, setModalDocumentType] = useState<'convention' | 'attestation' | null>(null);
  const [teacherModalOpen, setTeacherModalOpen] = useState(false);
  const [detailsModalOpen, setDetailsModalOpen] = useState(false);
  const [showReminderModal, setShowReminderModal] = useState(false);
  
  // États des données
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [studentsData, setStudentsData] = useState<StudentWithStage[]>([]);
  const [selectedStage, setSelectedStage] = useState<Stage | null>(null);
  const [selectedStageForModal, setSelectedStageForModal] = useState<Stage | null>(null);
  
  // États UI
  const [messageBody, setMessageBody] = useState('');
  const [assigning, setAssigning] = useState(false);
  const [sending, setSending] = useState(false);
  const [dropdownSemesterOpen, setDropdownSemesterOpen] = useState(false);
  const [dropdownSpecialiteOpen, setDropdownSpecialiteOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Filtres
  const [filters, setFilters] = useState<FilterOptions>({
    page: 0,
    pageSize: 10,
    filterModel: { items: [] }
  });

  /* ================= CONSTANTS ================= */
  const semesterOptions = [
    { value: '', label: 'Tous les semestres' },
    { value: 'S2', label: 'Semestre 2' },
    { value: 'S4', label: 'Semestre 4' },
    { value: 'S6', label: 'Semestre 6' }
  ];

  const specialiteOptions = [
    { value: '', label: 'Toutes les spécialités' },
    { value: 'DSI', label: 'DSI' },
    { value: 'RSS', label: 'RSS' },
    { value: 'DWM', label: 'DWM' }
  ];

  const currentSemesterLabel = semesterOptions.find(opt => opt.value === selectedSemester)?.label || 'Tous les semestres';
  const currentSpecialiteLabel = specialiteOptions.find(opt => opt.value === selectedSpecialite)?.label || 'Toutes les spécialités';

  /* ================= TOAST CONFIGURATION ================= */
  const showSuccessToast = (message: string) => {
    toast.success(message, {
      icon: () => <CheckCircle className="w-5 h-5 text-green-500" />,
    });
  };

  const showErrorToast = (message: string) => {
    toast.error(message, {
      icon: () => <XCircle className="w-5 h-5 text-red-500" />,
    });
  };

  const showInfoToast = (message: string) => {
    toast.info(message, {
      icon: () => <AlertCircle className="w-5 h-5 text-blue-500" />,
    });
  };

  const showWarningToast = (message: string) => {
    toast.warning(message, {
      icon: () => <AlertTriangle className="w-5 h-5 text-amber-500" />,
    });
  };

  const showLoadingToast = (message: string) => {
    return toast.loading(message, {
      icon: () => <RefreshCw className="w-5 h-5 animate-spin" />,
    });
  };

  /* ================= FETCH FUNCTIONS ================= */
  const fetchStages = useCallback(async () => {
    try {
      setLoading(true);
      
      const params: any = {
        page: filters.page + 1,
        page_size: filters.pageSize,
      };

      // Filtres de base
      if (selectedSemester) params.semester = selectedSemester;
      if (selectedSpecialite) params.speciality = selectedSpecialite;
      if (searchTerm) params.search = searchTerm;

      // Filtres DataGrid
      filters.filterModel.items.forEach(filter => {
        if (filter.value !== undefined && filter.value !== '') {
          const fieldMap: Record<string, string> = {
            'matricule': 'matricule',
            'idProgramme': 'specialty',
            'statut': 'status',
            'documents': 'documentType',
            'niveau': 'niveau'
          };
          
          if (fieldMap[filter.field]) {
            params[fieldMap[filter.field]] = filter.value;
          }
        }
      });

      const res = await apiService.getInternships(params);
      setData(res);
      
    } catch (error) {
      console.error('Erreur lors du chargement des stages:', error);
      showErrorToast('Impossible de charger les données des stages');
    } finally {
      setLoading(false);
    }
  }, [filters, selectedSemester, selectedSpecialite, searchTerm]);

  const fetchTeachers = useCallback(async () => {
    try {
      setLoadingTeachers(true);
      
      const res = await apiService.getEnseignants();
      setTeachers(Array.isArray(res) ? res : []);
      
    } catch (error) {
      console.error('Erreur lors du chargement des enseignants:', error);
      showErrorToast('Erreur lors du chargement des enseignants');
      setTeachers([]);
    } finally {
      setLoadingTeachers(false);
    }
  }, []);

  /* ================= EFFECTS ================= */
  useEffect(() => {
    fetchStages();
    fetchTeachers();
  }, [fetchStages, fetchTeachers]);

  /* ================= HELPERS ================= */
  const getStatusInfo = (status: string) => {
    const statusMap: Record<string, { icon: any, color: string, label: string }> = {
      'En attente': { 
        icon: Clock, 
        color: 'bg-yellow-50 text-yellow-700 border-yellow-200',
        label: 'En attente'
      },
      'En cours': { 
        icon: AlertCircle, 
        color: 'bg-blue-50 text-blue-700 border-blue-200',
        label: 'En cours'
      },
      'Terminé': { 
        icon: CheckCircle, 
        color: 'bg-green-50 text-green-700 border-green-200',
        label: 'Terminé'
      },
      'Annulé': { 
        icon: XCircle, 
        color: 'bg-red-50 text-red-700 border-red-200',
        label: 'Annulé'
      }
    };
    
    return statusMap[status] || { 
      icon: AlertCircle, 
      color: 'bg-gray-50 text-gray-700 border-gray-200',
      label: status 
    };
  };

  /* ================= ACTIONS ================= */
  const handleCancelStage = useCallback(async (stageId: number, studentName: string) => {
    if (!window.confirm(`Êtes-vous sûr de vouloir annuler le stage de ${studentName} ? Cette action est irréversible.`)) {
      showInfoToast('Annulation du stage annulée');
      return;
    }

    try {
      setLoading(true);
      const loadingToast = showLoadingToast(`Annulation du stage de ${studentName}...`);
      
      await apiService.cancelStudentStage(stageId);
      
      toast.dismiss(loadingToast);
      showSuccessToast(`Stage de ${studentName} annulé avec succès !`);
      await fetchStages();
    } catch (error: any) {
      console.error('Erreur lors de l\'annulation du stage:', error);
      const errorMessage = error.response?.data?.message || 'Erreur lors de l\'annulation du stage';
      showErrorToast(errorMessage);
    } finally {
      setLoading(false);
    }
  }, [fetchStages]);

 

  /* ================= MODAL HANDLERS ================= */
  const openDetailsModal = useCallback((stage: Stage) => {
    setSelectedStageForModal(stage);
    setDetailsModalOpen(true);
  }, []);

  const closeDetailsModal = useCallback(() => {
    setDetailsModalOpen(false);
    setSelectedStageForModal(null);
  }, []);

  /* ================= SELECTION HANDLERS ================= */
  const handleStudentClick = useCallback((studentId: number, studentName: string, stageId?: number, matricule?: string) => {
    setSelectedStudents(prev => {
      const newSet = new Set(prev);
      if (newSet.has(studentId)) {
        newSet.delete(studentId);
        setStudentsData(prevData => 
          prevData.filter(item => item.idStudent !== studentId)
        );
      } else {
        newSet.add(studentId);
        if (stageId && matricule) {
          setStudentsData(prevData => [
            ...prevData,
            { idStage: stageId, idStudent: studentId }
          ]);
        }
      }
      return newSet;
    });
  }, []);

  const getStudentsWithoutTeacher = useCallback(() => {
    if (!data || !data.results) return [];
    
    const rowsWithId = rows.map(row => ({ ...row, idEtdData: row.idEtdData }));
    const selectedRows = rowsWithId.filter(row => selectedStudents.has(row.idEtdData));
    return selectedRows.filter(row => !row.enseignant || row.enseignant.trim() === '');
  }, [data, selectedStudents]);

  const handleSelectAll = useCallback(() => {
    if (selectedStudents.size === rows.length) {
      setSelectedStudents(new Set());
      setStudentsData([]);
      showInfoToast('Sélection désélectionnée');
    } else {
      const allIds = rows.map(row => row.idEtdData);
      setSelectedStudents(new Set(allIds));
      
      const allStudentsData = rows.map(row => ({
        idStage: row.id,
        idStudent: row.idEtdData,
        studentName: row.etudiant,
        matricule: row.matricule
      }));
      setStudentsData(allStudentsData);
      showSuccessToast(`${allIds.length} étudiants sélectionnés`);
    }
  }, [selectedStudents.size]);

  const handleClearSelection = useCallback(() => {
    setSelectedStudents(new Set());
    setStudentsData([]);
    showInfoToast('Sélection effacée');
  }, []);

  /* ================= TEACHER ASSIGNMENT ================= */
  const handleAssignTeacher = useCallback(async () => {
    if (!selectedTeacher) {
      showWarningToast('Veuillez sélectionner un enseignant');
      return;
    }

    const studentsToAssign = getStudentsWithoutTeacher();
    if (studentsToAssign.length === 0) {
      showWarningToast('Aucun étudiant sélectionné sans enseignant');
      return;
    }

    const teacherName = teachers.find(t => t.id === Number(selectedTeacher))?.nom || 'l\'enseignant';
    
    if (!window.confirm(`Assigner ${teacherName} à ${studentsToAssign.length} étudiant(s) ?`)) {
      showInfoToast('Assignation annulée');
      return;
    }

    try {
      setAssigning(true);
      const loadingToast = showLoadingToast(`Assignation de ${teacherName} à ${studentsToAssign.length} étudiant(s)...`);
      const teacherId = Number(selectedTeacher);
      
      const studentIds = studentsData
        .filter(student => studentsToAssign.some(s => s.idEtdData === student.idStudent))
        .map(student => student.idStudent);
      
      await apiService.assignTeacherToStudent(studentsData, teacherId);
      
      toast.dismiss(loadingToast);
      showSuccessToast(`${studentsToAssign.length} étudiant(s) assigné(s) à ${teacherName} avec succès !`);
      
      setTeacherModalOpen(false);
      setSelectedTeacher('');
      await fetchStages();
      
    } catch (error: any) {
      console.error('Erreur lors de l\'assignation:', error);
      const errorMessage = error.response?.data?.error || 
                          error.message || 
                          'Erreur lors de l\'assignation de l\'enseignant';
      showErrorToast(errorMessage);
    } finally {
      setAssigning(false);
    }
  }, [selectedTeacher, getStudentsWithoutTeacher, studentsData, fetchStages, teachers]);

  /* ================= DATAGRID CONFIGURATION ================= */
  const rows = useMemo(() => (data?.results || []).map(s => ({ 
    ...s, 
    id: s.id,
    idEtdData: s.idEtdData
  })), [data]);

  const columns: GridColDef<Stage>[] = useMemo(() => [
    {
      field: 'selection',
      headerName: 'Sélection',
      flex: 1,
      width: 80,
      sortable: false,
      filterable: false,
      renderCell: (params) => {
        const isSelected = selectedStudents.has(params.row.idEtdData);
        const hasTeacher = params.row.enseignant && params.row.enseignant.trim() !== '';
        
        return (
          <button
            onClick={(e) => {
              e.stopPropagation();
              if (hasTeacher) {
                showInfoToast(`L'étudiant ${params.row.etudiant} est déjà assigné à un enseignant`);
                return;
              }
              handleStudentClick(
                params.row.idEtdData, 
                params.row.etudiant, 
                params.row.id, 
                params.row.matricule
              );
            }}
            className={`p-2 rounded transition-all ${
              isSelected
                ? 'bg-blue-100 text-blue-600 hover:bg-blue-200'
                : hasTeacher
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200 hover:text-gray-800'
            }`}
            disabled={hasTeacher}
            title={hasTeacher ? "Déjà assigné à un enseignant" : "Sélectionner"}
          >
            {isSelected ? (
              <CheckSquare className="w-5 h-5" />
            ) : (
              <Square className="w-5 h-5" />
            )}
          </button>
        );
      }
    },
    {
      field: 'matricule',
      headerName: 'Matricule',
      width: 120,
      filterable: true,
      flex: 1,
    },
    {
      field: 'etudiant',
      headerName: 'Étudiant',
      width: 200,
      filterable: true,
      flex: 1,
    },
    {
      field: 'enseignant',
      headerName: 'Encadrant',
      width: 180,
      flex: 1,
      filterable: true,
      renderCell: (params) => (
        <div className="flex items-center gap-2">
          {params.row.enseignant && params.row.enseignant.trim() !== '' ? (
            <>
              <span className="text-gray-700">{params.row.enseignant}</span>
            </>
          ) : (
            <div className="flex items-center gap-1 text-amber-600 bg-amber-50 px-2 py-1 rounded">
              <AlertTriangle className="w-3 h-3" />
              <span className="text-xs font-medium">À assigner</span>
            </div>
          )}
        </div>
      )
    },
    {
      field: 'statut',
      headerName: 'Statut',
      flex: 1,
      width: 130,
      filterable: true,
      type: 'singleSelect',
      valueOptions: ['En attente', 'En cours', 'Terminé', 'Annulé'],
      renderCell: (params) => {
        const info = getStatusInfo(params.value);
        const Icon = info.icon;
        return (
          <div className={`inline-flex items-center px-3 py-1 rounded-full border ${info.color}`}>
            <Icon className="w-3 h-3 mr-2" />
            <span className="text-sm font-medium">{info.label}</span>
          </div>
        );
      }
    },
    {
      field: 'attestation',
      flex: 1,
      headerName: 'Attestation',
      width: 120,
      renderCell: (params) => (
        <div className="flex justify-center">
          <button 
            onClick={() => {
              if (params.row.has_attestation && params.row.attestation_url) {
                window.open(params.row.attestation_url, "_blank");
              } else {
                showWarningToast('Attestation non disponible');
              }
            }}
            className={`p-2 rounded transition-colors ${params.row.has_attestation 
              ? 'bg-green-100 text-green-700 hover:bg-green-200 cursor-pointer' 
              : 'bg-gray-100 text-gray-400 cursor-default'}`}
            title={params.row.has_attestation ? "Voir l'attestation" : "Attestation non disponible"}
            disabled={!params.row.has_attestation}
          >
            {params.row.has_attestation ? (
              <FileCheck className="w-4 h-4" />
            ) : (
              <FileX className="w-4 h-4" />
            )}
          </button>
        </div>
      )
    },
    {
      field: 'convention',
      flex: 1,
      headerName: 'Convention',
      width: 120,
      renderCell: (params) => (
        <div className="flex justify-center">
          <button 
            onClick={() => {
              if (params.row.has_convention && params.row.convention_url) {
                window.open(params.row.convention_url, "_blank");
                showInfoToast('Ouverture de la convention dans un nouvel onglet');
              } else {
                showWarningToast('Convention non disponible');
              }
            }}
            className={`p-2 rounded transition-colors ${params.row.has_convention 
              ? 'bg-green-100 text-green-700 hover:bg-green-200 cursor-pointer' 
              : 'bg-gray-100 text-gray-400 cursor-default'}`}
            title={params.row.has_convention ? "Voir la convention" : "Convention non disponible"}
            disabled={!params.row.has_convention}
          >
            {params.row.has_convention ? (
              <FileCheck className="w-4 h-4" />
            ) : (
              <FileX className="w-4 h-4" />
            )}
          </button>
        </div>
      )
    },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 300,
      flex: 4,
      sortable: false,
      filterable: false,
      renderCell: (params) => (
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => openDetailsModal(params.row)}
            className="px-3 py-1.5 bg-blue-50 text-blue-700 hover:bg-blue-100 rounded text-xs font-medium transition-colors flex items-center gap-1"
            title="Voir les détails"
          >
            <Eye className="w-3 h-3" />
            Détails
          </button>
          <button
            onClick={() => {
              setSelectedStage(params.row);
              setModalDocumentType('attestation');
              setShowReminderModal(true);
              showInfoToast('Préparation d\'un rappel pour l\'attestation');
            }}
            className="px-3 py-1.5 bg-amber-50 text-amber-700 hover:bg-amber-100 rounded text-xs font-medium transition-colors flex items-center gap-1"
            title="Envoyer un rappel pour l'attestation"
          >
            <Bell className="w-3 h-3" />
            Attestation
          </button>
          <button
            onClick={() => {
              setSelectedStage(params.row);
              setModalDocumentType('convention');
              setShowReminderModal(true);
              showInfoToast('Préparation d\'un rappel pour la convention');
            }}
            className="px-3 py-1.5 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 rounded text-xs font-medium transition-colors flex items-center gap-1"
            title="Envoyer un rappel pour la convention"
          >
            <Bell className="w-3 h-3" />
            Convention
          </button>
          <button
            onClick={() => handleCancelStage(params.row.id, params.row.etudiant)}
            className="px-3 py-1.5 bg-red-50 text-red-700 hover:bg-red-100 rounded text-xs font-medium transition-colors flex items-center gap-1"
            title="Annuler le stage"
          >
            <X className="w-3 h-3" />
            Annuler
          </button>
        </div>
      )
    }
  ], [openDetailsModal, handleCancelStage, handleStudentClick, selectedStudents]);

  /* ================= ACTION BUTTONS COMPONENT ================= */
  const ActionButtons: React.FC<ActionButtonsProps> = ({ onRefresh, onExport, disabled }) => (
    <div className="flex gap-2">
      <button
        onClick={onRefresh}
        disabled={disabled}
        className="px-3 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 text-sm font-medium"
      >
        <RefreshCw className="w-4 h-4" />
        Actualiser
      </button>
      <button
        onClick={onExport}
        className="px-3 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2 text-sm font-medium"
      >
        <Download className="w-4 h-4" />
        Exporter
      </button>
    </div>
  );

  /* ================= FILTER DROPDOWN COMPONENT ================= */
  const FilterDropdown: React.FC<{
    label: string;
    value: string;
    options: Array<{ value: string, label: string }>;
    isOpen: boolean;
    onToggle: () => void;
    onChange: (value: string) => void;
  }> = ({ label, value, options, isOpen, onToggle, onChange }) => (
    <div className="relative">
      <button
        onClick={onToggle}
        className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 text-sm font-medium text-gray-700 transition-colors"
      >
        <Filter className="w-4 h-4" />
        <span>{label}</span>
        <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      {isOpen && (
        <div className="absolute left-0 mt-2 w-56 bg-white border border-gray-200 rounded-lg shadow-lg z-20">
          {options.map(option => (
            <button
              key={option.value}
              onClick={() => {
                onChange(option.value);
                if (option.value !== value) {
                  showInfoToast(`Filtre ${option.label.toLowerCase()} appliqué`);
                }
              }}
              className={`w-full text-left px-4 py-3 text-sm hover:bg-gray-50 border-b border-gray-100 last:border-b-0 ${
                value === option.value ? 'bg-blue-50 text-blue-700 font-semibold' : 'text-gray-700'
              }`}
            >
              <div className="flex items-center gap-2">
                {value === option.value && <CheckSquare className="w-3.5 h-3.5" />}
                <span>{option.label}</span>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );

  /* ================= MAIN RENDER ================= */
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
        style={{ marginTop: '70px' }}
      />

      <div className="min-h-screen bg-gray-50 p-6">
        {/* Header Principal */}
        <div className="mb-6">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Gestion des Stagiaires</h1>
              <p className="text-gray-600 mt-1">Administration et suivi des stages étudiants</p>
            </div>
          </div>

          {/* Barre de recherche et filtres */}
          <div className="bg-white rounded-xl shadow-sm p-4 mb-4">
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Barre de recherche */}
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Rechercher par matricule, étudiant ou entreprise..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && fetchStages()}
                    className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                  />
                  {searchTerm && (
                    <button
                      onClick={() => {
                        setSearchTerm('');
                        fetchStages();
                        showInfoToast('Recherche effacée');
                      }}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  )}
                </div>
              </div>

              {/* Filtres */}
              <div className="flex flex-wrap gap-2">
                <FilterDropdown
                  label={currentSemesterLabel}
                  value={selectedSemester}
                  options={semesterOptions}
                  isOpen={dropdownSemesterOpen}
                  onToggle={() => setDropdownSemesterOpen(!dropdownSemesterOpen)}
                  onChange={(value) => {
                    setSelectedSemester(value);
                    setDropdownSemesterOpen(false);
                  }}
                />
                
                <FilterDropdown
                  label={currentSpecialiteLabel}
                  value={selectedSpecialite}
                  options={specialiteOptions}
                  isOpen={dropdownSpecialiteOpen}
                  onToggle={() => setDropdownSpecialiteOpen(!dropdownSpecialiteOpen)}
                  onChange={(value) => {
                    setSelectedSpecialite(value);
                    setDropdownSpecialiteOpen(false);
                  }}
                />
              </div>
            </div>
          </div>

          {/* Actions de sélection */}
          {selectedStudents.size > 0 && (
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl p-4 mb-4 animate-fadeIn">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full font-medium flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    {selectedStudents.size} étudiant(s) sélectionné(s)
                  </div>
                  <div className="text-sm text-blue-700 flex items-center gap-2">
                    <UserPlus className="w-4 h-4" />
                    {getStudentsWithoutTeacher().length} sans enseignant
                  </div>
                </div>
                
                <div className="flex gap-2">
                  {/* <button
                    onClick={handleSelectAll}
                    className="px-3 py-1.5 text-sm bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 flex items-center gap-2 transition-colors"
                  >
                    {selectedStudents.size === rows.length ? (
                      <>
                        <Square className="w-4 h-4" />
                        Tout désélectionner
                      </>
                    ) : (
                      <>
          
                      </>
                    )}
                  </button> */}
                  
                  {getStudentsWithoutTeacher().length > 0 && (
                    <button
                      onClick={() => {
                        setTeacherModalOpen(true);
                      }}
                      className="px-4 py-1.5 text-sm bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg hover:from-green-700 hover:to-emerald-700 flex items-center gap-2 transition-colors shadow-sm"
                    >
                      <UserPlus className="w-4 h-4" />
                      Assigner enseignant ({getStudentsWithoutTeacher().length})
                    </button>
                  )}
                  
                  <button
                    onClick={handleClearSelection}
                    className="px-3 py-1.5 text-sm bg-gradient-to-r from-gray-600 to-slate-600 text-white rounded-lg hover:from-gray-700 hover:to-slate-700 flex items-center gap-2 transition-colors shadow-sm"
                  >
                    <X className="w-4 h-4" />
                    Effacer
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Tableau principal */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <Box sx={{ width: '100%', height: 600 }}>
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
                showInfoToast(`Page ${model.page + 1} sur ${Math.ceil((data?.pagination?.count || 0) / model.pageSize)}`);
              }}
              filterMode="server"
              filterModel={filters.filterModel}
              onFilterModelChange={(newFilterModel) => {
                setFilters(prev => ({
                  ...prev,
                  filterModel: newFilterModel,
                  page: 0
                }));
                if (newFilterModel.items.length > 0) {
                  showSuccessToast('Filtres appliqués avec succès');
                }
              }}
              disableRowSelectionOnClick
              slots={{
                toolbar: () => null
              }}
              sx={{
                '& .MuiDataGrid-row:hover': {
                  backgroundColor: '#f8fafc',
                },
                '& .MuiDataGrid-cell': {
                  borderBottom: '1px solid #f1f5f9',
                },
                '& .MuiDataGrid-columnHeaders': {
                  backgroundColor: '#f8fafc',
                  borderBottom: '2px solid #e2e8f0',
                },
                '& .MuiDataGrid-columnHeaderTitle': {
                  fontWeight: 600,
                },
                '& .MuiDataGrid-row.Mui-selected': {
                  backgroundColor: '#eff6ff',
                  '&:hover': {
                    backgroundColor: '#dbeafe',
                  }
                }
              }}
            />
          </Box>
        </div>

        {/* Modal Détails du Stage */}
        {selectedStageForModal && (
          <Modal open={detailsModalOpen} onClose={closeDetailsModal}>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-2xl shadow-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
              <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Détails du Stage</h2>
                  <p className="text-gray-600 text-sm">{selectedStageForModal.etudiant} • {selectedStageForModal.matricule}</p>
                </div>
                <button onClick={closeDetailsModal} className="p-2 hover:bg-gray-100 rounded-lg">
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              {/* Contenu du modal */}
              <div className="p-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                  {/* Étudiant */}
                  <div className="bg-gray-50 rounded-xl p-5">
                    <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                      <User className="w-5 h-5 text-blue-500" />
                      Informations de l'Étudiant
                    </h3>
                    <div className="space-y-3">
                      <div>
                        <p className="text-sm text-gray-500 mb-1">Nom complet</p>
                        <p className="font-medium">{selectedStageForModal.etudiant}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 mb-1">Spécialité</p>
                        <div className="flex items-center gap-2">
                          <BookOpen className="w-4 h-4 text-gray-400" />
                          <span className="font-medium">{selectedStageForModal.idProgramme}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Enseignant */}
                  <div className="bg-gray-50 rounded-xl p-5">
                    <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                      <User className="w-5 h-5 text-purple-500" />
                      Enseignant Assigné
                    </h3>
                    <div className="space-y-4">
                      {selectedStageForModal.enseignant ? (
                        <div>
                          <p className="text-sm text-gray-500 mb-1">Nom de l'enseignant</p>
                          <p className="font-medium">{selectedStageForModal.enseignant}</p>
                        </div>
                      ) : (
                        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                          <div className="flex items-center gap-2">
                            <AlertTriangle className="w-5 h-5 text-yellow-600" />
                            <p className="font-medium text-yellow-800">Aucun enseignant assigné</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Modal>
        )}

        {/* Modal Assignation Enseignant */}
        {teacherModalOpen && (
          <Modal open={teacherModalOpen} onClose={() => setTeacherModalOpen(false)}>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-2xl p-6 w-full max-w-md">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold text-gray-900">Assigner un Enseignant</h3>
                <button onClick={() => setTeacherModalOpen(false)} className="p-1 hover:bg-gray-100 rounded">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mb-6">
                <div className="bg-blue-50 p-4 rounded-lg mb-4">
                  <p className="text-sm text-blue-800">
                    <strong>{selectedStudents.size}</strong> étudiant(s) sélectionné(s)
                    <br />
                    <strong>{getStudentsWithoutTeacher().length}</strong> sans enseignant
                  </p>
                </div>

                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Enseignant
                </label>
                
                {loadingTeachers ? (
                  <div className="flex items-center justify-center p-4">
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-500"></div>
                  </div>
                ) : (
                  <select
                    value={selectedTeacher}
                    onChange={(e) => setSelectedTeacher(e.target.value === '' ? '' : Number(e.target.value))}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="">-- Sélectionner un enseignant --</option>
                    {teachers.map(teacher => (
                      <option key={teacher.id} value={teacher.id}>
                        {teacher.nom}
                      </option>
                    ))}
                  </select>
                )}
              </div>

              <div className="flex gap-3">
                <Button
                  onClick={() => {
                    setTeacherModalOpen(false);
                    showInfoToast('Assignation annulée');
                  }}
                  variant="secondary"
                  className="flex-1"
                >
                  Annuler
                </Button>
                <Button
                  onClick={handleAssignTeacher}
                  disabled={!selectedTeacher || loadingTeachers}
                  variant="primary"
                  className="flex-1"
                >
                  {assigning ? 'Assignation en cours...' : 'Confirmer l\'assignation'}
                </Button>
              </div>
            </div>
          </Modal>
        )}

        {/* Modal Rappel */}
        {showReminderModal && selectedStage && modalDocumentType && (
          <Modal open={showReminderModal} onClose={() => setShowReminderModal(false)}>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-2xl p-6 w-full max-w-md">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="font-bold text-lg">Envoyer un Rappel</h3>
                  <p className="text-sm text-gray-600">
                    {modalDocumentType === 'convention' ? 'Convention de stage' : 'Attestation de stage'}
                  </p>
                </div>
                <button onClick={() => setShowReminderModal(false)} className="p-1 hover:bg-gray-100 rounded">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mb-6">
                <p className="text-sm text-gray-700 mb-4">
                  Destinataire : <span className="font-medium">{selectedStage.etudiant}</span>
                </p>
                
                <textarea
                  value={messageBody}
                  onChange={(e) => setMessageBody(e.target.value)}
                  placeholder={`Saisissez votre message de rappel pour la ${modalDocumentType}...`}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  rows={4}
                />
              </div>

              <div className="flex gap-3">
                <Button
                  onClick={() => {
                    setShowReminderModal(false);
                    setMessageBody('');
                    showInfoToast('Envoi du rappel annulé');
                  }}
                  variant="secondary"
                  className="flex-1"
                >
                  Annuler
                </Button>
                <Button
                  onClick={async () => {
                    try {
                      setSending(true);
                      const loadingToast = showLoadingToast(`Envoi du rappel ${modalDocumentType}...`);
                      
                      await apiService.sendReminderWithBody(selectedStage.id, modalDocumentType, messageBody);
                      
                      toast.dismiss(loadingToast);
                      showSuccessToast(`Rappel ${modalDocumentType} envoyé avec succès à ${selectedStage.etudiant} !`);
                      
                      setShowReminderModal(false);
                      setMessageBody('');
                    } catch (error: any) {
                      const errorMessage = error.response?.data?.message || 'Erreur lors de l\'envoi du rappel';
                      showErrorToast(errorMessage);
                    } finally {
                      setSending(false);
                    }
                  }}
                  disabled={sending || !messageBody.trim()}
                  variant="primary"
                  className="flex-1"
                >
                  {sending ? 'Envoi en cours...' : 'Envoyer le rappel'}
                </Button>
              </div>
            </div>
          </Modal>
        )}
      </div>
    
    </>
  );
}