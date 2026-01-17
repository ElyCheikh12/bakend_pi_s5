import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { 
  CheckCircle, XCircle, UserCheck, Users, 
  BookOpen, ArrowLeft, Download, Send, Loader2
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
// import { Button } from '@mui/material';
import {Button} from '../Etudiant/SharedUI'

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

interface Props {
  domaine?: string;
  niveau?: string;
  offerId?: string;
  offerTitle?: string;
  onGoBack?: () => void;
}

const AdminStudentsSpecialite: React.FC<Props> = () => {


 const location = useLocation();
  const navigate = useNavigate();
  
  // Récupérer les paramètres depuis la navigation
  const [showModal, setShowModal] = useState(false);
  const [modalAction, setModalAction] = useState<'assign' | 'sendCV'>('sendCV');
  const [loadingAction, setLoadingAction] = useState(false);
  const [emailCompany , setEmail]=useState('');
  
  const { domaine, niveau, offerId , email } = location.state || {
    domaine: '',
    niveau: '',
    offerId: '',
    email: ''
  };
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
      
      if (response && Array.isArray(response)) {
        setStudents(response);
      } else {
        setStudents([]);
      }
    } catch (err) {
      console.error('Erreur lors du chargement des étudiants:', err);
      setError(`Erreur: ${err instanceof Error ? err.message : 'Impossible de charger les données'}`);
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
      alert('Veuillez sélectionner au moins un étudiant');
      return;
    }
    
    try {
      const studentIds = selectionModel.map(String);
      await apiService.assignStudentsToStage(offerId, studentIds);
      alert(`${selectionModel.length} étudiants assignés avec succès !`);
      setSelectionModel([]);
      await fetchStudents();
    } catch (err) {
      alert('Erreur lors de l\'assignation des étudiants');
      console.error(err);
    }
  };

  const handleAssignToOffreStage = async () => {
    if (selectionModel.length === 0) {
      alert('Veuillez sélectionner au moins un étudiant');
      return;
    }
    
    setModalAction('sendCV')
      setEmail(email);
    setShowModal(true);
  };

  const handleExport = () => {
    const selectedStudents = students.filter(s => 
      selectionModel.includes(s.id)
    );
    
    if (selectedStudents.length === 0) {
      alert('Veuillez sélectionner au moins un étudiant');
      return;
    }
    
    const csvContent = [
      ['Matricule', 'Programme', 'Niveau', 'Statut Stage'],
      ...selectedStudents.map(student => [
        student.matricule,
        student.idProgramme,
        student.niveau.toString(),
        student.has_stage ? 'Oui' : 'Non'
      ])
    ].map(row => row.join(',')).join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `etudiants_${domaine}_${niveau}_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    
    alert(`${selectedStudents.length} étudiants exportés avec succès !`);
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
        <span className="px-3 py-1 bg-blue-100 text-blue-800 text-sm font-semibold rounded-full">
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

  // Loading state
  if (loading && students.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 p-6 flex items-center justify-center">
        <div className="bg-white rounded-2xl shadow-lg p-8 max-w-md w-full text-center">
          <Loader2 className="w-16 h-16 text-blue-600 animate-spin mx-auto mb-4" />
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            Chargement des étudiants...
          </h2>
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
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            Réessayer
          </button>
          <button
            onClick={() => {navigate(-1)}}
            className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-medium flex items-center gap-2"
          >
            <ArrowLeft size={18} />
            Retour
          </button>
        </div>
      </div>
    );
  }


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
        alert('CV envoyés avec succès !');
        setSelectionModel([]);
        closeModal();
      } catch (error) {
        console.error('Erreur lors de l\'envoi des CV :', error);   
        alert('Erreur lors de l\'envoi des CV.');
      } finally {
        setLoadingAction(false);
      }
    };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header Card */}
      {/* <div className="bg-white rounded-2xl shadow-xl p-6 mb-6 border border-gray-100">
        <div className="flex items-center gap-3 mb-4">
          <button
            onClick={() => {navigate(-1)}}
            className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
            title="Retour"
          >
            <ArrowLeft size={22} />
          </button>
          <h1 className="text-3xl font-bold text-gray-900">Étudiants Éligibles</h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span className="px-4 py-2 bg-blue-500 text-white rounded-full font-semibold text-sm">
            Domaine: {domaine}
          </span>
          <span className="px-4 py-2 bg-blue-500 text-white rounded-full font-semibold text-sm">
            Niveau: {niveau}
          </span>
          <span className="px-4 py-2 bg-gray-200 text-gray-700 rounded-full font-semibold text-sm">
            {students.length} étudiant(s)
          </span>
          {offerTitle && (
            <span className="text-gray-600 text-sm ml-2">
              Offre: <strong>{offerTitle}</strong>
            </span>
          )}
        </div>
      </div> */}


      {/* DataGrid Card */}
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100">
        {/* Action Bar */}
        {selectionModel.length > 0 && (
          <div className="bg-blue-50 border-b border-blue-200 p-4">
            <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
              <p className="text-blue-900 font-bold text-lg">
                {selectionModel.length} étudiant(s) sélectionné(s)
              </p>

              <div className="flex flex-wrap gap-2">
                <Button
                  onClick={handleAssignToStage}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center gap-2 shadow-md"
                >
                  <UserCheck size={18} />
                  Assigner au stage
                </Button>
                
                <Button
                  onClick={handleAssignToOffreStage}
                  className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium flex items-center gap-2 shadow-md"
                >
                  <Send size={18} />
                  Envoyer CV
                </Button>


                <button
                  onClick={() => setSelectionModel([])}
                  className="px-4 py-2 bg-white text-gray-700 border-2 border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                >
                  Annuler
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Table Header */}
        <div className="p-4 border-b border-gray-200 bg-gray-50">
          <h2 className="text-xl font-bold text-gray-900">
            Liste des Étudiants ({students.length})
          </h2>
          <p className="text-sm text-gray-600 mt-1">
            Les étudiants déjà en stage ne peuvent pas être sélectionnés
          </p>
        </div>

        {/* DataGrid */}
        <Box sx={{  }}>
          <DataGrid
            rows={students.map(s => ({ ...s, id: s.id }))}
            columns={columns}
            loading={loading}
            
            // Pagination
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

            // Filtrage
            filterMode="client"
            filterModel={filters.filterModel}
            onFilterModelChange={(newFilterModel) => {
              setFilters(prev => ({
                ...prev,
                filterModel: newFilterModel
              }));
            }}

            // Sélection
            checkboxSelection
            disableRowSelectionOnClick
            isRowSelectable={(params) => !params.row.has_stage}
            // rowSelectionModel={selectionModel}
            onRowSelectionModelChange={(newSelection) => {
              // MUI v6 peut retourner soit un tableau, soit un objet { type, ids: Set }
              let ids: number[];
              
              if (Array.isArray(newSelection)) {
                // MUI v5 ou mode compatible
                ids = newSelection.map(id => typeof id === 'number' ? id : parseInt(String(id)));
              } else if (newSelection && typeof newSelection === 'object' && 'ids' in newSelection) {
                // MUI v6 format
                const idsSet = newSelection.ids instanceof Set ? newSelection.ids : new Set();
                ids = Array.from(idsSet).map(id => typeof id === 'number' ? id : parseInt(String(id)));
              } else {
                ids = [];
              }
              
              setSelectionModel(ids);
            }}

            // Style des lignes
            getRowClassName={(params) => 
              params.row.has_stage ? 'bg-gray-100 opacity-75' : ''
            }

            // Toolbar
            slots={{
              toolbar: GridToolbar
            }}
            slotProps={{
              toolbar: {
                showQuickFilter: true,
                quickFilterProps: { debounceMs: 500 }
              }
            }}

            // Customization
            sx={{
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


         <SendCVModal
                  open={showModal && modalAction === 'sendCV'}
                  selectedCount={selectionModel.length}
                  onClose={closeModal}
                  onSend={handleSendEmail}
                />

        {/* Footer */}
        <div className="p-4 bg-gray-50 border-t border-gray-200">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <p className="text-sm text-gray-600">
              Affichage de <span className="font-bold text-gray-900">{students.length}</span> étudiant(s)
            </p>

            <button
              onClick={() => {navigate(-1)}}
              className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-medium flex items-center gap-2"
            >
              <ArrowLeft size={18} />
              Retour aux offres
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminStudentsSpecialite;