import React from 'react';
import { DataGrid, GridColDef, GridFilterModel, GridPaginationModel } from '@mui/x-data-grid';

interface GenericTableProps<T> {
  rows: T[];
  columns: GridColDef<T>[];
  loading?: boolean;
  pagination?: {
    total: number;
    page: number;
    pageSize: number;
  };
  onPageChange?: (page: number) => void;
  onPageSizeChange?: (size: number) => void;
  filterMode?: 'client' | 'server';
  onFilterModelChange?: (model: GridFilterModel) => void;
  onRowClick?: (row: T) => void;
}

export function GenericTable<T>({
  rows,
  columns,
  loading,
  pagination,
  onPageChange,
  onPageSizeChange,
  filterMode = 'client',
  onFilterModelChange,
  onRowClick,
}: GenericTableProps<T>) {
  return (
    <div style={{ width: '100%', height: 500 }}>
      <DataGrid
        rows={rows}
        columns={columns}
        loading={loading}
        paginationMode={pagination ? 'server' : 'client'}
        rowCount={pagination?.total || rows.length}
        paginationModel={{
          pageSize: pagination?.pageSize || 10,
          page: pagination?.page || 0,
        }}
        onPaginationModelChange={(model: GridPaginationModel) => {
          if (model.page !== undefined && onPageChange) onPageChange(model.page);
          if (model.pageSize !== undefined && onPageSizeChange) onPageSizeChange(model.pageSize);
        }}
        filterMode={filterMode}
        onFilterModelChange={onFilterModelChange}
        onRowClick={onRowClick ? (params) => onRowClick(params.row) : undefined}
        autoHeight
        disableRowSelectionOnClick
      />
    </div>
  );
}
