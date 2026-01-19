// import React, { useState, useEffect, useMemo, useRef } from 'react';
// import { GridColDef } from '@mui/x-data-grid';
// import { GenericTable } from './components/GenericTable';
// import apiService from './apiserver';
// import { Company, CompanyForm, PaginatedResponse } from './types';
// import {
//   Plus,
//   Trash2,
//   Building2,
//   Mail,
//   Phone,
//   X,
//   Loader2,
//   Download,
// } from 'lucide-react';
// import { Button } from '../Etudiant/SharedUI';
// import { useNavigate } from 'react-router-dom';

// export default function AdminCompany() {
//   const [companies, setCompanies] = useState<Company[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [pageSize, setPageSize] = useState(10);
//   const [totalItems, setTotalItems] = useState(0);
//   const [filters, setFilters] = useState<Record<string, any>>({});

//   const [showModal, setShowModal] = useState(false);
//   const [modalMode, setModalMode] = useState<'add' | 'edit'>('add');
//   const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);
//   const [newCompany, setNewCompany] = useState<Partial<Company>>({ email: '' });

//   const [importLoading, setImportLoading] = useState(false);
//   const fileInputRef = useRef<HTMLInputElement>(null);

//   const navigate = useNavigate();

//   /* ================= FETCH ================= */
//   const fetchCompanies = async () => {
//     try {
//       setLoading(true);
//       const params = {
//         page: currentPage,
//         page_size: pageSize,
//         ...filters,
//       };

//       const response = await apiService.getCompanies(params) as PaginatedResponse<Company>;
//       setCompanies(response.results || []);
//       setTotalItems(response.pagination?.count || 0);
//     } catch (error) {
//       console.error(error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchCompanies();
//   }, [currentPage, pageSize, filters]);

//   /* ================= ACTIONS ================= */
//   const handleDelete = async (id: string) => {
//     if (!confirm('Êtes-vous sûr de vouloir supprimer cette entreprise ?')) return;
//     try {
//       await apiService.deleteCompany(id);
//       fetchCompanies();
//     } catch {
//       alert('Erreur lors de la suppression');
//     }
//   };

//   const handleAdd = () => {
//     setModalMode('add');
//     setNewCompany({ email: '' });
//     setShowModal(true);
//   };

//   const handleSaveCompany = async () => {
//     if (!newCompany.email) {
//       alert('Email requis');
//       return;
//     }

//     try {
//       if (modalMode === 'add') {
//         await apiService.createCompany(newCompany as CompanyForm);
//         alert('Entreprise ajoutée');
//       }
//       setShowModal(false);
//       fetchCompanies();
//     } catch {
//       alert('Erreur lors de la sauvegarde');
//     }
//   };

//   const handleImportExcel = async (e: React.ChangeEvent<HTMLInputElement>) => {
//     if (!e.target.files?.length) return;
//     try {
//       setImportLoading(true);
//       await apiService.importEntreprises(e.target.files[0]);
//       alert('Importation réussie');
//       fetchCompanies();
//     } catch {
//       alert('Erreur import Excel');
//     } finally {
//       setImportLoading(false);
//       e.target.value = '';
//     }
//   };

//   /* ================= COLUMNS ================= */
//   const columns: GridColDef<Company>[] = useMemo(() => [
//     {
//       field: 'Entreprise_d_accueil',
//       headerName: "Entreprise d’accueil",
//       flex: 1,
//       renderCell: (p) => (
//         <div className="flex items-center gap-2">
//           <Building2 className="w-4 h-4 text-blue-600" />
//           <span className="font-medium">{p.value}</span>
//         </div>
//       ),
//     },
//     {
//       field: 'Nom_premiere_personne_responsable',
//       headerName: 'Responsable',
//       flex: 1,
//     },
//     {
//       field: 'tel',
//       headerName: 'Téléphone',
//       flex: 1,
//       renderCell: (p) => (
//         <span className="flex items-center gap-1 text-sm">
//           <Phone className="w-3 h-3" /> {p.value}
//         </span>
//       ),
//     },
//     {
//       field: 'email',
//       headerName: 'Email',
//       flex: 1,
//       renderCell: (p) => (
//         <span className="flex items-center gap-1 text-sm">
//           <Mail className="w-3 h-3" /> {p.value}
//         </span>
//       ),
//     },
//     {
//       field: 'actions',
//       headerName: 'Actions',
//       flex: 1,
//       sortable: false,
//       filterable: false,
//       renderCell: (p) => (
//         <div className="flex gap-3">
//           <button
//             onClick={() => navigate(`/admin/admin-EntrepriseCreateOffre/${p.row.id}`)}
//             className="px-3 py-1 text-xs font-medium text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100"
//           >
//             Créer offre
//           </button>
//           <button
//             onClick={() => handleDelete(p.row.id)}
//             className="text-red-600 hover:text-red-800"
//           >
//             <Trash2 className="w-4 h-4" />
//           </button>
//         </div>
//       ),
//     },
//   ], []);

