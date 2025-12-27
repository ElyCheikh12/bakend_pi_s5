import React, { useState, useEffect } from 'react';
import { 
  Users, 
  FileText, 
  Download, 
  Mail, 
  Phone, 
  Calendar, 
  CheckCircle, 
  XCircle,
  Eye,
  MessageSquare,
  Filter,
  Search,
  ChevronDown,
  Star,
  ChevronLeft,
  MoreVertical,
  User,
  Check,
  X
} from 'lucide-react';
import apiService from './apiService';
import { Etudiant } from './types';




interface EntrepriseStudentsOffreProps {
  offreId: string;
  onBack?: () => void;
}

export default function EntrepriseStudentsOffre({ 
  offreId, 
  onBack 
}: EntrepriseStudentsOffreProps) {
  const [candidats, setCandidats] = useState<Etudiant[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedStudent, setSelectedStudent] = useState<Etudiant | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [stats, setStats] = useState({
    total: 0,
    en_attente: 0,
    en_revue: 0,
    accepte: 0,
    refuse: 0,
  });
  const [expandedRow, setExpandedRow] = useState<string | null>(null);
  const [sortConfig, setSortConfig] = useState<{key: string, direction: 'asc' | 'desc'} | null>(null);

  useEffect(() => {
    fetchCandidats(offreId);
  }, [offreId]);

  const fetchCandidats = async (id:string) => {
    try {
      setLoading(true);
      try {

        const resp=await apiService.getStudents(id); 
         setCandidats(resp);
         console.log(resp)

      }catch(err) {
        console.log(err);

      }
      setTimeout(() => {
     

       
        
       
        setStats(stats);
        
        setLoading(false);
      }, 1500);
    } catch (error) {
      console.error('Erreur:', error);
      setLoading(false);
    }
  };


  const accepteStudentOffre = async(id :string) => {
    try {
    const res= await apiService.accepteStudents(id);
    console.log(res);

    }catch(error) {
        console.log(error);

    }
  }


 



 

  const downloadCV = (cvUrl: string, fileName: string) => {
    console.log('Téléchargement CV:', cvUrl);
    window.open(cvUrl, '_blank');
  };

  const handleSort = (key: string) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };



  const toggleRow = (id: string) => {
    setExpandedRow(expandedRow === id ? null : id);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header fixe */}
      <div className="sticky top-0 z-10 bg-white shadow-sm border-b">
        <div className="max-w-full px-6">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <button
                onClick={onBack}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                title="Retour aux offres"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <div>
                <h1 className="text-lg font-semibold text-gray-900">
                  Gestion des candidatures
                </h1>
                <p className="text-sm text-gray-600">
                  {/* {filteredCandidats.length} candidat{filteredCandidats.length !== 1 ? 's' : ''} trouvé{filteredCandidats.length !== 1 ? 's' : ''} */}
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="hidden md:flex items-center space-x-2">
                <div className="flex -space-x-1">
                  {stats.en_attente > 0 && (
                    <div className="w-8 h-8 bg-yellow-100 border-2 border-white rounded-full flex items-center justify-center">
                      <span className="text-xs font-semibold text-yellow-800">{stats.en_attente}</span>
                    </div>
                  )}
                  {stats.en_revue > 0 && (
                    <div className="w-8 h-8 bg-blue-100 border-2 border-white rounded-full flex items-center justify-center">
                      <span className="text-xs font-semibold text-blue-800">{stats.en_revue}</span>
                    </div>
                  )}
                  {stats.accepte > 0 && (
                    <div className="w-8 h-8 bg-green-100 border-2 border-white rounded-full flex items-center justify-center">
                      <span className="text-xs font-semibold text-green-800">{stats.accepte}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Contenu principal */}
      <div className="max-w-full px-6 py-6">
        {/* Barre d'outils */}
        <div className="bg-white rounded-lg shadow-sm border p-4 mb-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex-1">
              <div className="relative max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Rechercher un candidat..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="flex items-center gap-3">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white"
              >
                <option value="all">Tous les statuts</option>
                <option value="en_attente">En attente</option>
                <option value="en_revue">En revue</option>
                <option value="accepte">Acceptés</option>
                <option value="refuse">Refusés</option>
              </select>

              <button
                onClick={() => setShowFilters(!showFilters)}
                className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                <Filter className="w-4 h-4 mr-2" />
                Filtres
                <ChevronDown className={`w-4 h-4 ml-2 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
              </button>
            </div>
          </div>

          {showFilters && (
            <div className="mt-4 pt-4 border-t border-gray-200 grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Niveau
                </label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                  <option value="">Tous les niveaux</option>
                  <option value="L1">Licence 1</option>
                  <option value="L2">Licence 2</option>
                  <option value="L3">Licence 3</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Note moyenne
                </label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                  <option value="">Toutes notes</option>
                  <option value="15+">15+</option>
                  <option value="12-15">12-15</option>
                  <option value="10-12">10-12</option>
                  <option value="10-">Moins de 10</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  CV
                </label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                  <option value="">Avec ou sans CV</option>
                  <option value="avec">Avec CV</option>
                  <option value="sans">Sans CV</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Date
                </label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                  <option value="">Toutes dates</option>
                  <option value="today">Aujourd'hui</option>
                  <option value="week">Cette semaine</option>
                  <option value="month">Ce mois</option>
                </select>
              </div>
            </div>
          )}
        </div>

        {/* Tableau des candidats */}
        <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-16">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
              <p className="text-gray-600">Chargement des candidats...</p>
            </div>
          )  : (
            <>
              {/* En-tête du tableau */}
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th scope="col"   className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Candidat
                      </th>
                     
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        CV
                      </th>
                      
                      <th scope="col" className="px-6 py-3  text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {candidats.map((candidat) => (
                      <React.Fragment key={candidat.id}>
                        <tr 
                          className={`hover:bg-gray-50 cursor-pointer}`}
                          onClick={() => toggleRow(candidat.nom)}
                        >
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <div className="flex-shrink-0 h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center">
                                <User className="h-6 w-6 text-blue-600" />
                              </div>
                              <div className="ml-4">
                                <div className="text-sm font-medium text-gray-900">
                                  {candidat.prenom} {candidat.nom}
                                </div>
                                <div className="text-sm text-gray-500 flex items-center">
                                  <Mail className="w-3 h-3 mr-1" />
                                  {candidat.email}
                                </div>
                              </div>
                            </div>
                          </td>

                          <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                              {candidat.cv}
                          </td>

                       
                        
                         
                          <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                            <div className="flex items-center justify-end space-x-2">
                              {candidat.cv && (
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    downloadCV(candidat.cv, candidat.cv);
                                  }}
                                  className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                  title="Télécharger CV"
                                >
                                  <Download className="w-4 h-4" />
                                </button>
                              )}
                              
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                //   handleStatusChange(candidat.id, 'en_revue');
                                }}
                                className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                                title="Mettre en revue"
                              >
                                <Eye className="w-4 h-4" />
                              </button>
                              
                              {/* <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                //   handleStatusChange(candidat.id, 'accepte');
                                }}
                                className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                                title="Accepter"
                              >
                                <Check className="w-4 h-4" />
                              </button> */}
                              
                              {/* <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                }}
                                className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                title="Refuser"
                              >
                                <X className="w-4 h-4" />
                              </button> */}
                              
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  accepteStudentOffre(candidat.id);
                                  setSelectedStudent(candidat);
                                }}
                                className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                                title="Plus d'options"
                              >
                                <MoreVertical className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                        
                      </React.Fragment>
                    ))}
                  </tbody>
                </table>
              </div>
              
             
            </>
          )}
        </div>


        </div>

    </div>
  );
}