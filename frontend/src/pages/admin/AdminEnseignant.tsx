import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import apiService from './apiserver';
import type { Teacher, PaginatedResponse } from './types';
import { Users, Eye, X, Building, Send } from 'lucide-react';
import Box from '@mui/material/Box';
import { DataGrid, GridColDef, GridFilterModel, GridToolbar, GridRowSelectionModel } from '@mui/x-data-grid';
import { Button } from '@mui/material';
import SendCVModal from './SendCVModal';

interface FilterOptions {
  page: number;
  pageSize: number;
  filterModel: GridFilterModel;
}

export default function AdminEnseignant() {
  // ---------------- STATES ----------------
  const [teachers, setTeachers] = useState<PaginatedResponse<Teacher> | null>(null);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState<FilterOptions>({
    page: 0,
    pageSize: 10,
    filterModel: { items: [] },
  });
  const [showModal, setShowModal] = useState(false);
  const [modalAction, setModalAction] = useState<'assign' | 'sendCV'>('assign');
  const [companyName, setCompanyName] = useState('');
  const [loadingAction, setLoadingAction] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

 


  // ---------------- FETCH TEACHERS ----------------
  const fetchEnseignants = useCallback(async () => {
    try {
      setLoading(true);
      const params: any = { page: filters.page + 1, page_size: filters.pageSize };
      filters.filterModel.items.forEach((filter) => {
        if (filter.value && filter.field === 'nom') params.search = filter.value;
      });
      const data = await apiService.getEnseignants(params);
      setTeachers(data);
    } catch (err) {
      console.error('Erreur chargement enseignants', err);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => { fetchEnseignants(); }, [fetchEnseignants]);

  // ---------------- ACTIONS ----------------
  const handleView = useCallback((token: string) => {
    window.open(`/partage-profil/${token}`, '_blank');
  }, []);

  const handleCancelStage = useCallback(async (teacherId: number) => {
    if (!confirm('Annuler le stage de cet enseignant ?')) return;
    try {
      setLoading(true);
      await apiService.cancelTeacherStage(teacherId);
      await fetchEnseignants();
      alert('Stage annulé');
    } catch {
      alert('Erreur annulation stage');
    } finally {
      setLoading(false);
    }
  }, [fetchEnseignants]);

 

  const handleFileClick = () => fileInputRef.current?.click();
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]; if (!file) return;
    try {
      setUploading(true);
      await apiService.uploadFileXlTeacher(file);
      await fetchEnseignants();
      alert('Import réussi');
    } catch {
      alert('Erreur import');
    } finally {
      setUploading(false);
    }
  };

  const handleImportTeacher = async () => {
    try {
      const res = await apiService.importTeacher();
      setTeachers(res);
      alert('Import enseignants réussi');
    } catch (err) {
      console.error(err);
      alert('Erreur import enseignants');
    }
  };

  // ---------------- GRID ----------------
  const rows = teachers?.results ?? [];
  const pagination = teachers?.pagination;

  const columns: GridColDef<Teacher>[] = useMemo(() => [
    { field: 'id', headerName: 'ID', width: 90 },
    { field: 'nom', headerName: 'Nom', flex: 1 },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 180,
      sortable: false,
      renderCell: (params) => (
        <div className="flex gap-2">
          <button onClick={() => handleView(String(params.row.id))}>
            <Eye className="w-5 h-5 text-blue-600" />
          </button>
          {params.row.id && (
            <button onClick={() => handleCancelStage(params.row.id)}>
              <X className="w-5 h-5 text-red-600" />
            </button>
          )}
        </div>
      ),
    },
  ], [handleView, handleCancelStage]);

  // ---------------- RENDER ----------------
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold flex gap-2 mb-4">
        <Users /> Gestion des Enseignants
      </h1>

      {/* Import Excel */}
      <div className="mb-4 flex gap-2">
        <Button variant="contained" color="primary" onClick={handleFileClick} disabled={uploading}>
          {uploading ? 'Importation...' : 'Importer Excel'}
        </Button>
        <input type="file" ref={fileInputRef} className="hidden" accept=".xls,.xlsx" onChange={handleFileChange} />
        <Button variant="contained" color="secondary" onClick={handleImportTeacher}>Importer depuis API</Button>
      </div>

      {/* DataGrid */}
      <Box sx={{ height: 650 }}>
        <DataGrid
          rows={rows}
          columns={columns}
          loading={loading}
          paginationMode="server"
          rowCount={pagination?.count || 0}
          paginationModel={{ page: filters.page, pageSize: filters.pageSize }}
          onPaginationModelChange={(model) => setFilters((p) => ({ ...p, page: model.page, pageSize: model.pageSize }))}
          filterMode="server"
          filterModel={filters.filterModel}
          onFilterModelChange={(model) => setFilters((p) => ({ ...p, filterModel: model, page: 0 }))}
          checkboxSelection
        />
      </Box>

    </div>
  );
}

