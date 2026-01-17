import React, { useState, useEffect, useMemo } from 'react';
import { GridColDef } from '@mui/x-data-grid';
import { GenericTable } from './components/GenericTable';
import apiService from './apiserver';
import { Company, CompanyForm, PaginatedResponse } from './types';
import {
  Plus,
  Edit2,
  Trash2,
  Building2,
  Mail,
  Phone,
  CheckCircle,
  Calendar,
  X,
  Save,
  Loader2,
  Download,
  ChevronFirst,
  ChevronLeft,
  ChevronRight,
  ChevronLast,
  ChevronUp,
  ChevronDown,
} from 'lucide-react';
import { Button } from '../Etudiant/SharedUI';
import { useNavigate } from 'react-router-dom';

export default function AdminCompany() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [totalItems, setTotalItems] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState<'view' | 'edit' | 'add'>('view');
  const [filters, setFilters] = useState<Record<string, any>>({});

  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);
  const [newCompany, setNewCompany] = useState<Partial<Company>>({
    email: '',
  });
  const [importLoading, setImportLoading] = useState(false);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetchCompanies();
  }, [currentPage, pageSize, searchTerm]);

 const fetchCompanies = async () => {
  try {
    setLoading(true);
    const params: any = {
      page: currentPage,
      page_size: pageSize,
      ...filters, // tous les filtres appliqués
    };

    const response = await apiService.getCompanies(params) as PaginatedResponse<Company>;
    setCompanies(response.results || []);
    setTotalItems(response.pagination?.count || 0);
  } catch (error) {
    console.error(error);
  } finally {
    setLoading(false);
  }
};

