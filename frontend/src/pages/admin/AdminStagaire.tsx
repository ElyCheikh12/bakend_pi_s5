import React, { useState, useEffect, useCallback, useMemo } from 'react';
import apiService from './apiserver';
import type { Stage, PaginatedResponse } from './types';

import {
  FileText,
  Eye,
  CheckCircle,
  XCircle,
  AlertCircle,
  Clock,
  Bell,
  Send,
  X
} from 'lucide-react';

import Box from '@mui/material/Box';
import { DataGrid, GridColDef, GridFilterModel } from '@mui/x-data-grid';

/* ================= TYPES ================= */

interface FilterOptions {
  page: number;
  pageSize: number;
  filterModel: GridFilterModel;
}

/* ================= COMPONENT ================= */

export default function AdminStagaire() {
  const [data, setData] = useState<PaginatedResponse<Stage> | null>(null);
  const [loading, setLoading] = useState(true);
  const [modalDocumentType, setModalDocumentType] = useState<'convention' | 'attestation' | null>(null);
const [messageBody, setMessageBody] = useState('');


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
      
      // Convertir le filterModel en paramètres backend
      const params: any = {
        page: filters.page + 1, // Backend attend page 1-based
        page_size: filters.pageSize,
      };

      // Traiter chaque filtre
      filters.filterModel.items.forEach(filter => {
        if (filter.value !== undefined && filter.value !== '') {
          const field = filter.field;
          const operator = filter.operator;
          const value = filter.value;

          // Mapper les champs vers les paramètres backend
          if (field === 'matricule') {
            params.matricule = value;
          } else if (field === 'idProgramme') {
            params.specialty = value;
          } else if (field === 'etudiant' || field === 'entreprise') {
            // Recherche générale
            params.search = value;
          } else if (field === 'statut') {
            params.status = value;
          } else if (field === 'documents') {
            params.documentType = value;
          }
          else if (field === 'niveau') {
            params.niveau = value;
          }
        }
      });

      const res = await apiService.getInternships(params);
      console.log(res);
      setData(res);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, [filters]);

 

  useEffect(() => {

   
    fetchStages();
  }, [fetchStages]);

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

  const handleView = (stage: Stage) => {
    console.log('Voir stage', stage);
  };

  const handleReminder = async (type: 'convention' | 'attestation') => {
    if (!selectedStage) return;
    // try {
    //   setSending(true);
    //   await apiService.sendReminderWithBody(selectedStage.id, type);
    //   alert('Rappel envoyé');
    //   setShowModal(false);
    // } catch (e) {
    //   alert('Erreur envoi rappel');
    // } finally {
    //   setSending(false);
    // }
  };


  const handleCancelStage = useCallback(async (studentId: number) => {
      if (!confirm(`Êtes-vous sûr de vouloir annuler le stage de  ?`)) {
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

  /* ================= DATAGRID ================= */

  const rows = (data?.results || []).map(s => ({ ...s, id: s.id }));

  const columns: GridColDef<Stage>[] = useMemo(() => [
    {
      field: 'etudiant',
      headerName: 'Étudiant',
      flex: 1.5,
      filterable: true,
      renderCell: p => (
        <div>
          <div className="font-medium">{p.row.etudiant}</div>
          <div className="text-xs text-gray-500">{p.row.matricule}</div>
        </div>
      )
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
      headerName: 'contact entrprise',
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
      headerName: 'enseignant',
      flex: 1,
      filterable: true,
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
}



,

    {
      field: 'actions',
      headerName: 'Actions',
      flex: 1,
      sortable: false,
      filterable: false,
      renderCell: (p) => (
        <div className="flex gap-1">
          {/* <button onClick={() => handleView(p.row)} title="Voir">
            <Eye className="w-5 h-5 text-gray-600 hover:text-blue-600" />
          </button> */}
          {/* <button onClick={() => { setSelectedStage(p.row); setShowModal(true); }} title="Rappel">
            <Bell className="w-5 h-5 text-orange-600 hover:text-orange-700" />
          </button> */}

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
  ], []);

  /* ================= RENDER ================= */

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="bg-white rounded-xl shadow p-4">

        <h1 className="text-2xl font-bold flex items-center gap-2 mb-4">
          <FileText /> Gestion des stagiaires
        </h1>

        <Box sx={{ width: '100%', height: 650 }}>
          <DataGrid
            rows={rows}
            columns={columns}
            loading={loading}
            
            // Pagination côté serveur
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

            // Filtrage côté serveur
            filterMode="server"
            filterModel={filters.filterModel}
            onFilterModelChange={(newFilterModel) => {
              setFilters(prev => ({
                ...prev,
                filterModel: newFilterModel,
                page: 0 // Reset à la première page lors du filtrage
              }));
            }}

            // Options
            disableRowSelectionOnClick
            slots={{
              toolbar: () => null // ou utilisez GridToolbar pour plus d'options
            }}
          />
        </Box>
      </div>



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


      {/* ================= MODAL ================= */}
      {/* {showModal && selectedStage && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md">
            <div className="flex justify-between mb-4">
              <h3 className="font-bold">Rappels documents</h3>
              <button onClick={() => setShowModal(false)}><X /></button>
            </div>

            {!selectedStage.has_convention && (
              <button
                disabled={sending}
                onClick={() => handleReminder('convention')}
                className="w-full mb-2 px-4 py-2 bg-orange-100 hover:bg-orange-200 rounded flex justify-between"
              >
                Rappel Convention <Send />
              </button>
            )}

            {!selectedStage.has_attestation && (
              <button
                disabled={sending}
                onClick={() => handleReminder('attestation')}
                className="w-full px-4 py-2 bg-red-100 hover:bg-red-200 rounded flex justify-between"
              >
                Rappel Attestation <Send />
              </button>
            )}
          </div>
        </div>
      )} */}
    </div>
  );
}