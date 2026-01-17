import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import apiService from './apiserver';
import type { Teacher } from './types';
import { Users, Upload } from 'lucide-react';

import Box from '@mui/material/Box';
import { DataGrid, GridColDef, GridFilterModel, GridToolbar } from '@mui/x-data-grid';
import { Button } from '../Etudiant/SharedUI';
import { Paper } from '@mui/material';
import { error } from 'console';

interface FilterOptions {
  page: number;
  pageSize: number;
  filterModel: GridFilterModel;
}

export default function AdminEnseignant() {
  // ---------------- STATES ----------------
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);

  const [filters, setFilters] = useState<FilterOptions>({
    page: 0,
    pageSize: 10,
    filterModel: { items: [] },
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

  // ---------------- FETCH ----------------
  const fetchEnseignants = useCallback(async () => {
    try {
      setLoading(true);
      const data = await apiService.getEnseignants();
      console.log(data)
      setTeachers(data);
    } catch (err) {
      console.error('Erreur chargement enseignants', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchEnseignants();
  }, [fetchEnseignants]);

  // ---------------- IMPORT EXCEL ----------------
  const handleFileClick = () => fileInputRef.current?.click();

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setUploading(true);
      await apiService.uploadFileXlTeacher(file);
      await fetchEnseignants();
      alert('Importation réussie');
    } catch (err){
      console.log(err);
      alert('Erreur lors de l’importation');
    } finally {
      setUploading(false);
    }
  };

  // ---------------- GRID ----------------
  const columns: GridColDef<Teacher>[] = useMemo(
    () => [
      {
        field: 'id',
        headerName: 'ID',
        width: 80,
        headerAlign: 'center',
        align: 'center',
        flex:1,
      },
      {
        field: 'nom',
        headerName: 'Nom de l’enseignant',
        flex: 1,
        minWidth: 200,
      
      },
    ],
    []
  );

  // ---------------- RENDER ----------------
  return (
    <div className="p-6 space-y-6">
      {/* HEADER */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold flex items-center gap-2 text-gray-800">
          <Users className="w-6 h-6 text-primary-600" />
          Gestion des enseignants
        </h1>

        <div>
          <Button
            variant="primary"
            onClick={handleFileClick}
            disabled={uploading}
          >
            {uploading ? 'Importation...' : 'Importer Excel'}
          </Button>

          <input
            type="file"
            ref={fileInputRef}
            className="hidden"
            accept=".xls,.xlsx"
            onChange={handleFileChange}
          />
        </div>
      </div>

      {/* TABLE */}
      <Paper elevation={1} className="rounded-xl overflow-hidden">
        <Box sx={{ }}>
          <DataGrid
            rows={teachers}
            columns={columns}
            loading={loading}
            // pageSizeOptions={[10, 20, 50]}
            // paginationModel={{
            //   page: filters.page,
            //   pageSize: filters.pageSize,
            // }}
            // onPaginationModelChange={(model) =>
            //   setFilters((p) => ({
            //     ...p,
            //     page: model.page,
            //     pageSize: model.pageSize,
            //   }))
            // }
            // filterMode="server"
            // filterModel={filters.filterModel}
            // onFilterModelChange={(model) =>
            //   setFilters((p) => ({
            //     ...p,
            //     filterModel: model,
            //     page: 0,
            //   }))
            // }
            slots={{ toolbar: GridToolbar }}
            disableRowSelectionOnClick
            sx={{
              '& .MuiDataGrid-columnHeaders': {
                backgroundColor: '#f9fafb',
                fontWeight: 'bold',
              },
              '& .MuiDataGrid-row:hover': {
                backgroundColor: '#f3f4f6',
              },
            }}
          />
        </Box>
      </Paper>
    </div>
  );
}