useEffect(() => {
fetchCompanies();
},[filters])


  const handleDelete = async (id: string) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer cette entreprise ?')) return;
    try {
      await apiService.deleteCompany(id);
      fetchCompanies();
    } catch (error) {
      console.error(error);
      alert('Erreur lors de la suppression');
    }
  };

  const handleEdit = (company: Company) => {
    setSelectedCompany(company);
    setNewCompany({ ...company });
    setModalMode('edit');
    setShowModal(true);
  };

  const handleAdd = () => {
    setModalMode('add');
    // setNewCompany({ raisonSociale: '', domaineActivite: '', contact: '', email: '' });
    setShowModal(true);
  };

  const handleSaveCompany = async () => {
    try {
      if (!newCompany.email) {
        alert('Renseignez les champs obligatoires');
        return;
      }

      if (modalMode === 'add') {
        await apiService.createCompany(newCompany as CompanyForm);
        alert('Entreprise ajoutée');
      } else if (modalMode === 'edit' && selectedCompany) {
        await apiService.updateCompany(selectedCompany.id, newCompany as Company);
        alert('Entreprise modifiée');
      }
      setShowModal(false);
      fetchCompanies();
    } catch (error) {
      console.error(error);
      alert('Erreur lors de la sauvegarde');
    }
  };

  const handleImportExcel = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    const file = e.target.files[0];
    try {
      setImportLoading(true);
      await apiService.importEntreprises(file);
      alert("Importation Excel réussie ✅");
      fetchCompanies();
    } catch (error) {
      console.error(error);
      alert("Erreur lors de l'import ❌");
    } finally {
      setImportLoading(false);
      e.target.value = "";
    }
  };

  const navigate= useNavigate()
  const columns: GridColDef<Company>[] = useMemo(() => [
    {
      field: 'Entreprise_d_accueil',
      headerName: "Entreprise d'\accueil",
      flex: 1,
      renderCell: (params) => (
        <div className="flex items-center gap-2">
        
          <span>{params.value}</span>
        </div>
      ),
    },
     {
      field: 'Nom_premiere_personne_responsable',
      headerName: 'Nom premiere personne responsable',
      flex: 1,
      renderCell: (params) => (
        <div className="flex items-center gap-2">
         
          <span>{params.value}</span>
        </div>
      ),
    },
    {
      field: 'tel',
      headerName: 'Contact',
      flex: 1,
      renderCell: (params) => (
        <div className="flex flex-col text-sm">
          <span className="flex items-center gap-1"><Phone className="w-3 h-3" /> {params.value}</span>
        </div>
      ),
    },
    {
      field: 'email',
      headerName: 'email',
      flex: 1,
      renderCell: (params) => (
        <div className="flex flex-col text-sm">
          <span className="flex items-center gap-1"><Mail className="w-3 h-3" /> {params.value}</span>
        </div>
      ),
    },
    {
      field: 'fonction',
      headerName: 'Fonction',
      flex: 1,
      renderCell: (params) => (
        <div className="flex flex-col text-sm">
          <span className="flex items-center gap-1"> {params.value}</span>
        </div>
      ),
    },

     {
      field: 'commentaire',
      headerName: 'Commentaire',
      flex: 1,
      renderCell: (params) => (
        <div className="flex flex-col text-sm">
          <span className="flex items-center gap-1"> {params.value}</span>
        </div>
      ),
    },

    {
      field: 'accord_Convention',
      headerName: 'Accord Convention',
      flex: 1,
      renderCell: (params) => (
        <div className="flex flex-col text-sm">
          <span className="flex items-center gap-1">{params.value}</span>
        </div>
      ),
    },

    {
      field: 'actions',
      headerName: 'Actions',
      width: 120,
      sortable: false,
      filterable: false,
      renderCell: (params) => (
        <div className="flex gap-2">
          <button onClick={() => {
            navigate(`/admin/admin-EntrepriseCreateOffre/${params.row.id}`)

          } } className="text-blue-600 hover:text-blue-800">
            <Edit2 className="w-4 h-4" />
          </button>
          <button onClick={() => handleDelete(params.row.id)} className="text-red-600 hover:text-red-800">
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      ),
    },
  ], []);

  return (
    <div className="min-h-screen p-6 bg-gray-50">
      <div className="flex items-center gap-3 mb-6">
        <button
          onClick={handleAdd}
          className="inline-flex items-center px-5 py-3 bg-white text-blue-600 font-semibold rounded-lg hover:bg-blue-50"
        >
          <Plus className="w-5 h-5 mr-2" />
          Nouvelle entreprise
        </button>

        <Button
        variant='primary'
          onClick={() => fileInputRef.current?.click()}
          className="inline-flex items-center px-5 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700"
        >
          {importLoading ? <Loader2 className="w-5 h-5 mr-2 animate-spin" /> : <Download className="w-5 h-5 mr-2" />}
          Importer Excel
        </Button>
        <input
          type="file"
          ref={fileInputRef}
          accept=".xlsx,.xls"
          onChange={handleImportExcel}
          className="hidden"
        />
      </div>

      <GenericTable
          rows={companies}
          columns={columns}
          loading={loading}
          pagination={{ total: totalItems, page: currentPage - 1, pageSize }}
          onPageChange={(p) => setCurrentPage(p + 1)}
          onPageSizeChange={(size) => setPageSize(size)}
          filterMode="server"
          onFilterModelChange={(model) => {
          setFilters(prevFilters => {
            const updatedFilters: Record<string, any> = { ...prevFilters };
            model.items.forEach(item => {
              if (item.value) {
                updatedFilters[item.field] = item.value;
              } else {
                delete updatedFilters[item.field]; // supprimer filtre vide
              }
            });
            setCurrentPage(1);
            return updatedFilters;
          });
        }}


        />



      {/* Modal (vue/ajout/modification) */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900 bg-opacity-50">
          <div className="bg-white w-full max-w-2xl rounded-2xl p-6 relative">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold">{modalMode === 'view' ? 'Détails' : modalMode === 'add' ? 'Ajouter' : 'Modifier'} l'entreprise</h3>
              <button onClick={() => setShowModal(false)}><X className="w-6 h-6" /></button>
            </div>
            {(modalMode === 'add' || modalMode === 'edit') && (
              <div className="space-y-4">
                <input
                  type="text"
                  name="raisonSociale"
                  value={ ''}
                  onChange={(e) => setNewCompany(prev => ({ ...prev, raisonSociale: e.target.value }))}
                  placeholder="Raison sociale"
                  className="w-full px-4 py-2 border rounded"
                />
                <input
                  type="text"
                  name="domaineActivite"
                  value={ ''}
                  onChange={(e) => setNewCompany(prev => ({ ...prev, domaineActivite: e.target.value }))}
                  placeholder="Domaine d'activité"
                  className="w-full px-4 py-2 border rounded"
                />
                <input
                  type="text"
                  name="contact"
                  value={  ''}
                  onChange={(e) => setNewCompany(prev => ({ ...prev, contact: e.target.value }))}
                  placeholder="Contact"
                  className="w-full px-4 py-2 border rounded"
                />
                <input
                  type="email"
                  name="email"
                  value={newCompany.email || ''}
                  onChange={(e) => setNewCompany(prev => ({ ...prev, email: e.target.value }))}
                  placeholder="Email"
                  className="w-full px-4 py-2 border rounded"
                />
                <div className="flex justify-end gap-3 mt-2">
                  <button onClick={() => setShowModal(false)} className="px-4 py-2 bg-gray-200 rounded">Annuler</button>
                  <button onClick={handleSaveCompany} className="px-4 py-2 bg-blue-600 text-white rounded">{modalMode === 'add' ? 'Créer' : 'Enregistrer'}</button>
                </div>
              </div>
            )}
            {modalMode === 'view' && selectedCompany && (
              <div>
                <p><strong>Raison sociale:</strong> {}</p>
                <p><strong>Domaine:</strong> {}</p>
                <p><strong>Contact:</strong> {}</p>
                <p><strong>Email:</strong> {selectedCompany.email}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
