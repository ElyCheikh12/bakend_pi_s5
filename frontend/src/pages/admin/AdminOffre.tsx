import React, { useState, useEffect } from 'react';
import apiService from './apiserver';
import type { Offer } from './types';
import {
  Check,
  X,
  Trash2,
  Briefcase,
  Info,
  Edit,
  Edit2,
  Eye,
  ArrowLeft,
  UserCheck,
  Users,
  FileText,
  Building2,
  Clock,
  GraduationCap
} from 'lucide-react';
import { toast } from 'react-toastify';
import Box from '@mui/material/Box';
import { DataGrid, GridColDef, GridToolbar } from '@mui/x-data-grid';
import Chip from '@mui/material/Chip';
import { useNavigate } from 'react-router-dom';
import Button from '@mui/material/Button';
import {
  Tooltip,
  IconButton,
  Typography,
  Paper,
  Dialog,
  DialogTitle,
  DialogContent,
  Tabs,
  Tab
} from '@mui/material';
import AdminStudentsSpecialite from './AdminStudentsSpecialtite';
import { EntrepriseCreateOffre } from './EntrepriseCreateOffre';


export default function AdminOffre() {
  const [offers, setOffers] = useState<Offer[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ page: 0, pageSize: 10 });
  const [updatingStatus, setUpdatingStatus] = useState<number | null>(null);
  const [deletingOffer, setDeletingOffer] = useState<number | null>(null);
  const [selectedOffer, setSelectedOffer] = useState<Offer | null>(null);
  const [showOffersList, setShowOffersList] = useState(true);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [offerToEdit, setOfferToEdit] = useState<Offer | null>(null);
  const [activeTab, setActiveTab] = useState(0); // 0: Formulaire, 1: Étudiants
  const navigate = useNavigate();

  const fetchOffers = async () => {
    try {
      setLoading(true);
      const res = await apiService.getOffers({ page: filters.page + 1, page_size: filters.pageSize });
      const results = Array.isArray(res.results) ? res.results : Array.isArray(res) ? res : [];
      setOffers(results.map(o => ({ ...o, status: o.status || 'prive' })));
    } catch (err: any) {
      console.error(err);
      toast.error('Erreur lors du chargement des offres');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOffers();
  }, [filters.page, filters.pageSize]);

  const handleViewClick = (offer: Offer) => {
    setSelectedOffer(offer);
    setShowOffersList(false);
    setActiveTab(0); // Par défaut, afficher le formulaire
  };

  const handleEditClick = (offer: Offer) => {
    setOfferToEdit(offer);
    setEditModalOpen(true);
  };

  const handleEditSuccess = (updatedOffer: any) => {
    // Mettre à jour la liste des offres
    setOffers(prev => prev.map(o =>
      o.id === updatedOffer.id ? { ...o, ...updatedOffer } : o
    ));

    // Si l'offre sélectionnée est celle qui a été modifiée, la mettre à jour aussi
    if (selectedOffer && selectedOffer.id === updatedOffer.id) {
      setSelectedOffer(updatedOffer);
    }

    setEditModalOpen(false);
    setOfferToEdit(null);
    toast.success('Offre mise à jour avec succès');
  };

  const handleEditClose = () => {
    setEditModalOpen(false);
    setOfferToEdit(null);
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Supprimer cette offre ?')) return;
    try {
      setDeletingOffer(id);
      await apiService.deleteOffer(id);
      setOffers(prev => prev.filter(o => o.id !== id));
      if (selectedOffer?.id === id) {
        setSelectedOffer(null);
        setShowOffersList(true);
      }
      toast.success('Offre supprimée');
    } catch (err: any) {
      toast.error('Erreur lors de la suppression');
    } finally {
      setDeletingOffer(null);
    }
  };

  const getNiveauColor = (niveau: string) => {
    switch (niveau) {
      case 'L1': return 'primary';
      case 'L2': return 'success';
      case 'L3': return 'secondary';
      default: return 'default';
    }
  };

  const handleBackToList = () => {
    setSelectedOffer(null);
    setShowOffersList(true);
  };

  const columns: GridColDef<Offer>[] = [
    {
      field: 'entreprise',
      headerName: 'Entreprise',
      flex: 1.2,
      renderCell: (params) => (
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center border border-slate-200 shadow-sm transition-transform hover:scale-110 duration-300">
            <Building2 size={16} className="text-slate-600" />
          </div>
          <span className="font-semibold text-slate-700 tracking-tight">{params.value}</span>
        </div>
      )
    },
    {
      field: 'sujet_Stage',
      headerName: 'Titre',
      flex: 1.5,
      renderCell: (params) => (
        <div className="flex items-center gap-2 group cursor-pointer" title={params.value}>
          <div className="w-1.5 h-6 bg-brand-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
          <span className="font-medium text-slate-900 truncate group-hover:text-brand-600 transition-colors">
            {params.value}
          </span>
        </div>
      )
    },
    {
      field: 'domaine',
      headerName: 'Domaine',
      flex: 1,
      renderCell: (params) => (
        <div className="flex items-center gap-2 overflow-hidden">
          <span className="text-slate-500 text-sm italic truncate">
            {Array.isArray(params.value) ? params.value.join(', ') : params.value}
          </span>
        </div>
      )
    },
    {
      field: 'niveauDemande',
      headerName: 'Niveau',
      flex: 0.6,
      renderCell: (params) => (
        <div className="flex justify-center w-full">
          <Chip
            label={params.value}
            sx={{
              bgcolor: getNiveauColor(params.value) === 'primary' ? '#eff6ff' :
                getNiveauColor(params.value) === 'success' ? '#f0fdf4' : '#fef2f2',
              color: getNiveauColor(params.value) === 'primary' ? '#2563eb' :
                getNiveauColor(params.value) === 'success' ? '#16a34a' : '#dc2626',
              borderColor: 'transparent',
              fontWeight: 800,
              fontSize: '0.7rem',
              height: 24,
              '& .MuiChip-label': { px: 1.5 }
            }}
            size="small"
          />
        </div>
      )
    },
    {
      field: 'status',
      headerName: 'Statut',
      flex: 0.8,
      renderCell: (params) => {
        const isPublic = params.value?.toLowerCase() === 'public';
        return (
          <div className="flex items-center gap-1.5 px-2 py-1 rounded-full border shadow-xs"
            style={{
              backgroundColor: isPublic ? '#ecfdf5' : '#f8fafc',
              borderColor: isPublic ? '#10b981' : '#e2e8f0',
              color: isPublic ? '#047857' : '#64748b'
            }}>
            <div className={`w-1.5 h-1.5 rounded-full ${isPublic ? 'bg-emerald-500 animate-pulse' : 'bg-slate-400'}`} />
            <span className="text-[10px] font-black uppercase tracking-wider">
              {params.value}
            </span>
          </div>
        );
      }
    },
    {
      field: 'remunerer',
      headerName: 'Rémunération',
      flex: 1,
      renderCell: (params) => {
        const val = params.value;
        let label = 'NON';
        let bg = '#fef2f2';
        let border = '#fecaca';
        let text = '#991b1b';

        if (val === 'remunere') {
          label = 'OUI';
          bg = '#eff6ff';
          border = '#bfdbfe';
          text = '#1e40af';
        } else if (val === 'a_negocier') {
          label = 'À NÉGOCIER';
          bg = '#fffbeb';
          border = '#fde68a';
          text = '#92400e';
        }

        return (
          <div className="inline-flex items-center rounded-md px-2 py-1 text-xs font-bold border shadow-sm"
            style={{ backgroundColor: bg, borderColor: border, color: text }}>
            {label}
          </div>
        );
      }
    },
    {
      field: 'View',
      headerName: 'Action',
      flex: 0.9,
      sortable: false,
      filterable: false,
      renderCell: (params) => (
        <Tooltip title={`Voir détails et candidats`}>
          <Button
            variant="contained"
            size="small"
            onClick={() => handleViewClick(params.row)}
            sx={{
              textTransform: 'none',
              fontSize: '0.7rem',
              fontWeight: 700,
              backgroundColor: '#4f46e5',
              backgroundImage: 'linear-gradient(135deg, #4f46e5 0%, #3730a3 100%)',
              '&:hover': {
                backgroundColor: '#3730a3',
                transform: 'translateY(-1px)',
                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
              },
              borderRadius: '0.75rem',
              boxShadow: 'none',
              transition: 'all 0.2s',
              px: 2,
              height: 32
            }}
            startIcon={<Eye size={14} />}
          >
            Détails
          </Button>
        </Tooltip>
      )
    },
    {
      field: 'actions',
      headerName: '',
      width: 100,
      sortable: false,
      filterable: false,
      renderCell: (params: any) => (
        <div className="flex gap-1">
          <Tooltip title="Modifier l'offre">
            <IconButton
              size="small"
              onClick={() => handleEditClick(params.row)}
              sx={{ color: '#6366f1', '&:hover': { bgcolor: '#eef2ff' } }}
            >
              <Edit size={16} />
            </IconButton>
          </Tooltip>
          <Tooltip title="Supprimer l'offre">
            <IconButton
              size="small"
              onClick={() => handleDelete(params.row.id)}
              disabled={deletingOffer === params.row.id}
              sx={{ color: '#ef4444', '&:hover': { bgcolor: '#fef2f2' } }}
            >
              <Trash2 size={16} />
            </IconButton>
          </Tooltip>
        </div>
      )
    }
  ];

  // Afficher le formulaire ET les étudiants côte à côte
  if (selectedOffer && !showOffersList) {
    return (
      <div className="p-6 bg-gray-50 min-h-screen">
        {/* Header avec bouton retour */}
        <div className="mb-6 bg-white rounded-2xl shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <Button
                variant="outlined"
                startIcon={<ArrowLeft size={18} />}
                onClick={handleBackToList}
                sx={{
                  textTransform: 'none',
                  borderRadius: '0.75rem',
                  borderColor: '#e5e7eb',
                  color: '#4b5563',
                  '&:hover': {
                    borderColor: '#d1d5db',
                    backgroundColor: '#f9fafb'
                  }
                }}
              >
                Retour à la liste
              </Button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  {selectedOffer.entreprise} - {selectedOffer.sujet_Stage}
                </h1>
                <p className="text-gray-600 mt-1">
                  Gestion complète de l'offre de stage
                </p>
              </div>
            </div>

            <div className="flex gap-2">
              <Button
                variant="outlined"
                startIcon={<Edit size={16} />}
                onClick={() => handleEditClick(selectedOffer)}
                sx={{
                  textTransform: 'none',
                  borderRadius: '0.75rem',
                }}
              >
                Modifier
              </Button>

              <Chip
                label={Array.isArray(selectedOffer.domaine) ? selectedOffer.domaine.join(', ') : selectedOffer.domaine}
                color="primary"
                variant="outlined"
              />
              <Chip
                label={`Niveau ${selectedOffer.niveauDemande}`}
                color="secondary"
                variant="outlined"
              />
              <Chip
                label={selectedOffer.duree}
                variant="outlined"
              />
            </div>
          </div>

          {/* Navigation par onglets */}
          <Paper className="mb-6" elevation={0} sx={{ backgroundColor: '#f9fafb', border: '1px solid #e5e7eb' }}>
            <Tabs
              value={activeTab}
              onChange={(e, newValue) => setActiveTab(newValue)}
              indicatorColor="primary"
              textColor="primary"
              variant="fullWidth"
              sx={{
                borderBottom: '1px solid #e5e7eb',
                '& .MuiTab-root': {
                  textTransform: 'none',
                  fontSize: '0.95rem',
                  fontWeight: 500,
                }
              }}
            >
              <Tab
                icon={<FileText size={18} />}
                iconPosition="start"
                label="Détails de l'offre"
              />
              <Tab
                icon={<UserCheck size={18} />}
                iconPosition="start"
                label={`Étudiants éligibles`}
              />
            </Tabs>
          </Paper>
        </div>

        {/* Contenu principal - Deux colonnes */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Colonne 1: Formulaire de l'offre */}
          <div className={`transition-all duration-300 ${activeTab === 0 ? 'block' : 'hidden lg:block'}`}>
            <Paper className="h-full rounded-2xl shadow-sm border border-gray-200 overflow-hidden flex flex-col">
              <div className="p-4 border-b border-gray-200 bg-gray-50">
                <div className="flex items-center gap-2">
                  <FileText className="text-blue-600 w-5 h-5" />
                  <h2 className="text-lg font-semibold text-gray-900">Détails de l'offre</h2>
                </div>
                <p className="text-sm text-gray-600 mt-1">
                  Informations complètes de l'offre de stage
                </p>
              </div>

              <div className="flex-1 overflow-auto p-6">
                {/* Formulaire EntrepriseCreateOffre en mode lecture seule - REVERTED STYLE */}
                <EntrepriseCreateOffre
                  offerId={selectedOffer.id}
                  onClose={handleBackToList}
                  isEmbedded={true}
                  readOnly={true}
                />
              </div>
            </Paper>
          </div>

          {/* Colonne 2: Liste des étudiants */}
          <div className={`transition-all duration-300 ${activeTab === 1 ? 'block' : 'hidden lg:block'}`}>
            <Paper className="h-full rounded-2xl shadow-sm border border-gray-200 overflow-hidden flex flex-col">
              <div className="p-4 border-b border-gray-200 bg-gray-50">
                <div className="flex items-center gap-2">
                  <Users className="text-green-600 w-5 h-5" />
                  <h2 className="text-lg font-semibold text-gray-900">Étudiants éligibles</h2>
                </div>
                <p className="text-sm text-gray-600 mt-1">
                  Étudiants correspondant aux critères de l'offre
                </p>
              </div>

              <div className="flex-1 min-h-0">
                <AdminStudentsSpecialite
                  domaine={Array.isArray(selectedOffer.domaine) ? selectedOffer.domaine : [selectedOffer.domaine]}
                  niveau={selectedOffer.niveauDemande}
                  offerId={String(selectedOffer.id)}
                  entreprise={selectedOffer.entreprise}
                  sujetStage={selectedOffer.sujet_Stage}
                  isEmbedded={true}
                  onClose={handleBackToList}
                />
              </div>
            </Paper>
          </div>

          {/* Bouton pour basculer entre les onglets sur mobile */}
          <div className="lg:hidden fixed bottom-6 right-6 z-10">
            <Button
              variant="contained"
              color="primary"
              onClick={() => setActiveTab(activeTab === 0 ? 1 : 0)}
              sx={{
                borderRadius: '50%',
                width: 56,
                height: 56,
                minWidth: 0,
                boxShadow: 3,
              }}
            >
              {activeTab === 0 ? <UserCheck size={24} /> : <FileText size={24} />}
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Modal d'édition */}
      <Dialog
        open={editModalOpen}
        onClose={handleEditClose}
        maxWidth="lg"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: '2rem',
            maxHeight: '90vh',
            overflow: 'hidden',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)'
          }
        }}
      >
        <DialogTitle sx={{
          p: 0,
          borderBottom: '1px solid',
          borderColor: 'divider'
        }}>
          <div className="bg-gradient-to-r from-blue-600 to-blue-500 p-6 flex justify-between items-center text-white">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-white/20 rounded-xl backdrop-blur-sm">
                <Edit size={20} />
              </div>
              <div>
                <span className="text-xl font-bold font-display block">Modifier l'offre</span>
                <span className="text-blue-100 text-xs font-medium uppercase tracking-[0.15em]">Édition des paramètres du stage</span>
              </div>
            </div>
            <IconButton
              onClick={handleEditClose}
              sx={{
                color: 'white',
                bgcolor: 'white/10',
                '&:hover': { bgcolor: 'white/20' }
              }}
              size="small"
            >
              <X size={20} />
            </IconButton>
          </div>
        </DialogTitle>

        <DialogContent sx={{ p: 0 }}>
          {offerToEdit && (
            <EntrepriseCreateOffre
              offerId={offerToEdit.id}
              onClose={handleEditClose}
              isEmbedded={true}
              onSuccess={() => {
                fetchOffers();
                handleEditClose();
              }}
            />
          )}
        </DialogContent>
      </Dialog>

      {/* Liste normale des offres */}
      <div className="p-6 md:p-8 h-full bg-gray-50 flex flex-col">
        <div className="mb-8 flex-shrink-0">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 bg-white p-6 rounded-2xl shadow-soft border border-gray-100">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-3 font-display">
                <div className="p-2.5 bg-brand-100 rounded-xl">
                  <Briefcase className="w-6 h-6 text-brand-600" />
                </div>
                Liste des Offres de Stage
              </h1>
              <p className="text-gray-500 mt-1 ml-12">
                Gérez les offres de stage soumises par les entreprises partenaires
              </p>
            </div>
          </div>

          <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-xl mb-4 shadow-sm animate-in fade-in slide-in-from-top-4 duration-500">
            <div className="flex gap-3">
              <Info className="w-6 h-6 text-blue-500 flex-shrink-0" />
              <p className="text-blue-900 text-sm leading-relaxed">
                <strong>Note :</strong> Cette page permet de gérer les offres de stage soumises par les entreprises.
                Cliquez sur "Détails" pour voir les informations complètes et les étudiants éligibles, ou sur l'icône "Modifier" pour éditer une offre.
              </p>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-hidden min-h-0">
          <div className="bg-white rounded-3xl shadow-soft border border-slate-100 overflow-hidden h-full">
            <Box sx={{
              width: '100%',
              height: '100%',
              '& .MuiDataGrid-root': {
                border: 'none',
                fontFamily: 'inherit'
              },
              '& .MuiDataGrid-columnHeaders': {
                backgroundColor: '#f8fafc',
                color: '#475569',
                fontSize: '0.7rem',
                fontWeight: '900',
                textTransform: 'uppercase',
                letterSpacing: '0.15em',
                borderBottom: '2px solid #f1f5f9'
              },
              '& .MuiDataGrid-cell': {
                borderBottom: '1px solid #f8fafc',
                py: 1,
                display: 'flex',
                alignItems: 'center'
              },
              '& .MuiDataGrid-row': {
                transition: 'all 0.2s',
                '&:hover': {
                  backgroundColor: '#f8faff',
                  transform: 'translateY(-1px)',
                  boxShadow: '0 4px 12px -5px rgba(0,0,0,0.05)'
                }
              },
              '& .MuiDataGrid-footerContainer': {
                borderTop: '1px solid #f1f5f9'
              }
            }}>
              <DataGrid
                rows={offers.map(o => ({ ...o, id: o.id }))}
                columns={columns}
                loading={loading}
                paginationMode="server"
                rowCount={offers.length}
                pageSizeOptions={[5, 10, 25]}
                paginationModel={{ page: filters.page, pageSize: filters.pageSize }}
                onPaginationModelChange={model => setFilters({ page: model.page, pageSize: model.pageSize })}
                disableRowSelectionOnClick
                slots={{ toolbar: GridToolbar }}
                slotProps={{
                  toolbar: {
                    showQuickFilter: true,
                    quickFilterProps: { debounceMs: 500 },
                    sx: {
                      p: 2.5,
                      borderBottom: '1px solid #f1f5f9'
                    }
                  }
                }}
              />
            </Box>
          </div>
        </div>
      </div>
    </>
  );
}
