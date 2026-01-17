import React, { useState, useEffect } from 'react';
import apiService from './apiserver';
import type { Offer } from './types';
import { Eye, Check, X, Trash2 } from 'lucide-react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Box from '@mui/material/Box';
import { DataGrid, GridColDef, GridToolbar } from '@mui/x-data-grid';
import Chip from '@mui/material/Chip';
import { useNavigate } from 'react-router-dom';

export default function AdminOffre() {
  const [offers, setOffers] = useState<Offer[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ page: 0, pageSize: 10 });
  const [updatingStatus, setUpdatingStatus] = useState<number | null>(null);
  const [deletingOffer, setDeletingOffer] = useState<number | null>(null);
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

  useEffect(() => { fetchOffers(); }, [filters.page, filters.pageSize]);

  const handleViewClick = (offer: Offer) => {
    navigate('/admin/students-specialite', { state: { domaine: offer.domaine, niveau: offer.niveauDemande, offerId: offer.id } });
  };

  const handleStatusChange = async (offer: Offer) => {
    if (offer.status === 'public') return toast.info('Offre déjà publique');
    try {
      setUpdatingStatus(offer.id);
      await apiService.updateOfferStatus(offer.id, 'public');
      setOffers(prev => prev.map(o => o.id === offer.id ? { ...o, status: 'public' } : o));
      toast.success('Offre rendue publique');
    } catch (err: any) {
      toast.error('Erreur lors du changement de statut');
    } finally {
      setUpdatingStatus(null);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Supprimer cette offre ?')) return;
    try {
      setDeletingOffer(id);
      await apiService.deleteOffer(id);
      setOffers(prev => prev.filter(o => o.id !== id));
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

  const columns: GridColDef<Offer>[] = [
    { field: 'entreprise', headerName: 'Entreprise', flex: 1 },
    { field: 'sujet_Stage', headerName: 'Titre', flex: 1.5 },
    { field: 'domaine', headerName: 'Domaine', flex: 1 },
    {
      field: 'niveauDemande', headerName: 'Niveau', flex: 0.7,
      renderCell: (p) => <Chip label={p.value} color={getNiveauColor(p.value)} size="small" />
    },
    { field: 'duree', headerName: 'Durée', flex: 0.8 },
    {
      field: 'remunerer', headerName: 'Rémunéré', flex: 0.7,
      renderCell: (p) => p.value ? <Check className="text-green-600" /> : <X className="text-red-600" />
    },
    {
      field: 'actions', headerName: 'Actions', flex: 0.8, sortable: false, filterable: false,
      renderCell: (p) => (
        <div className="flex gap-2">
          <button onClick={() => handleViewClick(p.row)} className="p-2 text-blue-600 hover:bg-blue-50 rounded transition-colors"><Eye size={16} /></button>
          {/* <button onClick={() => handleStatusChange(p.row)} disabled={updatingStatus === p.row.id} className="p-2 text-green-600 hover:bg-green-50 rounded transition-colors"><Check size={16} /></button> */}
          <button onClick={() => handleDelete(p.row.id)} disabled={deletingOffer === p.row.id} className="p-2 text-red-600 hover:bg-red-50 rounded transition-colors"><Trash2 size={16} /></button>
        </div>
      )
    }
  ];

  return (
    <div className="p-6 min-h-screen bg-gray-50">
      <ToastContainer />
      <h1 className="text-2xl font-bold text-gray-800 mb-4 border-b pb-2">Liste des Offres</h1>
      <Box className="rounded-2xl overflow-hidden  border border-gray-200 bg-white">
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
          slotProps={{ toolbar: { showQuickFilter: true, quickFilterProps: { debounceMs: 500 } } }}
          sx={{
            '& .MuiDataGrid-row:hover': { backgroundColor: '#e0f2ff', transition: '0.2s' },
            '& .MuiDataGrid-columnHeaders': { backgroundColor: '#f3f4f6', fontWeight: 700 },
            '& .MuiDataGrid-footerContainer': { backgroundColor: '#f9fafb' }
          }}
        />
      </Box>
    </div>
  );
}
