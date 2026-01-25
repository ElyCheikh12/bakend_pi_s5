
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  CheckCircle, XCircle, UserCheck, Users,
  BookOpen, ArrowLeft, Download, Send, Loader2,
  Building, Briefcase, Mail, X
} from 'lucide-react';
import apiService from './apiserver';
import Box from '@mui/material/Box';
import {
  DataGrid,
  GridColDef,
  GridFilterModel,
  GridToolbar
} from '@mui/x-data-grid';
import { useLocation, useNavigate } from 'react-router-dom';
import SendCVModal from './SendCVModal';
// import { Button } from '../Etudiant/SharedUI';
  import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import {
  Card,
  CardContent,
  Typography,
  Chip,
  Divider,
  Alert
} from '@mui/material';

interface BackendStudent {
  id: number;
  matricule: string;
  idProgramme: string;
  niveau: number;
  has_stage: boolean;
}

interface FilterOptions {
  page: number;
  pageSize: number;
  filterModel: GridFilterModel;
}

interface Toast {
  message: string;
  type: 'success' | 'error' | 'info';
}

interface Props {
  email?: string;
  entreprise?: string;
  sujetStage?: string;
  isEmbedded?: boolean;
  onClose?: () => void;
  domaine?: string[];
  niveau?: string;
  offerId?: string;
}

