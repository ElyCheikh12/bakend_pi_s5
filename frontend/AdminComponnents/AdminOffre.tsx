import React, { useState, useEffect } from 'react';
import apiService from './apiserver';
import type { Offer  } from './types';
import {
  Search,
  Plus,
  Edit2,
  Trash2,
  Eye,
  Briefcase,
  MapPin,
  Calendar,
  Clock,
  DollarSign,
  Users,
  CheckCircle,
  XCircle,
  ChevronLeft,
  ChevronRight,
  X,
  Home,
  Building2,
} from 'lucide-react';
// import { format } from 'date-fns';
// import { fr } from 'date-fns/locale';

export default function AdminOffre() {
  const [offers, setOffers] = useState<Offer[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
//   const [statusFilter, setStatusFilter] = useState<OfferStatus | ''>('');
//   const [levelFilter, setLevelFilter] = useState<StudentLevel | ''>('');
  const [remoteFilter, setRemoteFilter] = useState<'all' | 'remote' | 'onsite'>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  
  const [showModal, setShowModal] = useState(false);
//   const [selectedOffer, setSelectedOffer] = useState<InternshipOffer | null>(null);

//   const levels: StudentLevel[] = ['L1', 'L2', 'L3', 'M1', 'M2'];
//   const statuses: { value: OfferStatus; label: string; color: string }[] = [
//     { value: 'OPEN', label: 'Ouverte', color: 'green' },
//     { value: 'CLOSED', label: 'Fermée', color: 'red' },
//     { value: 'DRAFT', label: 'Brouillon', color: 'gray' },
//   ];

  useEffect(() => {
    fetchOffers();
  }, [currentPage, searchTerm, remoteFilter]);

  const fetchOffers = async () => {
    try {
      setLoading(true);
      const params: any = {
        page: currentPage,
        search: searchTerm || undefined,
        is_remote: remoteFilter === 'remote' ? true : remoteFilter === 'onsite' ? false : undefined,
      };
      
      const response = await apiService.getOffers();
      setOffers(response);
      console.log(response);
    //   setTotalPages(Math.ceil(response.count / 20));
    } catch (error) {
      console.error('Erreur lors du chargement des offres:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer cette offre ?')) return;
    
    try {
      await apiService.deleteOffer(id);
      fetchOffers();
    } catch (error) {
      console.error('Erreur lors de la suppression:', error);
      alert('Erreur lors de la suppression');
    }
  };

//   const handleView = (offer: InternshipOffer) => {
//     setSelectedOffer(offer);
//     setShowModal(true);
//   };

//   const getStatusColor = (status: OfferStatus) => {
//     const statusInfo = statuses.find((s) => s.value === status);
//     return statusInfo?.color || 'gray';
//   };

//   const getStatusLabel = (status: OfferStatus) => {
//     const statusInfo = statuses.find((s) => s.value === status);
//     return statusInfo?.label || status;
//   };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Gestion des Offres de Stage</h1>
        <p className="text-gray-600 mt-1">
          Liste des offres publiées par les entreprises partenaires
        </p>
      </div>

      {/* Filtres */}
      <div className="bg-white rounded-lg shadow-md p-4 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {/* Recherche */}
          <div className="md:col-span-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Rechercher une offre..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Filtre Statut */}
          <div>
            {/* <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as OfferStatus | '')}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="">Tous les statuts</option>
              {statuses.map((status) => (
                <option key={status.value} value={status.value}>
                  {status.label}
                </option>
              ))}
            </select> */}
          </div>

          {/* Filtre Niveau */}
          <div>
            {/* <select
              value={levelFilter}
              onChange={(e) => setLevelFilter(e.target.value as StudentLevel | '')}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="">Tous les niveaux</option>
              {levels.map((level) => (
                <option key={level} value={level}>
                  {level}
                </option>
              ))}
            </select> */}
          </div>

          {/* Filtre Télétravail */}
          <div>
            <select
              value={remoteFilter}
              onChange={(e) => setRemoteFilter(e.target.value as any)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="all">Tous les lieux</option>
              <option value="remote">Télétravail</option>
              <option value="onsite">Sur site</option>
            </select>
          </div>
        </div>
      </div>

      {/* Statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total</p>
              <p className="text-2xl font-bold text-gray-900">{offers.length}</p>
            </div>
            <Briefcase className="w-10 h-10 text-primary-600" />
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Ouvertes</p>
              <p className="text-2xl font-bold text-green-600">
                {/* {offers.filter((o) => o.status === 'OPEN').length} */}
              </p>
            </div>
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Télétravail</p>
              <p className="text-2xl font-bold text-blue-600">
                {/* {offers.filter((o) => o.is_remote).length} */}
              </p>
            </div>
            <Home className="w-10 h-10 text-blue-600" />
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Candidatures</p>
              <p className="text-2xl font-bold text-purple-600">
                {/* {offers.reduce((sum, o) => sum + o.applications_count, 0)} */}
              </p>
            </div>
            <Users className="w-10 h-10 text-purple-600" />
          </div>
        </div>
      </div>

      {/* Liste des Offres */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
          </div>
        ) : offers.length === 0 ? (
          <div className="text-center py-12">
            <Briefcase className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">Aucune offre trouvée</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
              {offers.map((offer) => (
                <div
                  key={offer.id}
                  className="border border-gray-200 rounded-lg p-4 hover:shadow-lg transition-shadow cursor-pointer"
                  onClick={() =>   {}
                    //  handleView(offer)

                  }
                >
                  {/* En-tête */}
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      {/* {offer.company.logo ? (
                        <img
                          src={offer.company.logo}
                          alt={offer.company.name}
                          className="w-12 h-12 rounded-lg object-cover"
                        />
                      ) : ( */}
                        <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                          <Building2 className="w-6 h-6 text-gray-400" />
                        </div>
                      {/* )} */}
                      <div>
                        <h3 className="font-semibold text-gray-900 text-sm">
                          {offer.entreprise}
                        </h3>
                        {/* <p className="text-xs text-gray-500">{offer.company.city}</p> */}
                      </div>
                    </div>
                    {/* <span
                      className={`px-2 py-1 text-xs font-medium rounded ${
                        getStatusColor(offer.status) === 'green'
                          ? 'bg-green-100 text-green-800'
                          : getStatusColor(offer.status) === 'red'
                          ? 'bg-red-100 text-red-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {getStatusLabel(offer.status)}
                    </span> */}
                  </div>

                  {/* Titre */}
                  <h4 className="font-bold text-gray-900 mb-2">{offer.titre}</h4>

                  {/* Description tronquée */}
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                    {offer.description}
                  </p>

                  {/* Détails */}
                  <div className="space-y-2 text-sm text-gray-500">
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 mr-2" />
                      {/* <span>
                        {offer.location}
                        {offer.is_remote && (
                          <span className="ml-1 text-blue-600">(Télétravail)</span>
                        )}
                      </span> */}
                    </div>
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 mr-2" />
                      <span>
                        {/* {format(new Date(offer.start_date), 'dd MMM yyyy', { locale: fr })} */}
                      </span>
                    </div>
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-2" />
                      {/* <span>{offer.duration_months} mois</span> */}
                    </div>
                    {/* {offer.stipend && (
                      <div className="flex items-center">
                        <DollarSign className="w-4 h-4 mr-2" />
                        <span>{offer.stipend} MRU/mois</span>
                      </div>
                    )} */}
                  </div>

                  {/* Footer */}
                  <div className="mt-4 pt-4 border-t flex items-center justify-between">
                    <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded">
                      {/* {offer.level} */}
                    </span>
                    <div className="flex items-center text-sm text-gray-500">
                      <Users className="w-4 h-4 mr-1" />
                      {/* <span>{offer.applications_count} candidatures</span> */}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="mt-3 flex justify-end space-x-2" onClick={(e) => e.stopPropagation()}>
                    <button
                      onClick={() => {}
                    //   handleView(offer)
                    }
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded"
                      title="Voir"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button
                    //   onClick={() => handleDelete(offer.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded"
                      title="Supprimer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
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

   
     
    </div>
  );
}