//   /* ================= RENDER ================= */
//   return (
//     <div className="min-h-screen p-6 bg-gradient-to-br from-gray-50 to-gray-100">

//       {/* HEADER */}
//       <div className="mb-8">
//         <div className="flex items-center gap-3">
//           <Building2 className="w-8 h-8 text-blue-600" />
//           <h1 className="text-3xl font-bold text-gray-800">
//             Liste des entreprises
//           </h1>
//         </div>
//         <p className="text-gray-600 mt-1">
//           Gestion des entreprises partenaires et des offres de stage
//         </p>
//       </div>

//       {/* ACTION BAR */}
//       <div className="flex justify-between items-center mb-6 bg-white p-4 rounded-xl shadow-sm">
//         <div className="flex gap-3">
//           <button
//             onClick={handleAdd}
//             className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
//           >
//             <Plus className="w-4 h-4 mr-2" />
//             Nouvelle entreprise
//           </button>

//           <Button
//             variant="primary"
//             onClick={() => fileInputRef.current?.click()}
//             className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
//           >
//             {importLoading
//               ? <Loader2 className="w-4 h-4 mr-2 animate-spin" />
//               : <Download className="w-4 h-4 mr-2" />
//             }
//             Importer Excel
//           </Button>
//         </div>

//         <span className="text-sm text-gray-500">
//           Total : <strong>{totalItems}</strong> entreprises
//         </span>
//       </div>

//       <input
//         type="file"
//         ref={fileInputRef}
//         accept=".xlsx,.xls"
//         onChange={handleImportExcel}
//         className="hidden"
//       />

//       {/* TABLE */}
//       <div className="bg-white rounded-2xl shadow-sm p-4">
//         <GenericTable
//           rows={companies}
//           columns={columns}
//           loading={loading}
//           pagination={{ total: totalItems, page: currentPage - 1, pageSize }}
//           onPageChange={(p) => setCurrentPage(p + 1)}
//           onPageSizeChange={(s) => setPageSize(s)}
//           filterMode="server"
//           onFilterModelChange={(model) => {
//             const f: Record<string, any> = {};
//             model.items.forEach(i => i.value && (f[i.field] = i.value));
//             setFilters(f);
//             setCurrentPage(1);
//           }}
//         />
//       </div>

//       {/* MODAL */}
//       {showModal && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
//           <div className="bg-white w-full max-w-xl rounded-3xl p-6 shadow-xl">
//             <div className="flex justify-between mb-4">
//               <h3 className="text-xl font-bold">Ajouter une entreprise</h3>
//               <button onClick={() => setShowModal(false)}>
//                 <X className="w-6 h-6" />
//               </button>
//             </div>

//             <div className="space-y-4">
//               <input
//                 type="email"
//                 value={newCompany.email || ''}
//                 onChange={(e) => setNewCompany({ ...newCompany, email: e.target.value })}
//                 placeholder="Email"
//                 className="w-full px-4 py-2 border rounded-lg"
//               />

//               <div className="flex justify-end gap-3">
//                 <button
//                   onClick={() => setShowModal(false)}
//                   className="px-4 py-2 bg-gray-200 rounded-lg"
//                 >
//                   Annuler
//                 </button>
//                 <button
//                   onClick={handleSaveCompany}
//                   className="px-4 py-2 bg-blue-600 text-white rounded-lg"
//                 >
//                   Enregistrer
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//     </div>
//   );
// }


import React, { useState, useEffect, useMemo } from 'react';
import { DataGrid, GridColDef, GridToolbar } from '@mui/x-data-grid';
import apiService from './apiserver';
import { Company, OfferDetails, CompanyDetailsType } from './types';
import { 
  Plus, 
  Trash2, 
  Building2, 
  Mail, 
  Phone, 
  User, 
  FileText, 
  ChevronLeft,
  ExternalLink,
  AlertCircle,
  Briefcase,
  CheckCircle,
  FileCheck,
  Search
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../Etudiant/SharedUI';
import { Paper, Box } from '@mui/material';

interface FilterOptions {
  page: number;
  pageSize: number;
  filterModel: any;
}

// ---------------- Company List ----------------
const CompanyList: React.FC<{ onSelectCompany: (company: Company) => void }> = ({ onSelectCompany }) => {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [totalItems, setTotalItems] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [deleteLoading, setDeleteLoading] = useState<string | null>(null);
  const navigate = useNavigate();

  const [filters, setFilters] = useState<FilterOptions>({
    page: 0,
    pageSize: 10,
    filterModel: { items: [] }
  });

  const fetchCompanies = async () => {
    try {
      setLoading(true);
      const data = await apiService.getCompanies({ 
        page: currentPage + 1, // L'API attend 1-indexed, MUI est 0-indexed
        search: searchQuery || undefined 
      });
      setCompanies(data.results || []);
      setTotalItems(data.pagination?.count || 0);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { 
    fetchCompanies(); 
  }, [currentPage, pageSize, searchQuery]);

  const handleDelete = async (id: string) => {
    if (!window.confirm('Êtes-vous sûr de vouloir supprimer cette entreprise ? Cette action est irréversible.')) return;
    
    try {
      setDeleteLoading(id);
      await apiService.deleteCompany(id);
      fetchCompanies();
    } catch (error) {
      console.error('Erreur suppression:', error);
      alert('Erreur lors de la suppression');
    } finally {
      setDeleteLoading(null);
    }
  };

  const handleAddCompany = () => {
    navigate('/admin/entreprises/nouveau');
  };

  const getConventionStatus = (accord: string) => {
    switch (accord) {
      case 'oui':
        return { label: 'Convention signée', color: 'bg-green-100 text-green-800', icon: CheckCircle };
      case 'non':
        return { label: 'À signer', color: 'bg-amber-100 text-amber-800', icon: AlertCircle };
      case 'en_cours':
        return { label: 'En cours', color: 'bg-blue-100 text-blue-800', icon: FileCheck };
      default:
        return { label: 'Inconnu', color: 'bg-gray-100 text-gray-800', icon: AlertCircle };
    }
  };

  const columns: GridColDef<Company>[] = useMemo(() => [
    {
      field: 'Entreprise_d_accueil',
      headerName: "Entreprise",
      flex: 1.5,
      minWidth: 200,
      renderCell: (params) => (
        <div className="flex items-center gap-3">
          <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
            <Building2 className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="font-semibold text-gray-900">{params.value}</div>
            <div className="text-xs text-gray-500">
              <div className="flex items-center gap-1">
                <User className="w-3 h-3" />
                {params.row.Nom_premiere_personne_responsable}
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      field: 'accord_Convention',
      headerName: 'Convention',
      flex: 1,
      minWidth: 120,
      renderCell: (params) => {
        const status = getConventionStatus(params.value);
        const Icon = status.icon;
        return (
          <div className={`flex items-center gap-2 px-3 py-1 rounded-full ${status.color}`}>
            <Icon className="w-3 h-3" />
            <span className="text-xs font-medium">{status.label}</span>
          </div>
        );
      },
    },
    {
      field: 'contact',
      headerName: 'Contact',
      flex: 1,
      minWidth: 180,
      renderCell: (params) => (
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-sm">
            <Mail className="w-3 h-3 text-gray-400" />
            <span className="text-gray-700 truncate">{params.row.email || 'Non renseigné'}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Phone className="w-3 h-3 text-gray-400" />
            <span className="text-gray-700">{params.row.tel || 'Non renseigné'}</span>
          </div>
        </div>
      ),
    },
    {
      field: 'fonction',
      headerName: 'Fonction',
      flex: 1,
      minWidth: 120,
      renderCell: (params) => (
        <div className="text-gray-700">
          {params.value || 'Non spécifié'}
        </div>
      ),
    },
    {
      field: 'actions',
      headerName: 'Actions',
      flex: 1,
      minWidth: 180,
      sortable: false,
      filterable: false,
      renderCell: (params) => (
        <div className="flex gap-2">
          <button
            onClick={() => onSelectCompany(params.row)}
            className="px-4 py-2 text-sm font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors flex items-center gap-2"
          >
            <ExternalLink className="w-4 h-4" />
            Détails
          </button>
          <button
            onClick={() => handleDelete(params.row.id!)}
            disabled={deleteLoading === params.row.id}
            className="px-3 py-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            title="Supprimer l'entreprise"
          >
            {deleteLoading === params.row.id ? (
              <div className="w-4 h-4 border-2 border-red-600 border-t-transparent rounded-full animate-spin" />
            ) : (
              <Trash2 className="w-4 h-4" />
            )}
          </button>
        </div>
      ),
    },
  ], [onSelectCompany, deleteLoading]);

  return (
    <div className="w-100 bg-white rounded-2xl shadow-lg p-6 mb-8 border border-gray-100">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
            <Building2 className="w-7 h-7 text-blue-600" />
            Gestion des entreprises partenaires
          </h2>
          <p className="text-gray-600 mt-1">
            Consultez et gérez les entreprises partenaires de stage
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          {/* Search Bar */}
          
          
          <Button
            onClick={handleAddCompany}
            className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800"
          >
            <Plus className="w-4 h-4" />
            Nouvelle entreprise
          </Button>
        </div>
      </div>

      {/* Stats */}
      
        
        
        
       
    

      {/* Table */}
      <Paper elevation={1} className="rounded-xl overflow-hidden">
        <Box sx={{  width: '100%' }}>
          <DataGrid
            rows={companies.map(company => ({
              ...company,
              id: company.id || `temp-${Math.random()}`
            }))}
            columns={columns}
            loading={loading}
            pageSizeOptions={[10, 20, 50]}
            paginationModel={{
              page: currentPage,
              pageSize: pageSize,
            }}
            onPaginationModelChange={(model) => {
              setCurrentPage(model.page);
              setPageSize(model.pageSize);
            }}
            filterMode="client"
            filterModel={filters.filterModel}
            onFilterModelChange={(model) =>
              setFilters((p) => ({
                ...p,
                filterModel: model,
                page: 0,
              }))
            }
            slots={{ toolbar: GridToolbar }}
            disableRowSelectionOnClick
            rowCount={totalItems}
            paginationMode="server"
            sx={{
              '& .MuiDataGrid-columnHeaders': {
                backgroundColor: '#f9fafb',
                fontWeight: 'bold',
              },
              '& .MuiDataGrid-row:hover': {
                backgroundColor: '#f3f4f6',
              },
              '& .MuiDataGrid-cell': {
                padding: '0 16px',
              },
              '& .MuiDataGrid-virtualScroller': {
                minHeight: '200px',
              },
            }}
          />
        </Box>
      </Paper>
    </div>
  );
};

// ---------------- Company Details ----------------
const CompanyDetails: React.FC<{ 
  company: Company;
  onBack: () => void;
}> = ({ company, onBack }) => {
  const [details, setDetails] = useState<CompanyDetailsType | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'info' | 'offers'>('info');

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        setLoading(true);
        const data = await apiService.getCompanyDetails(company.id!);
        setDetails(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
  }, [company]);

  const getConventionStatus = (accord: string) => {
    switch (accord) {
      case 'oui':
        return { label: 'Convention signée', color: 'bg-green-100 text-green-800', icon: CheckCircle };
      case 'non':
        return { label: 'À signer', color: 'bg-amber-100 text-amber-800', icon: AlertCircle };
      case 'en_cours':
        return { label: 'En cours', color: 'bg-blue-100 text-blue-800', icon: FileCheck };
      default:
        return { label: 'Inconnu', color: 'bg-gray-100 text-gray-800', icon: AlertCircle };
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!details) {
    return (
      <div className="text-center py-12">
        <AlertCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-gray-500 mb-2">Aucun détail disponible</h3>
        <p className="text-gray-400">Impossible de charger les informations de l'entreprise</p>
      </div>
    );
  }

  const conventionStatus = getConventionStatus(details.accord_Convention);
  const Icon = conventionStatus.icon;

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
      {/* Header with back button */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={onBack}
          className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
          Retour à la liste
        </button>
        <div className={`flex items-center gap-2 px-4 py-2 ${conventionStatus.color} rounded-lg`}>
          <Icon className="w-4 h-4" />
          <span className="font-medium">{conventionStatus.label}</span>
        </div>
      </div>

      {/* Company Header */}
      <div className="flex items-start gap-6 mb-8 p-4 bg-gradient-to-r from-blue-50 to-gray-50 rounded-xl border">
        <div className="flex-shrink-0 w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
          <Building2 className="w-10 h-10 text-white" />
        </div>
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{details.Entreprise_d_accueil}</h1>
          <div className="flex flex-wrap gap-4 text-gray-600">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4" />
              <span className="font-medium">{details.Nom_premiere_personne_responsable}</span>
            </div>
            {details.fonction && (
              <div className="flex items-center gap-2">
                <Briefcase className="w-4 h-4" />
                <span>{details.fonction}</span>
              </div>
            )}
          </div>
        </div>
        <div className="flex flex-col items-end">
          <div className="text-center mb-2">
            <div className="text-2xl font-bold text-blue-700">{details.nombre_offres || 0}</div>
            <div className="text-sm text-gray-500">offres publiées</div>
          </div>
          <Button
            onClick={() => setActiveTab('offers')}
            className="bg-blue-600 hover:bg-blue-700"
          >
            <ExternalLink className="w-4 h-4" />
            Voir les offres
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 mb-6">
        <div className="flex gap-6">
          <button
            onClick={() => setActiveTab('info')}
            className={`pb-3 px-1 font-medium transition-colors ${
              activeTab === 'info'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <span className="flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Informations générales
            </span>
          </button>
          <button
            onClick={() => setActiveTab('offers')}
            className={`pb-3 px-1 font-medium transition-colors ${
              activeTab === 'offers'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <span className="flex items-center gap-2">
              <Briefcase className="w-4 h-4" />
              Offres de stage ({details.offres_details?.length || 0})
            </span>
          </button>
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === 'info' ? (
        <div className="space-y-8">
          {/* Contact Information */}
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Contact & Convention</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className=" border border-green-200 rounded-xl p-4">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <Mail className="w-5 h-5 text-green-600" />
                  </div>
                  <span className="text-sm font-medium text-green-700">Email professionnel</span>
                </div>
                <p className={`text-lg font-semibold text-green-900 ${!details.email ? 'italic text-gray-500' : ''}`}>
                  {details.email || 'Non renseigné'}
                </p>
              </div>
              
              <div className=" border border-purple-200 rounded-xl p-4">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 rounded-lg">
                    <Phone className="w-5 h-5 text-purple-600" />
                  </div>
                  <span className="text-sm font-medium text-purple-700">Téléphone</span>
                </div>
                <p className={`text-lg font-semibold text-purple-900 ${!details.tel ? 'italic text-gray-500' : ''}`}>
                  {details.tel || 'Non renseigné'}
                </p>
              </div>
            </div>
          </div>

          {/* Additional Information */}
          {details.commentaire && (
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-6">Commentaires & Notes</h3>
              <div className=" border border-amber-200 rounded-xl p-6">
                <p className="text-gray-700 whitespace-pre-line">{details.commentaire}</p>
              </div>
            </div>
          )}

          {/* Offers Summary */}
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Synthèse des offres</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className=" border border-green-200 rounded-xl p-6">
                <div className="text-center">
                  <div className="text-4xl font-bold text-green-800 mb-2">
                    {details.nombre_offres || 0}
                  </div>
                  <div className="text-green-700 font-medium">Total offres</div>
                </div>
              </div>
              
            </div>
          </div>
        </div>
      ) : (
       <div className="space-y-3">
  {details.offres_details && details.offres_details.length > 0 ? (
    <div className="border border-gray-200 rounded-lg overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead>
            <tr className="bg-gray-50">
              <th className="px-3 py-2 text-left text-xs font-medium text-gray-500">Sujet</th>
            </tr>
          </thead>
          <tbody>
            {details.offres_details.map((offer: OfferDetails, index) => (
              <tr 
                key={offer.id} 
                className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}
              >
                <td className="px-3 py-2">
                  <div className="text-sm font-medium text-gray-900">{offer.sujet_Stage}</div>
                </td>
              
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="px-3 py-2 bg-gray-50 border-t border-gray-200 text-xs text-gray-500">
        {details.offres_details.length} offre(s)
      </div>
    </div>
  ) : (
    <div className="text-center py-4 border border-dashed border-gray-300 rounded-lg">
      <Briefcase className="w-8 h-8 text-gray-300 mx-auto mb-1" />
      <p className="text-sm text-gray-500">Aucune offre de stage</p>
    </div>
  )}
</div>
      )}
    </div>
  );
};

// ---------------- Page principale ----------------
export default function AdminDetailsOffreEntreprise() {
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);

  return (
    <div className="min-h-screen p-6 bg-gradient-to-b from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto">
        {!selectedCompany ? (
          <CompanyList onSelectCompany={setSelectedCompany} />
        ) : (
          <CompanyDetails 
            company={selectedCompany} 
            onBack={() => setSelectedCompany(null)} 
          />
        )}
      </div>
    </div>
  );
}