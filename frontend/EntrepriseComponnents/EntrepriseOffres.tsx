import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, X, Save, Calendar, Award, FileText } from 'lucide-react';
import { OffreStage, OffreStageForm } from './types';
import apiService from './apiService';
import EntrepriseStudentsOffre from './EntrepriseStudentsOffre';

const EntrepriseOffres: React.FC = () => {
  const [offres, setOffres] = useState<OffreStage[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingOffre, setEditingOffre] = useState<OffreStage | null>(null);
  const [viewingCandidates, setViewingCandidates] = useState<string | null>(null);
  const [selectedOffre, setSelectedOffre] = useState<OffreStage | null>(null);

  const [formData, setFormData] = useState<OffreStageForm>({
    titre: '',
    description: '',
    duree: '',
    competencesRequises: [] as string[],
    niveauDemande: 'L1' as 'L1' | 'L2' | 'L3',
  });
  const [competenceInput, setCompetenceInput] = useState('');

  useEffect(() => {
    fetchOffres();
  }, []);

  const fetchOffres = async () => {
    try {
      setLoading(true);
      const response = await apiService.getOffers();
      setOffres(response);
    } catch (error) {
      console.error('Erreur lors du chargement des offres:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      let response;

      if (editingOffre) {
        response = await apiService.updateOffer(formData);
      } else {
        response = await apiService.createOffer(formData);
      }

      if (response) {
        fetchOffres();
        handleCloseModal();
      }
    } catch (error) {
      console.error('Erreur lors de la sauvegarde:', error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer cette offre ?')) return;
    
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`/api/entreprise/offres/${id}/`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (response.ok) {
        fetchOffres();
      }
    } catch (error) {
      console.error('Erreur lors de la suppression:', error);
    }
  };

  const handleEdit = (offre: OffreStage) => {
    setEditingOffre(offre);
    setFormData({
      titre: offre.titre,
      description: offre.description,
      duree: offre.duree,
      competencesRequises: offre.competencesRequises,
      niveauDemande: offre.niveauDemande,
    });
    setShowModal(true);
  };

  const handleViewCandidates = (offre: OffreStage) => {
    setSelectedOffre(offre);
    setViewingCandidates(offre.id);
  };

  const handleBackToOffres = () => {
    setViewingCandidates(null);
    setSelectedOffre(null);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingOffre(null);
    setFormData({
      titre: '',
      description: '',
      duree: '',
      competencesRequises: [],
      niveauDemande: 'L1',
    });
    setCompetenceInput('');
  };

  const addCompetence = () => {
    if (competenceInput.trim() && !formData.competencesRequises.includes(competenceInput.trim())) {
      setFormData({
        ...formData,
        competencesRequises: [...formData.competencesRequises, competenceInput.trim()],
      });
      setCompetenceInput('');
    }
  };

  const removeCompetence = (competence: string) => {
    setFormData({
      ...formData,
      competencesRequises: formData.competencesRequises.filter(c => c !== competence),
    });
  };

  // Si on est en mode visualisation des candidats, on affiche uniquement le composant des candidats
  if (viewingCandidates && selectedOffre) {
    return (
      <div className="fixed inset-0 bg-white z-50 overflow-y-auto">
        <EntrepriseStudentsOffre
          offreId={viewingCandidates}
        //   offreInfo={{
        //     id: selectedOffre.id,
        //     titre: selectedOffre.titre,
        //     duree: selectedOffre.duree,
        //     competencesRequises: selectedOffre.competencesRequises,
        //     niveauDemande: selectedOffre.niveauDemande
        //   }}
          onBack={handleBackToOffres}
        />
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Mes Offres de Stage</h1>
          <p className="text-gray-600 mt-1">{offres.length} offre(s) publiée(s)</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center space-x-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors shadow-md"
        >
          <Plus className="h-5 w-5" />
          <span>Nouvelle Offre</span>
        </button>
      </div>

      {/* Liste des offres */}
      {offres.length === 0 ? (
        <div className="bg-white rounded-lg shadow-md p-12 text-center">
          <FileText className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-700 mb-2">Aucune offre</h3>
          <p className="text-gray-500 mb-6">Commencez par créer votre première offre de stage</p>
          <button
            onClick={() => setShowModal(true)}
            className="inline-flex items-center space-x-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="h-5 w-5" />
            <span>Créer une offre</span>
          </button>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          {offres.map((offre) => (
            <div key={offre.id} className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold text-gray-900">{offre.titre}</h3>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleEdit(offre)}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                    >
                      <Edit2 className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(offre.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <p className="text-gray-600 mb-4 line-clamp-3">{offre.description}</p>

                <div className="space-y-2">
                  <div className="flex items-center text-sm text-gray-500">
                    <Calendar className="h-4 w-4 mr-2" />
                    <span>Durée: {offre.duree}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-500">
                    <Award className="h-4 w-4 mr-2" />
                    <span>Niveau: {offre.niveauDemande}</span>
                  </div>
                </div>

                {offre.competencesRequises.length > 0 && (
                  <div className="mt-4">
                    <p className="text-sm font-medium text-gray-700 mb-2">Compétences requises:</p>
                    <div className="flex flex-wrap gap-2">
                      {offre.competencesRequises.map((comp, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-blue-100 text-blue-700 text-sm rounded-full"
                        >
                          {comp}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Bouton Voir les candidatures */}
                <div className="mt-6 pt-4 border-t border-gray-100">
                  <button 
                    onClick={() => handleViewCandidates(offre)}
                    className="w-full py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-medium rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                  >
                    Voir les candidatures
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal Créer/Éditer */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-900">
                  {editingOffre ? 'Modifier l\'offre' : 'Nouvelle offre de stage'}
                </h2>
                <button
                  onClick={handleCloseModal}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Titre de l'offre *
                  </label>
                  <input
                    type="text"
                    value={formData.titre}
                    onChange={(e) => setFormData({ ...formData, titre: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description *
                  </label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={4}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Durée *
                    </label>
                    <input
                      type="text"
                      value={formData.duree}
                      onChange={(e) => setFormData({ ...formData, duree: e.target.value })}
                      placeholder="Ex: 3 mois"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Niveau demandé *
                    </label>
                    <select
                      value={formData.niveauDemande}
                      onChange={(e) => setFormData({ ...formData, niveauDemande: e.target.value as 'L1' | 'L2' | 'L3' })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="L1">L1</option>
                      <option value="L2">L2</option>
                      <option value="L3">L3</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Compétences requises
                  </label>
                  <div className="flex gap-2 mb-3">
                    <input
                      type="text"
                      value={competenceInput}
                      onChange={(e) => setCompetenceInput(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addCompetence())}
                      placeholder="Ajouter une compétence"
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <button
                      type="button"
                      onClick={addCompetence}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      <Plus className="h-5 w-5" />
                    </button>
                  </div>
                  {formData.competencesRequises.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {formData.competencesRequises.map((comp, idx) => (
                        <span
                          key={idx}
                          className="flex items-center space-x-1 px-3 py-1 bg-blue-100 text-blue-700 text-sm rounded-full"
                        >
                          <span>{comp}</span>
                          <button
                            type="button"
                            onClick={() => removeCompetence(comp)}
                            className="hover:bg-blue-200 rounded-full p-0.5"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex space-x-3 pt-4">
                  <button
                    type="submit"
                    className="flex items-center space-x-2 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <Save className="h-4 w-4" />
                    <span>{editingOffre ? 'Mettre à jour' : 'Créer l\'offre'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleCloseModal}
                    className="flex items-center space-x-2 bg-gray-200 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-300 transition-colors"
                  >
                    <X className="h-4 w-4" />
                    <span>Annuler</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EntrepriseOffres;