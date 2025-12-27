import React, { useState, useEffect } from 'react';
import apiService from './apiserver';
import { Company, CompanyForm } from './types';
import {
  Search,
  Plus,
  Edit2,
  Trash2,
  Eye,
  Building2,
  MapPin,
  Mail,
  Phone,
  Globe,
  Users,
  Briefcase,
  CheckCircle,
  XCircle,
  ChevronLeft,
  ChevronRight,
  X,
  Save,
} from 'lucide-react';

export default function AdminCompany() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [verifiedFilter, setVerifiedFilter] = useState<'all' | 'verified' | 'unverified'>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  
  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState<'view' | 'edit' | 'add'>('view');
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);
  const [newCompany, setNewCompany] = useState<Partial<Company>>({
    raisonSociale: '',
    domaineActivite: '',
    contact: '',
    email: '',
    // is_verified: false,
  });

  useEffect(() => {
    fetchCompanies();
  }, [currentPage, searchTerm, verifiedFilter]);

  const fetchCompanies = async () => {
    try {
      setLoading(true);
      const params: any = {
        page: currentPage,
        search: searchTerm || undefined,
        is_verified: verifiedFilter === 'verified' ? true : verifiedFilter === 'unverified' ? false : undefined,
      };
      
      const response = await apiService.getCompanies(params);
      setCompanies(response);
    } catch (error) {
      console.error('Erreur lors du chargement des entreprises:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer cette entreprise ?')) return;
    
    try {
      await apiService.deleteCompany(id);
      fetchCompanies();
    } catch (error) {
      console.error('Erreur lors de la suppression:', error);
      alert('Erreur lors de la suppression');
    }
  };

  const handleView = (company: Company) => {
    setSelectedCompany(company);
    setModalMode('view');
    setShowModal(true);
  };

  const handleAddCompany = () => {
    setNewCompany({
      raisonSociale: '',
      domaineActivite: '',
      contact: '',
      email: '',
    //   is_verified: false,
    });
    setModalMode('add');
    setShowModal(true);
  };

  const handleSaveCompany = async () => {
    try {
      // Validation basique
      if (!newCompany.raisonSociale || !newCompany.email) {
        alert('Veuillez remplir les champs obligatoires (Raison sociale et Email)');
        return;
      }

      if (modalMode === 'add') {
        const com= {
            raisonSociale :newCompany.raisonSociale,
            email:newCompany.email,
            contact:newCompany.contact,
            domaineActivite:newCompany.domaineActivite,
            user_type:"entreprise",
            password:"12345"
        }

        await apiService.createCompany(com as CompanyForm);
        
        alert('Entreprise ajoutée avec succès');
      } else if (modalMode === 'edit' && selectedCompany) {
        await apiService.updateCompany(selectedCompany.id, newCompany as Company);
        alert('Entreprise modifiée avec succès');
      }

      setShowModal(false);
      fetchCompanies(); // Rafraîchir la liste
    } catch (error) {
      console.error('Erreur lors de la sauvegarde:', error);
      alert('Erreur lors de la sauvegarde');
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    
    setNewCompany(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }));
  };

  const handleEdit = (company: Company) => {
    setSelectedCompany(company);
    setNewCompany({ ...company });
    setModalMode('edit');
    setShowModal(true);
  };

  // Render modal content based on mode
  const renderModalContent = () => {
    if (modalMode === 'view' && selectedCompany) {
      return (
        <div className="space-y-6">
          {/* En-tête */}
          <div className="flex items-start space-x-4">
            <div className="flex-1">
              <h4 className="text-lg font-semibold text-gray-900">
                {selectedCompany.raisonSociale}
              </h4>
              <p className="text-sm text-gray-500">{selectedCompany.domaineActivite}</p>
              {/* {selectedCompany.is_verified && (
                <span className="inline-flex items-center mt-2 px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full">
                  <CheckCircle className="w-3 h-3 mr-1" />
                  Entreprise vérifiée
                </span>
              )} */}
            </div>
          </div>

          {/* Informations */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-500">Contact</label>
              <p className="mt-1 text-sm text-gray-900">{selectedCompany.contact}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Email</label>
              <p className="mt-1 text-sm text-gray-900">{selectedCompany.email}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Domaine d'activité</label>
              <p className="mt-1 text-sm text-gray-900">{selectedCompany.domaineActivite}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Statut</label>
              <p className="mt-1 text-sm text-gray-900">
                {/* {selectedCompany.is_verified ? 'Vérifiée' : 'Non vérifiée'} */}
              </p>
            </div>
          </div>
        </div>
      );
    } else if (modalMode === 'add' || modalMode === 'edit') {
      return (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Raison sociale <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="raisonSociale"
                value={newCompany.raisonSociale || ''}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="Nom de l'entreprise"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Domaine d'activité
              </label>
              <input
                type="text"
                name="domaineActivite"
                value={newCompany.domaineActivite || ''}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="Informatique, Commerce..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Contact
              </label>
              <input
                type="text"
                name="contact"
                value={newCompany.contact || ''}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="Personne à contacter"
              />
            </div>

            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                name="email"
                value={newCompany.email || ''}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="email@entreprise.com"
                required
              />
            </div>

            <div className="col-span-2">
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  name="is_verified"
                //   checked={newCompany.is_verified || false}
                  onChange={handleInputChange}
                  className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                />
                <span className="text-sm font-medium text-gray-700">
                  Entreprise vérifiée
                </span>
              </label>
            </div>
          </div>
        </div>
      );
    }
  };

  // Render modal title based on mode
  const getModalTitle = () => {
    switch (modalMode) {
      case 'view':
        return 'Détails de l\'entreprise';
      case 'add':
        return 'Ajouter une entreprise';
      case 'edit':
        return 'Modifier l\'entreprise';
      default:
        return 'Détails';
    }
  };

  // Render modal buttons based on mode
  const renderModalButtons = () => {
    switch (modalMode) {
      case 'view':
        return (
          <>
            <button
              onClick={() => handleEdit(selectedCompany!)}
              className="px-4 py-2 text-sm font-medium text-white bg-primary-600 border border-transparent rounded-md hover:bg-primary-700"
            >
              <Edit2 className="w-4 h-4 inline mr-1" />
              Modifier
            </button>
            <button
              onClick={() => setShowModal(false)}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
            >
              Fermer
            </button>
          </>
        );
      case 'add':
      case 'edit':
        return (
          <>
            <button
              onClick={handleSaveCompany}
              className="px-4 py-2 text-sm font-medium text-white bg-primary-600 border border-transparent rounded-md hover:bg-primary-700"
            >
              <Save className="w-4 h-4 inline mr-1" />
              {modalMode === 'add' ? 'Ajouter' : 'Enregistrer'}
            </button>
            <button
              onClick={() => setShowModal(false)}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
            >
              Annuler
            </button>
          </>
        );
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-6 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Gestion des Entreprises</h1>
          <p className="text-gray-600 mt-1">
            Liste des entreprises partenaires et historique des collaborations ..
          </p>
        </div>
        <button
          onClick={handleAddCompany}
          className="inline-flex items-center px-4 py-2 bg-primary- text-black font-medium rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
        >
          <Plus className="w-5 h-5 mr-2" />
          Ajouter une entreprise
        </button>
      </div>

      {/* Filtres et Actions */}
      <div className="bg-white rounded-lg shadow-md p-4 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Recherche */}
          <div className="md:col-span-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Rechercher par nom, ville..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Filtre Secteur */}
          <div>
            {/* <select
              value={sectorFilter}
              onChange={(e) => setSectorFilter(e.target.value as CompanySector | '')}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="">Tous les secteurs</option>
              {sectors.map((sector) => (
                <option key={sector.value} value={sector.value}>
                  {sector.label}
                </option>
              ))}
            </select> */}
          </div>

          {/* Filtre Vérification */}
          <div>
            <select
              value={verifiedFilter}
              onChange={(e) => setVerifiedFilter(e.target.value as any)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="all">Toutes</option>
              <option value="verified">Vérifiées</option>
              <option value="unverified">Non vérifiées</option>
            </select>
          </div>
        </div>
      </div>

      {/* Statistiques Rapides */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total</p>
              <p className="text-2xl font-bold text-gray-900">
                {companies.length}
              </p>
            </div>
            <Building2 className="w-10 h-10 text-primary-600" />
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Vérifiées</p>
              <p className="text-2xl font-bold text-green-600">
                {/* {companies.filter((c) => c.is_verified).length} */}
              </p>
            </div>
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Non vérifiées</p>
              <p className="text-2xl font-bold text-orange-600">
                {/* {companies.filter((c) => !c.is_verified).length} */}
              </p>
            </div>
            <XCircle className="w-10 h-10 text-orange-600" />
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Offres actives</p>
              <p className="text-2xl font-bold text-blue-600">
                {/* {companies.reduce((sum, c) => sum + c.offers_count, 0)} */}
              </p>
            </div>
            <Briefcase className="w-10 h-10 text-blue-600" />
          </div>
        </div>
      </div>

      {/* Liste des Entreprises */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
          </div>
        ) : companies.length === 0 ? (
          <div className="text-center py-12">
            <Building2 className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">Aucune entreprise trouvée</p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Entreprise
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Secteur
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Localisation
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Contact
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Offres
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Stagiaires
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Statut
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {companies.map((company) => (
                    <tr key={company.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          {/* {company.logo ? ( */}
                            {/* <img
                              src={company.logo}
                              alt={company.name}
                              className="w-10 h-10 rounded-lg object-cover"
                            />
                          ) : ( */}
                            <div className="w-10 h-10 bg-gray-200 rounded-lg flex items-center justify-center">
                              <Building2 className="w-6 h-6 text-gray-400" />
                            </div>
                          {/* )} */}
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900">
                              {company.raisonSociale}
                            </div>
                            <div className="text-sm text-gray-500">
                              {company.domaineActivite}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="px-2 py-1 text-xs font-medium bg-purple-100 text-purple-800 rounded">
                          {/* {getSectorLabel(company.sector)} */}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        <div className="flex items-center">
                          <MapPin className="w-4 h-4 mr-1" />
                          {company.contact}, {company.email}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        <div className="space-y-1">
                          <div className="flex items-center">
                            <Mail className="w-4 h-4 mr-1" />
                            {company.email}
                          </div>
                          <div className="flex items-center">
                            <Phone className="w-4 h-4 mr-1" />
                            {company.contact}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        <div className="flex items-center">
                          <Briefcase className="w-4 h-4 mr-1 text-blue-600" />
                          {/* {company.offers_count} */}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        <div className="flex items-center">
                          <Users className="w-4 h-4 mr-1 text-green-600" />
                          {/* {company.internships_count} */}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {/* {company.is_verified ? (
                          <span className="px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full flex items-center w-fit">
                            <CheckCircle className="w-3 h-3 mr-1" />
                            Vérifiée
                          </span>
                        ) : (
                          <span className="px-2 py-1 text-xs font-medium bg-orange-100 text-orange-800 rounded-full flex items-center w-fit">
                            <XCircle className="w-3 h-3 mr-1" />
                            Non vérifiée
                          </span>
                        )} */}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <div className="flex items-center justify-end space-x-2">
                          <button
                            onClick={() => handleView(company)}
                            className="text-blue-600 hover:text-blue-900"
                            title="Voir"
                          >
                            <Eye className="w-5 h-5" />
                          </button>
                          <button
                            onClick={() => {
                                // handleVerify(company.id, company.is_verified)
                            }}
                            // className={company.is_verified ? 'text-orange-600 hover:text-orange-900' : 'text-green-600 hover:text-green-900'}
                            // title={company.is_verified ? 'Retirer la vérification' : 'Vérifier'}
                          >
                            {/* {company.is_verified ? (
                              <XCircle className="w-5 h-5" />
                            ) : ( */}
                              <CheckCircle className="w-5 h-5" />
                            {/* )} */}
                          </button>
                          <button
                            onClick={() => {
                                //  handleDelete(company.id);
                                 }
                                }
                            className="text-red-600 hover:text-red-900"
                            title="Supprimer"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="bg-white px-4 py-3 border-t border-gray-200 sm:px-6">
              <div className="flex items-center justify-between">
                <div className="text-sm text-gray-700">
                  Page <span className="font-medium">{currentPage}</span> sur{' '}
                  <span className="font-medium">{totalPages}</span>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    className="px-3 py-1 border border-gray-300 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                    disabled={currentPage === totalPages}
                    className="px-3 py-1 border border-gray-300 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Modal Détails */}
      {showModal && selectedCompany && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:p-0">
            <div
              className="fixed inset-0 transition-opacity bg-gray-500 bg-opacity-75"
              onClick={() => setShowModal(false)}
            />
            
            <div className="relative inline-block w-full max-w-3xl p-6 my-8 overflow-hidden text-left align-middle transition-all transform bg-white shadow-xl rounded-2xl">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-900">
                  Détails de l'entreprise
                </h3>
                <button
                  onClick={() => setShowModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="space-y-6">
                {/* En-tête */}
                <div className="flex items-start space-x-4">
                  
                  <div className="flex-1">
                    <h4 className="text-lg font-semibold text-gray-900">
                      {selectedCompany.id}
                    </h4>
                    <p className="text-sm text-gray-500">{
                    
                    // getSectorLabel(selectedCompany.sector)
                    }</p>
                    {/* {selectedCompany.is_verified && (
                      <span className="inline-flex items-center mt-2 px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full">
                        <CheckCircle className="w-3 h-3 mr-1" />
                        Entreprise vérifiée
                      </span>
                    )} */}
                  </div>
                </div>

                {/* Informations */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-500">Adresse</label>
                    <p className="mt-1 text-sm text-gray-900">{selectedCompany.contact}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Ville / Pays</label>
                    <p className="mt-1 text-sm text-gray-900">
                      {/* {selectedCompany.city}, {selectedCompany.country} */}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Personne de contact</label>
                    {/* <p className="mt-1 text-sm text-gray-900">{selectedCompany.contact_person}</p> */}
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Email de contact</label>
                    {/* <p className="mt-1 text-sm text-gray-900">{selectedCompany.contact_email}</p> */}
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Téléphone</label>
                    {/* <p className="mt-1 text-sm text-gray-900">{selectedCompany.contact_phone}</p> */}
                  </div>
                  {/* {selectedCompany.website && (
                    <div>
                      <label className="text-sm font-medium text-gray-500">Site web</label>
                      <a
                        href={selectedCompany.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 text-sm text-blue-600 hover:text-blue-800 flex items-center"
                      >
                        <Globe className="w-4 h-4 mr-1" />
                        Visiter le site
                      </a>
                    </div>
                  )} */}
                </div>

                {/* Description */}
                <div>
                  <label className="text-sm font-medium text-gray-500">Description</label>
                  {/* <p className="mt-1 text-sm text-gray-900">{selectedCompany.description}</p> */}
                </div>

                {/* Statistiques */}
                <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <Briefcase className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <p className="text-2xl font-bold text-blue-600">
                      {/* {selectedCompany.offers_count} */}
                    </p>
                    <p className="text-sm text-gray-600">Offres actives</p>
                  </div>
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <Users className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <p className="text-2xl font-bold text-green-600">
                      {/* {selectedCompany.internships_count} */}
                    </p>
                    <p className="text-sm text-gray-600">Stagiaires accueillis</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex justify-end space-x-3">
                <button
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
                >
                  Fermer
                </button>
              </div>
            </div>
          </div>
        </div>
      )}




       {showModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:p-0">
            <div
              className="fixed inset-0 transition-opacity bg-gray-500 bg-opacity-75"
              onClick={() => setShowModal(false)}
            />
            
            <div className="relative inline-block w-full max-w-2xl p-6 my-8 overflow-hidden text-left align-middle transition-all transform bg-white shadow-xl rounded-2xl">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-900">
                  {getModalTitle()}
                </h3>
                <button
                  onClick={() => setShowModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {renderModalContent()}

              <div className="mt-6 flex justify-end space-x-3">
                {renderModalButtons()}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}