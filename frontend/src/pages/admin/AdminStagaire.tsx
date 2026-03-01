import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import apiService from './apiserver';
import type { Stage, PaginatedResponse, Teacher, StudentWithStage } from './types';
import {
  FileText,
  CheckCircle,
  XCircle,
  AlertCircle,
  Send,
  X,
  CheckSquare,
  Square,
  User,
  Users,
  Filter,
  ChevronDown,
  Mail,
  ExternalLink,
  AlertTriangle,
  RefreshCw,
  FileCheck,
  FileX,
  UserPlus,
  ShieldCheck,
  GraduationCap
} from 'lucide-react';
import Box from '@mui/material/Box';
import { DataGrid, GridColDef, GridFilterModel } from '@mui/x-data-grid';
import Modal from '@mui/material/Modal';
import Button from '@mui/material/Button';
import { Tooltip, IconButton, Typography, Paper, Chip } from '@mui/material';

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
  const [documentViewerOpen, setDocumentViewerOpen] = useState(false);
  const [documentUrl, setDocumentUrl] = useState<string>('');
  const [documentType, setDocumentType] = useState<'attestation' | 'convention' | null>(null);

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

  /* ================= FETCH FUNCTIONS ================= */
  const fetchStages = useCallback(async () => {
    try {
      setLoading(true);
      const params: any = {
        page: filters.page + 1,
        page_size: filters.pageSize,
      };
      if (selectedSemester) params.semester = selectedSemester;
      if (selectedSpecialite) params.speciality = selectedSpecialite;
      if (searchTerm) params.search = searchTerm;

      const res = await apiService.getInternships(params);
      setData(res);
    } catch (error) {
      console.error('Erreur:', error);
      toast.error('Impossible de charger les données');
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
      console.error('Erreur:', error);
      setTeachers([]);
    } finally {
      setLoadingTeachers(false);
    }
  }, []);

  useEffect(() => {
    fetchStages();
    fetchTeachers();
  }, [fetchStages, fetchTeachers]);

  /* ================= ACTIONS ================= */
  const handleCancelStage = useCallback(async (stageId: number, studentName: string) => {
    if (!window.confirm(`Confirmer l'annulation du stage pour ${studentName} ?`)) return;
    try {
      setLoading(true);
      await apiService.cancelStudentStage(stageId);
      toast.success(`Stage annulé avec succès`);
      fetchStages();
    } catch (error) {
      toast.error('Erreur lors de l\'annulation');
    } finally {
      setLoading(false);
    }
  }, [fetchStages]);

  const handleStudentClick = useCallback((studentId: number, studentName: string, stageId?: number, matricule?: string) => {
    setSelectedStudents(prev => {
      const newSet = new Set(prev);
      if (newSet.has(studentId)) {
        newSet.delete(studentId);
        setStudentsData(prevData => prevData.filter(item => item.idStudent !== studentId));
      } else {
        newSet.add(studentId);
        if (stageId) {
          setStudentsData(prevData => [...prevData, { idStage: stageId, idStudent: studentId }]);
        }
      }
      return newSet;
    });
  }, []);

  const getStudentsWithoutTeacher = useCallback(() => {
    const results = data?.results || [];
    return results.filter(row => selectedStudents.has(row.idEtdData) && (!row.enseignant || row.enseignant.trim() === ''));
  }, [data, selectedStudents]);

  const handleClearSelection = useCallback(() => {
    setSelectedStudents(new Set());
    setStudentsData([]);
  }, []);

  const handleAssignTeacher = useCallback(async () => {
    if (!selectedTeacher) {
      toast.warning('Sélectionnez un enseignant');
      return;
    }
    const studentsToAssign = getStudentsWithoutTeacher();
    if (studentsToAssign.length === 0) return;

    try {
      setAssigning(true);
      const teacherId = Number(selectedTeacher);
      // Construct the data correctly for the API
      const assignmentData = studentsData.filter(student =>
        studentsToAssign.some(s => s.idEtdData === student.idStudent)
      );

      await apiService.assignTeacherToStudent(assignmentData, teacherId);
      toast.success('Assignation réussie');
      setTeacherModalOpen(false);
      setSelectedTeacher('');
      handleClearSelection();
      fetchStages();
    } catch (error) {
      toast.error('Erreur lors de l\'assignation');
    } finally {
      setAssigning(false);
    }
  }, [selectedTeacher, getStudentsWithoutTeacher, studentsData, fetchStages, handleClearSelection]);

  /* ================= DATAGRID CONFIGURATION ================= */
  const rows = useMemo(() => (data?.results || []).map(s => ({ ...s, id: s.id })), [data]);

  const columns: GridColDef<Stage>[] = useMemo(() => [
    {
      field: 'selection',
      headerName: '',
      width: 50,
      renderCell: (params) => {
        const isSelected = selectedStudents.has(params.row.idEtdData);
        const hasTeacher = params.row.enseignant && params.row.enseignant.trim() !== '';
        return (
          <button
            onClick={() => !hasTeacher && handleStudentClick(params.row.idEtdData, params.row.etudiant, params.row.id, params.row.matricule)}
            disabled={hasTeacher}
            className={`p-1.5 rounded border transition-colors ${isSelected ? 'bg-blue-600 border-blue-600 text-white' : hasTeacher ? 'bg-gray-100 border-gray-200 text-gray-300' : 'bg-white border-gray-300 text-gray-400 hover:border-blue-500'}`}
          >
            {isSelected ? <CheckSquare size={16} /> : <Square size={16} />}
          </button>
        );
      }
    },
    {
      field: 'matricule',
      headerName: 'Matricule',
      width: 100,
      renderCell: (params) => <span className="font-medium text-gray-600">{params.value}</span>
    },
    {
      field: 'etudiant',
      headerName: 'Étudiant',
      flex: 1.5,
      renderCell: (params) => <span className="font-bold text-gray-900">{params.value}</span>
    },
    {
      field: 'enseignant',
      headerName: 'Encadrant',
      flex: 1.2,
      renderCell: (params) => {
        const hasT = params.row.enseignant && params.row.enseignant.trim() !== '';
        return (
          <span className={`text-sm ${hasT ? 'text-indigo-600 font-medium' : 'text-amber-600 italic font-medium'}`}>
            {hasT ? params.row.enseignant : 'À assigner'}
          </span>
        );
      }
    },
    {
      field: 'statut',
      headerName: 'Statut',
      width: 120,
      renderCell: (params) => {
        const statusColors: Record<string, string> = {
          'En attente': 'warning',
          'En cours': 'info',
          'Terminé': 'success',
          'Annulé': 'error'
        };
        return <Chip label={params.value} size="small" variant="outlined" color={(statusColors[params.value] || 'default') as any} sx={{ fontWeight: 600, fontSize: '10px' }} />;
      }
    },
    {
      field: 'documents',
      headerName: 'Docs',
      width: 80,
      renderCell: (params) => (
        <div className="flex gap-2 items-center h-full">
          {params.row.has_attestation ? <ShieldCheck size={16} className="text-green-600" /> : <FileX size={16} className="text-gray-300" />}
          {params.row.has_convention ? <FileCheck size={16} className="text-blue-600" /> : <FileX size={16} className="text-gray-300" />}
        </div>
      )
    },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 280,
      renderCell: (params) => (
        <div className="flex gap-2 items-center h-full">
          <Button size="small" variant="outlined" onClick={() => { setSelectedStageForModal(params.row); setDetailsModalOpen(true); }} sx={{ textTransform: 'none' }}>Détails</Button>
          <Button size="small" variant="outlined" color={params.row.has_attestation ? "success" : "warning"} onClick={() => {
            if (params.row.has_attestation) { setDocumentUrl(params.row.attestation_url); setDocumentType('attestation'); setDocumentViewerOpen(true); }
            else { setSelectedStage(params.row); setModalDocumentType('attestation'); setShowReminderModal(true); }
          }} sx={{ textTransform: 'none' }}>Attest.</Button>
          <Button size="small" variant="outlined" color={params.row.has_convention ? "info" : "warning"} onClick={() => {
            if (params.row.has_convention) { setDocumentUrl(params.row.convention_url); setDocumentType('convention'); setDocumentViewerOpen(true); }
            else { setSelectedStage(params.row); setModalDocumentType('convention'); setShowReminderModal(true); }
          }} sx={{ textTransform: 'none' }}>Conv.</Button>
          <IconButton size="small" color="error" onClick={() => handleCancelStage(params.row.id, params.row.etudiant)}><X size={16} /></IconButton>
        </div>
      )
    }
  ], [selectedStudents, handleStudentClick, handleCancelStage]);

  /* ================= MAIN RENDER ================= */
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col p-6">
      <ToastContainer position="top-right" autoClose={3000} theme="light" />

      {/* Header */}
      <div className="mb-6 flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Users className="text-blue-600" size={28} />
            Gestion des Stagiaires
          </h1>
          <p className="text-gray-500 text-sm mt-1">Administration simplifiée des stages</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outlined" startIcon={<RefreshCw size={16} />} onClick={fetchStages} size="small" sx={{ textTransform: 'none' }}>Actualiser</Button>
        </div>
      </div>

      {/* Filtres */}
      <div className="bg-white border border-gray-200 rounded-lg p-3 mb-6 flex justify-between items-center shadow-sm">
        <div className="flex gap-2">
          <select
            value={selectedSemester}
            onChange={(e) => setSelectedSemester(e.target.value)}
            className="p-2 border border-gray-300 rounded text-sm outline-none focus:border-blue-500"
          >
            {semesterOptions.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
          <select
            value={selectedSpecialite}
            onChange={(e) => setSelectedSpecialite(e.target.value)}
            className="p-2 border border-gray-300 rounded text-sm outline-none focus:border-blue-500"
          >
            {specialiteOptions.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </div>
        <div className="text-xs text-gray-400 font-medium">{rows.length} résultats</div>
      </div>

      {/* Selection Bar */}
      {selectedStudents.size > 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6 flex justify-between items-center animate-in fade-in duration-300">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 text-white p-2 rounded"><Users size={20} /></div>
            <div>
              <p className="text-sm font-bold text-blue-900">{selectedStudents.size} étudiant(s) sélectionnés</p>
              <p className="text-xs text-blue-600">{getStudentsWithoutTeacher().length} sans encadrant</p>
            </div>
          </div>
          <div className="flex gap-2">
            {getStudentsWithoutTeacher().length > 0 && (
              <Button size="small" variant="contained" startIcon={<UserPlus size={16} />} onClick={() => setTeacherModalOpen(true)} sx={{ textTransform: 'none' }}>Assigner</Button>
            )}
            <Button size="small" variant="outlined" onClick={handleClearSelection} sx={{ textTransform: 'none' }}>Annuler</Button>
          </div>
        </div>
      )}

      {/* Table Container */}
      <div className="flex-1 bg-white border border-gray-200 rounded-lg overflow-hidden flex flex-col shadow-sm">
        <Box sx={{
          height: 600, width: '100%',
          '& .MuiDataGrid-columnHeaders': { backgroundColor: '#f9fafb', borderBottom: '1px solid #e5e7eb', color: '#4b5563', fontWeight: 'bold' },
          '& .MuiDataGrid-cell': { borderBottom: '1px solid #f3f4f6' },
          '& .MuiDataGrid-row:hover': { backgroundColor: '#f9fafb' }
        }}>
          <DataGrid
            rows={rows}
            columns={columns}
            loading={loading}
            paginationMode="server"
            rowCount={data?.pagination?.count || rows.length}
            paginationModel={{ page: filters.page, pageSize: filters.pageSize }}
            onPaginationModelChange={model => setFilters(prev => ({ ...prev, ...model }))}
            disableRowSelectionOnClick
            density="comfortable"
          />
        </Box>
      </div>

      {/* Modals */}
      {detailsModalOpen && selectedStageForModal && (
        <Modal open={detailsModalOpen} onClose={() => setDetailsModalOpen(false)}>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-lg shadow-xl w-full max-w-2xl border border-gray-200 overflow-hidden">
            <div className="bg-gray-50 p-4 border-b border-gray-200 flex justify-between items-center">
              <h2 className="font-bold text-gray-800">Détails du Stagiaire</h2>
              <IconButton size="small" onClick={() => setDetailsModalOpen(false)}><X size={20} /></IconButton>
            </div>
            <div className="p-6 grid grid-cols-2 gap-6">
              <div className="space-y-4">
                <div><p className="text-xs text-gray-400 font-bold uppercase">Nom</p><p className="font-bold">{selectedStageForModal.etudiant}</p></div>
                <div><p className="text-xs text-gray-400 font-bold uppercase">Matricule</p><p className="font-medium text-gray-700">{selectedStageForModal.matricule}</p></div>
                <div><p className="text-xs text-gray-400 font-bold uppercase">Spécialité</p><p className="font-medium text-blue-600">{selectedStageForModal.idProgramme}</p></div>
              </div>
              <div className="space-y-4">
                <div><p className="text-xs text-gray-400 font-bold uppercase">Encadrant</p><p className="font-bold text-indigo-600">{selectedStageForModal.enseignant || 'Non assigné'}</p></div>
                <div><p className="text-xs text-gray-400 font-bold uppercase">Statut</p><p className="font-bold">{selectedStageForModal.statut}</p></div>
              </div>
            </div>
          </div>
        </Modal>
      )}

      {teacherModalOpen && (
        <Modal open={teacherModalOpen} onClose={() => setTeacherModalOpen(false)}>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-lg shadow-xl p-6 w-full max-w-md border border-gray-200">
            <h3 className="text-lg font-bold mb-4">Assigner un Encadrant</h3>
            <div className="mb-4 p-3 bg-blue-50 text-blue-800 rounded text-sm font-medium">Affectation pour {getStudentsWithoutTeacher().length} étudiant(s)</div>
            <select
              value={selectedTeacher}
              onChange={(e) => setSelectedTeacher(e.target.value === '' ? '' : Number(e.target.value))}
              className="w-full p-2.5 border border-gray-300 rounded mb-6 outline-none focus:border-blue-500 font-medium"
            >
              <option value="">Sélectionner un enseignant...</option>
              {teachers.map(t => <option key={t.id} value={t.id}>{t.nom}</option>)}
            </select>
            <div className="flex gap-2">
              <Button fullWidth variant="outlined" onClick={() => setTeacherModalOpen(false)} sx={{ textTransform: 'none' }}>Annuler</Button>
              <Button fullWidth variant="contained" onClick={handleAssignTeacher} disabled={!selectedTeacher || assigning} sx={{ textTransform: 'none' }}>{assigning ? 'Assignation...' : 'Confirmer'}</Button>
            </div>
          </div>
        </Modal>
      )}

      {showReminderModal && selectedStage && (
        <Modal open={showReminderModal} onClose={() => setShowReminderModal(false)}>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-lg shadow-xl p-6 w-full max-w-lg border border-gray-200">
            <h3 className="text-lg font-bold mb-2">Envoyer un Rappel</h3>
            <p className="text-sm text-gray-500 mb-4">Document manquant : <span className="text-blue-600 font-bold">{modalDocumentType?.toUpperCase()}</span></p>
            <textarea
              value={messageBody}
              onChange={(e) => setMessageBody(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded h-32 mb-4 outline-none focus:border-blue-500"
              placeholder="Votre message..."
            />
            <div className="flex gap-2">
              <Button variant="outlined" onClick={() => setShowReminderModal(false)} sx={{ textTransform: 'none' }}>Annuler</Button>
              <Button variant="contained" fullWidth onClick={async () => {
                setSending(true);
                try {
                  await apiService.sendReminderWithBody(selectedStage.id, modalDocumentType!, messageBody);
                  toast.success('Rappel envoyé');
                  setShowReminderModal(false);
                } catch (e) { toast.error('Erreur'); }
                finally { setSending(false); }
              }} disabled={sending || !messageBody.trim()} sx={{ textTransform: 'none' }}>{sending ? 'Envoi...' : 'Envoyer'}</Button>
            </div>
          </div>
        </Modal>
      )}

      {documentViewerOpen && documentUrl && (
        <Modal open={documentViewerOpen} onClose={() => setDocumentViewerOpen(false)}>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-lg shadow-2xl w-full max-w-5xl h-[90vh] flex flex-col border border-gray-300 overflow-hidden">
            <div className="bg-gray-800 text-white p-3 flex justify-between items-center">
              <span className="text-sm font-bold uppercase">{documentType} - Visualisation</span>
              <IconButton size="small" onClick={() => setDocumentViewerOpen(false)} sx={{ color: 'white' }}><X size={20} /></IconButton>
            </div>
            <iframe src={documentUrl.toLowerCase().endsWith('.pdf') ? documentUrl : `https://docs.google.com/viewer?url=${encodeURIComponent(documentUrl)}&embedded=true`} className="flex-1 border-none" />
          </div>
        </Modal>
      )}
    </div>
  );
}
