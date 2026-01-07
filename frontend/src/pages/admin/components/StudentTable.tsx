/**
 * Composant Table pour afficher une liste d'étudiants
 * Amélioré avec style moderne, filtres et tri
 */
import React from 'react';
import { Eye, Mail, User } from 'lucide-react';
import DataTable, { Column } from '../../../components/common/DataTable';
import ActionButton from '../../../components/common/ActionButton';
import type { Student } from '../types';

interface StudentTableProps {
  students: Student[];
  onView?: (student: Student) => void;
  onSelect?: (studentId: string, selected: boolean) => void;
  selectedIds?: Set<string>;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  onSort?: (field: string) => void;
  loading?: boolean;
  pagination?: {
    currentPage: number;
    totalPages: number;
    totalItems: number;
    pageSize: number;
    onPageChange: (page: number) => void;
    onPageSizeChange?: (size: number) => void;
  };
}

const StudentTable: React.FC<StudentTableProps> = ({
  students,
  onView,
  onSelect,
  selectedIds = new Set(),
  loading = false,
  pagination,
}) => {
  const columns: Column<Student>[] = [
    {
      key: 'nom_complet',
      label: 'Étudiant',
      sortable: true,
      filterable: true,
      render: (value, row) => (
        <div className="flex items-center gap-3">
          {onSelect && (
            <input
              type="checkbox"
              checked={selectedIds.has(row.id.toString())}
              onChange={(e) => {
                e.stopPropagation();
                onSelect?.(row.id.toString(), e.target.checked);
              }}
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded cursor-pointer"
              onClick={(e) => e.stopPropagation()}
            />
          )}
          <div className="flex items-center">
            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center mr-2">
              <User className="w-4 h-4 text-blue-600" />
            </div>
            <div>
              <div className="text-sm font-semibold text-gray-900">
                {row.nom_complet || `${row.nom || ''} ${row.prenom || ''}`.trim()}
              </div>
              {row.matricule && (
                <div className="text-xs text-gray-500">{row.matricule}</div>
              )}
            </div>
          </div>
        </div>
      ),
    },
    {
      key: 'email',
      label: 'Email',
      sortable: true,
      filterable: true,
      render: (value) => (
        <div className="flex items-center text-sm text-gray-700">
          <Mail className="w-4 h-4 mr-2 text-gray-400" />
          {value || '-'}
        </div>
      ),
    },
    {
      key: 'niveau',
      label: 'Niveau',
      sortable: true,
      filterable: true,
      render: (value) => (
        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-800">
          {value || 'N/A'}
        </span>
      ),
    },
    {
      key: 'idProgramme',
      label: 'Spécialité',
      sortable: true,
      filterable: true,
      render: (value) => (
        <span className="text-sm text-gray-700">{value || 'N/A'}</span>
      ),
    },
    {
      key: 'has_stage',
      label: 'Statut',
      sortable: true,
      filterable: true,
      render: (value) => (
        <span
          className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${
            value
              ? 'bg-green-100 text-green-800'
              : 'bg-gray-100 text-gray-800'
          }`}
        >
          {value ? 'En stage' : 'Disponible'}
        </span>
      ),
    },
  ];

  if (onView) {
    columns.push({
      key: 'actions',
      label: 'Actions',
      sortable: false,
      filterable: false,
      align: 'right',
      render: (_, row) => (
        <div className="flex items-center justify-end gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onView(row);
            }}
            className="inline-flex items-center gap-1 px-3 py-1.5 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            title="Voir les détails"
          >
            <Eye className="w-4 h-4" />
            Voir
          </button>
        </div>
      ),
    });
  }

  return (
    <DataTable<Student>
      data={students}
      columns={columns}
      loading={loading}
      pagination={pagination}
      searchable={true}
      searchPlaceholder="Rechercher un étudiant..."
      emptyMessage="Aucun étudiant trouvé"
      stickyHeader={true}
      striped={true}
      hoverable={true}
    />
  );
};

export default StudentTable;