const AdminStudentsSpecialite: React.FC<Props> = (props) => {
  const location = useLocation();
  const navigate = useNavigate();

  // Combine props and location state, prioritizing props if available


  const domaine = props.domaine;
  const niveau = props.niveau ;
  const offerId = props.offerId ;
  const email = props.email;
  const entreprise = props.entreprise;
  const sujetStage = props.sujetStage ;

  const isEmbedded = props.isEmbedded || false;

  // Récupérer les paramètres depuis la navigation
  const [showModal, setShowModal] = useState(false);
  const [modalAction, setModalAction] = useState<'assign' | 'sendCV'>('sendCV');
  const [loadingAction, setLoadingAction] = useState(false);
  const [emailCompany, setEmail] = useState('');
  const [toast, setToast] = useState<Toast | null>(null);


  console.log(domaine);

  // États
  const [students, setStudents] = useState<BackendStudent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectionModel, setSelectionModel] = useState<number[]>([]);
  const [filters, setFilters] = useState<FilterOptions>({
    page: 0,
    pageSize: 10,
    filterModel: { items: [] }
  });

  // ---------------- TOAST MANAGEMENT ----------------
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => {
        setToast(null);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'info') => {
    setToast({ message, type });
  };

  // Fetch students
  const fetchStudents = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      if (!domaine || !niveau) {
        setError('Domaine et niveau sont requis pour charger les étudiants');
        setLoading(false);
        return;
      }

      const response = await apiService.getStudentsSpecialiteNiveau(domaine, parseInt(niveau));
      console.log( "............" ,response);
      if (response && Array.isArray(response)) {
        setStudents(response);
      } else {
        setStudents([]);
        showToast('Aucun étudiant trouvé pour ces critères', 'info');
      }
    } catch (err) {
      console.error('Erreur lors du chargement des étudiants:', err);
      const errorMessage = `Erreur: ${err instanceof Error ? err.message : 'Impossible de charger les données'}`;
      setError(errorMessage);
      showToast(errorMessage, 'error');
      setTimeout(() => {
        navigate(-1)
      }
      )

    } finally {
      setLoading(false);
    }
  }, [domaine, niveau]);

  useEffect(() => {
    fetchStudents();
  }, [fetchStudents]);

  // Handlers
  const handleAssignToStage = async () => {
    if (selectionModel.length === 0) {
      showToast('Veuillez sélectionner au moins un étudiant', 'error');
      return;
    }

    try {
      setLoadingAction(true);
      const studentIds = selectionModel.map(String);
      await apiService.assignStudentsToStage(offerId, studentIds);
      showToast(`${selectionModel.length} étudiants assignés avec succès !`, 'success');
      setSelectionModel([]);
      await fetchStudents();
    } catch (err: any) {
      console.error('Erreur lors de l\'assignation:', err);
      const errorMessage = err.response?.status === 400
        ? 'Certains étudiants sont déjà assignés à un stage'
        : 'Erreur lors de l\'assignation des étudiants';
      showToast(errorMessage, 'error');
    } finally {
      setLoadingAction(false);
    }
  };

  const handleAssignToOffreStage = async () => {
    if (selectionModel.length === 0) {
      showToast('Veuillez sélectionner au moins un étudiant', 'error');
      return;
    }

    setModalAction('sendCV');
    if (email) {
      setEmail(email);
    }
    setShowModal(true);
  };

  const handleExport = () => {
    const selectedStudents = students.filter(s =>
      selectionModel.includes(s.id)
    );

    if (selectedStudents.length === 0) {
      showToast('Veuillez sélectionner au moins un étudiant', 'error');
      return;
    }

    const csvContent = [
      ['Matricule', 'Programme', 'Niveau', 'Statut Stage', 'Offre', 'Entreprise', 'Domaine', 'Niveau Requis'],
      ...selectedStudents.map(student => [
        student.matricule,
        student.idProgramme,
        student.niveau.toString(),
        student.has_stage ? 'Oui' : 'Non',
        sujetStage || 'N/A',
        entreprise || 'N/A',
        domaine || 'N/A',
        niveau || 'N/A'
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `etudiants_${entreprise || 'offre'}_${domaine}_${niveau}_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();

    showToast(`${selectedStudents.length} étudiants exportés avec succès !`, 'success');
  };

  // Statistiques
  const stats = useMemo(() => ({
    total: students.length,
    available: students.filter(s => !s.has_stage).length,
    inStage: students.filter(s => s.has_stage).length,
  }), [students]);

  // Columns configuration
  const columns: GridColDef<BackendStudent>[] = useMemo(() => [
    {
      field: 'matricule',
      headerName: 'Matricule',
      flex: 1,
      minWidth: 180,
      filterable: true,
      renderCell: (params) => (
        <span className="font-mono font-semibold text-gray-900">
          {params.value}
        </span>
      )
    },
    {
      field: 'idProgramme',
      headerName: 'Spécialité',
      flex: 1,
      minWidth: 150,
      filterable: true,
      renderCell: (params) => (
        <div className="flex items-center gap-2">
          <BookOpen size={16} className="text-gray-400" />
          <span className="font-medium">{params.value}</span>
        </div>
      )
    },
    {
      field: 'niveau',
      headerName: 'Niveau',
      flex: 0.7,
      minWidth: 100,
      filterable: true,
      type: 'singleSelect',
      valueOptions: ['1', '2', '3', '4', '5'],
      renderCell: (params) => (
        <span className="px-3 py-1 bg-brand-100 text-brand-800 text-sm font-semibold rounded-full">
          Niveau {params.value}
        </span>
      )
    },
    {
      field: 'has_stage',
      headerName: 'Statut',
      flex: 0.8,
      minWidth: 140,
      filterable: true,
      type: 'singleSelect',
      valueOptions: [
        { value: true, label: 'En Stage' },
        { value: false, label: 'Disponible' }
      ],
      renderCell: (params) => params.value ? (
        <span className="inline-flex items-center gap-1 px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
          <CheckCircle size={14} />
          En Stage
        </span>
      ) : (
        <span className="inline-flex items-center gap-1 px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium">
          <XCircle size={14} />
          Disponible
        </span>
      )
    }
  ], []);

  const closeModal = () => {
    setShowModal(false);
  };

  const handleSendEmail = async (data: {
    to: string[];
    cc: string[];
    cci: string[];
    subject: string;
    body: string
  }) => {
    if (selectionModel.length === 0) return;

    try {
      setLoadingAction(true);
      const payload = {
        ...data,
        students: selectionModel,
      };

      await apiService.sendCVToCompany(payload);
      showToast('CV envoyés avec succès !', 'success');
      setSelectionModel([]);
      closeModal();
    } catch (error: any) {
      console.error('Erreur lors de l\'envoi des CV :', error);

      let errorMessage = 'Erreur lors de l\'envoi des CV';
      if (error.response?.status === 400) {
        errorMessage = 'Données d\'envoi invalides';
      } else if (error.response?.status === 500) {
        errorMessage = 'Erreur serveur lors de l\'envoi';
      } else if (!error.response) {
        errorMessage = 'Problème de connexion au serveur';
      }

      showToast(errorMessage, 'error');
    } finally {
      setLoadingAction(false);
    }
  };

  // Loading state
  if (loading && students.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 p-6 flex items-center justify-center">
        <div className="bg-white rounded-2xl shadow-lg p-8 max-w-md w-full text-center">
          <Loader2 className="w-16 h-16 text-brand-600 animate-spin mx-auto mb-4" />
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            Chargement des étudiants...
          </h2>
          {entreprise && (
            <p className="text-gray-600 mb-2">
              Pour l'offre de : <span className="font-semibold">{entreprise}</span>
            </p>
          )}
          <p className="text-gray-600">
            Domaine: <span className="font-semibold">{domaine}</span> •
            Niveau: <span className="font-semibold">{niveau}</span>
          </p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        {/* Toast de l'erreur principale */}
        {toast && (
          <div className={`fixed top-4 right-4 z-50 px-6 py-3 rounded-lg shadow-2xl flex items-center space-x-3 transition-all transform animate-in slide-in-from-right duration-300 ${toast.type === 'error' ? 'bg-red-600 text-white' : toast.type === 'success' ? 'bg-emerald-600 text-white' : 'bg-brand-600 text-white'}`}>
            {toast.type === 'error' ? <XCircle className="w-5 h-5" /> : <CheckCircle className="w-5 h-5" />}
            <span className="font-medium">{toast.message}</span>
            <button onClick={() => setToast(null)} className="ml-4 text-white/80 hover:text-white">
              <X size={18} />
            </button>
          </div>
        )}

        <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-6 mb-6">
          <div className="flex items-start gap-3">
            <XCircle className="w-6 h-6 text-red-500 flex-shrink-0 mt-1" />
            <div className="flex-1">
              <h3 className="text-red-900 font-bold text-lg mb-1">Erreur</h3>
              <p className="text-red-700">{error}</p>
            </div>
          </div>
        </div>
        <div className="flex gap-3">
          <button
            onClick={fetchStudents}
            className="px-6 py-3 bg-brand-600 text-white rounded-lg hover:bg-brand-700 transition-colors font-medium"
          >
            Réessayer
          </button>
          <button
            onClick={() => { navigate(-1) }}
            className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-medium flex items-center gap-2"
          >
            <ArrowLeft size={18} />
            Retour
          </button>
        </div>
      </div>
    );
  }

  return (
  <div className={`bg-gray-50 ${isEmbedded ? 'h-full flex flex-col' : 'min-h-screen p-6'}`}>
      {/* TOAST NOTIFICATION */}
      {toast && (
        <div
          className={`fixed top-4 right-4 z-50 px-6 py-3 rounded-lg shadow-2xl flex items-center space-x-3 transition-all transform animate-in slide-in-from-right duration-300 ${toast.type === 'success'
            ? 'bg-emerald-600 text-white border-l-4 border-emerald-700'
            : toast.type === 'error'
              ? 'bg-red-600 text-white border-l-4 border-red-700'
              : 'bg-brand-600 text-white border-l-4 border-brand-700'
            }`}
        >
          {toast.type === 'success' ? (
            <CheckCircle className="w-5 h-5 flex-shrink-0" />
          ) : toast.type === 'error' ? (
            <XCircle className="w-5 h-5 flex-shrink-0" />
          ) : (
            <Mail className="w-5 h-5 flex-shrink-0" />
          )}
          <span className="font-medium">{toast.message}</span>
          <button
            onClick={() => setToast(null)}
            className="ml-4 text-white/80 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Header Card avec informations de l'entreprise */}
      <div className="bg-white rounded-xl shadow-sm p-6 mb-6 border border-gray-200">
        {/* Header avec retour et titre */}
        <div className="flex items-start gap-3 mb-6">
          {!isEmbedded && (
            <button
              onClick={() => { navigate(-1) }}
              className="p-2 text-gray-500 hover:text-brand-600 hover:bg-brand-50 rounded-lg transition-all"
              title="Retour à la liste des offres"
            >
              <ArrowLeft size={22} />
            </button>
          )}
          <div className="flex-1 flex justify-between items-start">
            <div>
              <h1 className="text-2xl font-bold text-gray-800 mb-2">Étudiants Éligibles</h1>
              <p className="text-gray-600 text-sm">
                Visualisez les étudiants correspondant aux critères de l'offre
              </p>
            </div>
            {isEmbedded && props.onClose && (
              <button
                onClick={props.onClose}
                className="p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100"
              >
                <X size={24} />
              </button>
            )}
          </div>
        </div>

        {/* Note explicative */}
        <div className="mb-6 p-4 bg-brand-50/50 border border-brand-100 rounded-lg">
          <div className="flex items-start gap-3">
            <div className="mt-0.5">
              <svg className="w-5 h-5 text-brand-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="flex-1">
              <p className="text-brand-800 font-medium mb-1">À propos de cette page</p>
              <p className="text-brand-700 text-sm">
                Cette page affiche tous les étudiants dont le domaine d'études et le niveau académique
                correspondent aux critères de l'offre. Vous pouvez sélectionner les étudiants les plus
                pertinents pour envoyer leurs CV à l'entreprise.
              </p>
            </div>
          </div>
        </div>

        {/* Section des informations de l'offre */}
        {entreprise && (
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-3">
              <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
              <h2 className="text-lg font-semibold text-gray-700">Informations de l'offre</h2>
            </div>

            <div className="bg-gray-50 rounded-lg p-4 border border-gray-100">
              <div className="space-y-3">
                {/* Entreprise */}
                <div className="flex items-start">
                  <div className="min-w-[100px] text-gray-500 text-sm font-medium">Entreprise</div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-gray-900 font-medium">{entreprise}</span>
                      {email && (
                        <span className="text-xs text-gray-500">({email})</span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Sujet de stage */}
                {sujetStage && (
                  <div className="flex items-start">
                    <div className="min-w-[100px] text-gray-500 text-sm font-medium">Sujet de Stage</div>
                    <div className="flex-1 ml-3 text-gray-700">{sujetStage}</div>
                  </div>
                )}

                {/* Critères de sélection */}
                <div className="flex items-start">
                  <div className="min-w-[100px] text-gray-500 text-sm font-medium">Critères</div>
                  <div className="flex-1 flex flex-wrap gap-2">
                    <span className="inline-flex items-center gap-1 px-3 py-1 bg-brand-100 text-brand-700 text-sm font-medium rounded-full">
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                      </svg>
                      Domaine: {domaine}
                    </span>
                    <span className="inline-flex items-center gap-1 px-3 py-1 bg-green-100 text-green-700 text-sm font-medium rounded-full">
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />
                      </svg>
                      Niveau: {niveau}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Version sans entreprise */}
        {!entreprise && (
          <div className="bg-yellow-50 border border-yellow-100 rounded-lg p-4 mb-4">
            <div className="flex items-start gap-3">
              <svg className="w-5 h-5 text-yellow-500 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              <div className="flex-1">
                <p className="text-yellow-800 font-medium mb-1">Aucune offre spécifique</p>
                <p className="text-yellow-700 text-sm">
                  Vous visualisez les étudiants pour le domaine <span className="font-medium">{domaine}</span>
                  et le niveau <span className="font-medium">{niveau}</span> sans offre spécifique.
                  Pour envoyer des CV, vous devrez spécifier manuellement l'entreprise destinataire.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* DataGrid Card */}
      <div className={`bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 ${isEmbedded ? 'flex-1 flex flex-col min-h-0' : ''}`}>
        {/* Action Bar */}
        {selectionModel.length > 0 && (
          <div className="bg-brand-50 border-b border-brand-200 p-4">
            <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
              <div>
                <p className="text-brand-900 font-bold text-lg">
                  {selectionModel.length} étudiant(s) sélectionné(s)
                </p>
                {entreprise && (
                  <p className="text-brand-700 text-sm">
                    Pour l'offre de : <span className="font-semibold">{entreprise}</span>
                  </p>
                )}
              </div>

 

<div className="flex flex-wrap items-center gap-1">
  <Button
    onClick={handleAssignToStage}
    variant="outlined"
    size="small"
    startIcon={loadingAction ? <Loader2 className="animate-spin" size={14} /> : <UserCheck size={14} />}
    disabled={loadingAction}
    sx={{
      textTransform: 'none',
      fontSize: '0.75rem',
      borderColor: 'rgba(0, 0, 0, 0.12)',
      color: 'text.secondary',
      '&:hover': {
        borderColor: 'rgba(0, 0, 0, 0.24)',
        backgroundColor: 'rgba(0, 0, 0, 0.04)',
      }
    }}
  >
    {loadingAction ? 'Assignation...' : 'Assigner'}
  </Button>

  <Button
    onClick={handleAssignToOffreStage}
    variant="outlined"
    size="small"
    startIcon={<Send size={14} />}
    disabled={loadingAction}
    sx={{
      textTransform: 'none',
      fontSize: '0.75rem',
      borderColor: 'rgba(0, 0, 0, 0.12)',
      color: 'text.secondary',
      '&:hover': {
        borderColor: 'rgba(0, 0, 0, 0.24)',
        backgroundColor: 'rgba(0, 0, 0, 0.04)',
      }
    }}
  >
    Envoyer CV
  </Button>

  <Button
    onClick={() => setSelectionModel([])}
    variant="outlined"
    size="small"
    sx={{
      textTransform: 'none',
      fontSize: '0.75rem',
      borderColor: 'rgba(0, 0, 0, 0.12)',
      color: 'text.secondary',
      '&:hover': {
        borderColor: 'rgba(0, 0, 0, 0.24)',
        backgroundColor: 'rgba(0, 0, 0, 0.04)',
      }
    }}
  >
    Annuler
  </Button>
</div>
            </div>
          </div>
        )}

        {/* Table Header */}
        <div className="p-4 border-b border-gray-200 bg-gray-50">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-xl font-bold text-gray-900">
                Liste des Étudiants ({students.length})
              </h2>
              <p className="text-sm text-gray-600 mt-1">
                {entreprise ? `Sélectionnez les étudiants à proposer pour ${entreprise}` : 'Sélectionnez les étudiants'}
              </p>
            </div>
            {entreprise && (
              <div className="text-right">
                <p className="text-sm font-medium text-gray-700">Offre active :</p>
                <p className="text-sm text-brand-600 font-semibold">{entreprise}</p>
              </div>
            )}
          </div>
        </div>

        {/* DataGrid */}
        <div className={`bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 ${isEmbedded ? 'flex-1 flex flex-col min-h-0' : ''}`}>

        <Box sx={{ width:'100%' , height:'100%', flex: 1, minHeight: 0, overflow: 'auto' }}>
          <DataGrid
            autoHeight 
            rows={students.map(s => ({ ...s, id: s.id }))}
            columns={columns}
            loading={loading}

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

            checkboxSelection
            disableRowSelectionOnClick
            isRowSelectable={(params) => !params.row.has_stage}
            onRowSelectionModelChange={(newSelection) => {
              let ids: number[];

              if (Array.isArray(newSelection)) {
                ids = newSelection.map(id => typeof id === 'number' ? id : parseInt(String(id)));
              } else if (newSelection && typeof newSelection === 'object' && 'ids' in newSelection) {
                const idsSet = newSelection.ids instanceof Set ? newSelection.ids : new Set();
                ids = Array.from(idsSet).map(id => typeof id === 'number' ? id : parseInt(String(id)));
              } else {
                ids = [];
              }

              setSelectionModel(ids);
            }}

            getRowClassName={(params) =>
              params.row.has_stage ? 'bg-gray-100 opacity-75' : ''
            }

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
              height: '100%',
              width: '100%',
              border: 0,
              '& .bg-gray-100': {
                backgroundColor: '#f3f4f6',
                '&:hover': {
                  backgroundColor: '#e5e7eb',
                }
              },
              '& .MuiDataGrid-cell:focus': {
                outline: 'none',
              },
              '& .MuiDataGrid-row:hover': {
                backgroundColor: '#f0f9ff',
              },
              '& .MuiDataGrid-columnHeaders': {
                backgroundColor: '#f9fafb',
                fontWeight: 700,
              }
            }}
          />
        </Box>
        </div>

        <SendCVModal
          open={showModal && modalAction === 'sendCV'}
          selectedCount={selectionModel.length}
          onClose={closeModal}
          onSend={handleSendEmail}
        />

        {/* Footer */}
        <div className="p-4 bg-gray-50 border-t border-gray-200">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <p className="text-sm text-gray-600">
                Affichage de <span className="font-bold text-gray-900">{students.length}</span> étudiant(s)
              </p>
              {entreprise && (
                <p className="text-xs text-gray-500 mt-1">
                  Offre : {entreprise} • Domaine : {domaine} • Niveau requis : {niveau}
                </p>
              )}
            </div>

            <button
              onClick={() => { isEmbedded && props.onClose ? props.onClose() : navigate(-1) }}
              className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-medium flex items-center gap-2"
            >
              <ArrowLeft size={18} />
              {isEmbedded ? 'Fermer' : 'Retour aux offres'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminStudentsSpecialite;