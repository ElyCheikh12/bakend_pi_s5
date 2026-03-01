import React, { useState, useEffect } from 'react';
import {
  Building2, Calendar, FileText, FileCheck, Upload,
  CheckCircle, AlertCircle, Download, Mail, User,
  Clock, Award, CreditCard, MapPin, Phone, MessageSquare,
  ChevronRight, ExternalLink, UploadCloud, Edit, X, Save,
  RefreshCw, Eye
} from 'lucide-react';
import { Stage } from './types';
import apiService from './apiServices';

const MesStages: React.FC = () => {
  const [stages, setStages] = useState<Stage[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploadModal, setUploadModal] = useState(false);
  const [uploadType, setUploadType] = useState<'attestation' | 'convention' | null>(null);
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [toast, setToast] = useState<{ message: string, type: 'success' | 'error' } | null>(null);
  const [updatingPlagePaiement, setUpdatingPlagePaiement] = useState(false);
  const [newPlagePaiement, setNewPlagePaiement] = useState('');
  const [selectedStage, setSelectedStage] = useState<Stage | null>(null);

  // États pour l'édition en ligne
  const [editingPlagePaiement, setEditingPlagePaiement] = useState(false);
  const [editingAttestation, setEditingAttestation] = useState(false);
  const [editingConvention, setEditingConvention] = useState(false);

  // Fichiers pour remplacement
  const [replacementAttestation, setReplacementAttestation] = useState<File | null>(null);
  const [replacementConvention, setReplacementConvention] = useState<File | null>(null);

  useEffect(() => {
    fetchMonStage();
  }, []);

  const fetchMonStage = async () => {
    try {
      setLoading(true);
      const res = await apiService.getStages();
      setStages(res.results || []);
      const currentStage = res.results?.[0] || null;
      setSelectedStage(currentStage);
      if (currentStage?.plage_paiement) {
        setNewPlagePaiement(currentStage.plage_paiement);
      }
    } catch (error) {
      console.error('Erreur lors du chargement du stage:', error);
    } finally {
      setLoading(false);
    }
  };

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleUpload = async () => {
    if (!selectedStage || !uploadFile || !uploadType) return;
    try {
      const formData = new FormData();
      formData.append('file', uploadFile);
      formData.append('stageId', selectedStage.id.toString());
      formData.append('documentType', uploadType);
      await apiService.uploadDocument(formData);
      showToast(`${uploadType === 'attestation' ? 'Attestation' : 'Convention'} téléchargée !`);
      fetchMonStage();
      setUploadModal(false);
      setUploadFile(null);
    } catch (error) {
      showToast('Erreur lors du téléchargement', 'error');
    }
  };

  const handleUpdatePlagePaiement = async () => {
    if (!selectedStage || !newPlagePaiement.trim()) return;
    setUpdatingPlagePaiement(true);
    try {
      await apiService.updatePlagePaiement(selectedStage.id, newPlagePaiement);
      showToast('Paiement mis à jour !');
      setEditingPlagePaiement(false);
      fetchMonStage();
    } catch (error) {
      showToast('Erreur mise à jour', 'error');
    } finally {
      setUpdatingPlagePaiement(false);
    }
  };

  const handleReplaceAttestation = async () => {
    if (!selectedStage || !replacementAttestation) return;
    try {
      await apiService.updateDocument(selectedStage.id.toString(), 'attestation', replacementAttestation);
      showToast('Attestation mise à jour !');
      setEditingAttestation(false);
      setReplacementAttestation(null);
      fetchMonStage();
    } catch (error) {
      showToast('Erreur mise à jour', 'error');
    }
  };

  const handleReplaceConvention = async () => {
    if (!selectedStage || !replacementConvention) return;
    try {
      await apiService.updateDocument(selectedStage.id.toString(), 'convention', replacementConvention);
      showToast('Convention mise à jour !');
      setEditingConvention(false);
      setReplacementConvention(null);
      fetchMonStage();
    } catch (error) {
      showToast('Erreur mise à jour', 'error');
    }
  };

  const handleDeleteDocument = async (type: 'attestation' | 'convention') => {
    if (!selectedStage || !window.confirm(`Supprimer ${type} ?`)) return;
    try {
      await apiService.deleteDocument(selectedStage.id.toString(), type);
      showToast('Document supprimé !');
      fetchMonStage();
    } catch (error) {
      showToast('Erreur suppression', 'error');
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center h-[60vh] gap-4">
        <RefreshCw className="w-10 h-10 text-blue-600 animate-spin" />
        <p className="text-slate-500 font-medium animate-pulse">Chargement de votre stage...</p>
      </div>
    );
  }

  if (!selectedStage) {
    return (
      <div className="max-w-4xl mx-auto py-20 px-4 text-center">
        <div className="w-24 h-24 mx-auto mb-8 bg-slate-100 rounded-3xl flex items-center justify-center text-slate-400">
          <Building2 size={48} />
        </div>
        <h2 className="text-3xl font-black text-slate-900 mb-4">Aucun stage actif</h2>
        <p className="text-lg text-slate-500 mb-10 max-w-md mx-auto">
          Vous n'avez pas encore déclaré de stage ou votre demande est en cours de traitement.
        </p>
        <button
          onClick={() => window.location.href = '/etudiant/offres'}
          className="px-8 py-4 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 transition-all shadow-lg hover:shadow-blue-200 active:scale-95"
        >
          Découvrir les offres
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-10 pb-20">
      {/* Toast */}
      <div className={`fixed bottom-8 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 transform ${toast ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
        {toast && (
          <div className={`px-6 py-3 rounded-2xl shadow-2xl flex items-center gap-3 border ${toast.type === 'success' ? 'bg-emerald-600 border-emerald-500 text-white' : 'bg-red-600 border-red-500 text-white'}`}>
            {toast.type === 'success' ? <CheckCircle size={20} /> : <AlertCircle size={20} />}
            <span className="font-bold text-sm tracking-wide">{toast.message}</span>
          </div>
        )}
      </div>

      {/* Header Premium */}
      <div className="bg-white rounded-[2.5rem] p-8 md:p-12 border border-slate-200 shadow-sm flex flex-col md:flex-row items-center gap-10">
        <div className="w-32 h-32 md:w-40 md:h-40 bg-blue-50 rounded-[2rem] flex items-center justify-center border-2 border-blue-100 shadow-inner group overflow-hidden relative">
          <Building2 size={64} className="text-blue-600 group-hover:scale-110 transition-transform duration-500" />
          <div className="absolute inset-0 bg-blue-600 opacity-0 group-hover:opacity-10 transition-opacity" />
        </div>

        <div className="flex-1 text-center md:text-left">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mb-4">
            <span className={`px-4 py-1.5 rounded-xl text-xs font-black uppercase tracking-widest border ${selectedStage.statut === 'En attente' ? 'bg-amber-50 text-amber-600 border-amber-100' :
              selectedStage.statut === 'En cours' ? 'bg-blue-50 text-blue-600 border-blue-100' :
                'bg-emerald-50 text-emerald-600 border-emerald-100'
              }`}>
              {selectedStage.statut}
            </span>
            {selectedStage.remunerer && (
              <span className="px-4 py-1.5 bg-emerald-50 text-emerald-600 border border-emerald-100 rounded-xl text-xs font-black uppercase tracking-widest flex items-center gap-2">
                <CreditCard size={14} /> RÉMUNÉRÉ
              </span>
            )}
          </div>

          <h1 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight mb-4">
            Mon <span className="text-blue-600">Stage</span>
          </h1>
          <p className="text-slate-500 text-lg font-medium max-w-xl">
            Suivi et gestion des documents pour votre expérience chez <span className="text-slate-900 font-bold underline decoration-blue-200 decoration-4 underline-offset-4">{selectedStage.entreprise_nom}</span>.
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-10">
          {/* Sujet de Stage */}
          <div className="bg-white rounded-[2rem] p-8 md:p-10 border border-slate-200 shadow-sm relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 text-slate-100 group-hover:text-blue-50 transition-colors pointer-events-none">
              <Award size={120} />
            </div>

            <h3 className="text-xs font-black text-blue-600 uppercase tracking-widest mb-6 flex items-center gap-2">
              <div className="w-2 h-2 bg-blue-600 rounded-full" /> SUJET DU STAGE
            </h3>

            <p className="text-2xl font-bold text-slate-900 leading-relaxed relative z-10">
              {selectedStage.sujet_stage}
            </p>
          </div>

          {/* Entreprise Detail */}
          <div className="bg-white rounded-[2rem] p-8 border border-slate-200 shadow-sm">
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-8">COORDONNÉES ENTREPRISE</h3>

            <div className="grid md:grid-cols-2 gap-10">
              <div className="space-y-6">
                <div className="flex items-start gap-4 p-4 rounded-3xl bg-slate-50 border border-slate-100 transition-all hover:bg-white hover:border-blue-200">
                  <div className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center text-blue-600 flex-shrink-0">
                    <Building2 size={24} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase mb-1">Société</p>
                    <p className="font-black text-slate-900">{selectedStage.entreprise_nom}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-3xl bg-slate-50 border border-slate-100 transition-all hover:bg-white hover:border-blue-200">
                  <div className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center text-blue-600 flex-shrink-0">
                    <User size={24} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase mb-1">Responsable</p>
                    <p className="font-black text-slate-900">{selectedStage.nom_responsable_entrprise || "Non renseigné"}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-4 p-4 rounded-3xl bg-slate-50 border border-slate-100 transition-all hover:bg-white hover:border-blue-200">
                  <div className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center text-blue-600 flex-shrink-0">
                    <Mail size={24} />
                  </div>
                  <div className="overflow-hidden">
                    <p className="text-xs font-bold text-slate-400 uppercase mb-1">Contact / Email</p>
                    <p className="font-black text-slate-900 truncate">{selectedStage.contact_entrprise || "Non renseigné"}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-3xl bg-slate-50 border border-slate-100 transition-all hover:bg-white hover:border-blue-200">
                  <div className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center text-blue-600 flex-shrink-0">
                    <Phone size={24} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase mb-1">Téléphone</p>
                    <p className="font-black text-slate-900">En attente des données</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar - Documents & Paiement */}
        <div className="space-y-10">
          <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white shadow-2xl relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-500/20 rounded-full blur-3xl" />

            <h3 className="text-xs font-black text-blue-400 uppercase tracking-[0.2em] mb-8 flex items-center gap-2">
              <FileText size={16} /> DOCUMENTS REQUIS
            </h3>

            <div className="space-y-6 relative z-10">
              {/* Doc Card Reusable Style */}
              {[
                { type: 'attestation', label: 'Attestation de présence', icon: <FileText size={20} />, editing: editingAttestation, setEditing: setEditingAttestation, has: selectedStage.has_attestation, url: selectedStage.attestation_url, color: 'blue' },
                { type: 'convention', label: 'Convention de stage', icon: <FileCheck size={20} />, editing: editingConvention, setEditing: setEditingConvention, has: selectedStage.has_convention, url: selectedStage.convention_url, color: 'emerald' }
              ].map((doc) => (
                <div key={doc.type} className="bg-white/5 border border-white/10 rounded-[1.5rem] p-5 transition-all hover:bg-white/10 group">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${doc.has ? 'bg-emerald-500/20 text-emerald-400' : 'bg-blue-500/20 text-blue-400'}`}>
                        {doc.icon}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-white tracking-wide">{doc.label}</p>
                        <p className={`text-[10px] font-black uppercase ${doc.has ? 'text-emerald-400' : 'text-blue-400/60'}`}>
                          {doc.has ? 'DÉPOSÉ ✓' : 'À ENVOYER'}
                        </p>
                      </div>
                    </div>
                    {doc.has && !doc.editing && (
                      <button onClick={() => doc.setEditing(true)} className="p-2 hover:bg-white/20 rounded-lg text-white/40 hover:text-white transition-all">
                        <Edit size={16} />
                      </button>
                    )}
                  </div>

                  {!doc.has ? (
                    <button
                      onClick={() => { setUploadType(doc.type as any); setUploadModal(true); }}
                      className="w-full py-3 bg-white text-slate-900 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-blue-500 hover:text-white transition-all transform active:scale-95"
                    >
                      <Upload size={14} className="inline mr-2" /> Envoyer
                    </button>
                  ) : doc.editing ? (
                    <div className="space-y-4 pt-2">
                      <input
                        type="file"
                        onChange={(e) => doc.type === 'attestation' ? setReplacementAttestation(e.target.files?.[0] || null) : setReplacementConvention(e.target.files?.[0] || null)}
                        className="hidden"
                        id={`replace-${doc.type}`}
                      />
                      <label htmlFor={`replace-${doc.type}`} className="block border-2 border-dashed border-white/20 rounded-xl p-4 text-center cursor-pointer hover:border-blue-400 transition-colors group">
                        <UploadCloud size={24} className="mx-auto text-white/20 group-hover:text-blue-400 mb-2" />
                        <span className="text-[10px] text-white/60">Choisir un nouveau PDF</span>
                        {(doc.type === 'attestation' ? replacementAttestation : replacementConvention) && (
                          <p className="text-[10px] text-emerald-400 mt-1 font-bold">✓ Fichier prêt</p>
                        )}
                      </label>
                      <div className="flex flex-col gap-2">
                        <button
                          onClick={doc.type === 'attestation' ? handleReplaceAttestation : handleReplaceConvention}
                          className="w-full py-2 bg-blue-600 text-white rounded-lg text-[10px] font-black uppercase tracking-widest"
                          disabled={!(doc.type === 'attestation' ? replacementAttestation : replacementConvention)}
                        >
                          Confirmer
                        </button>
                        <button
                          onClick={() => doc.setEditing(false)}
                          className="w-full py-2 bg-white/10 text-white/60 rounded-lg text-[10px] font-black uppercase tracking-widest"
                        >
                          Annuler
                        </button>
                        <button
                          onClick={() => handleDeleteDocument(doc.type as any)}
                          className="text-red-400 text-[10px] font-bold hover:underline"
                        >
                          Supprimer le document actuel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex gap-2">
                      <button
                        onClick={() => window.open(doc.url, '_blank')}
                        className="flex-1 py-3 bg-white/10 hover:bg-white text-white hover:text-slate-900 rounded-xl text-xs font-black uppercase tracking-widest transition-all flex items-center justify-center gap-2"
                      >
                        <Eye size={14} /> Voir
                      </button>
                      <button
                        onClick={() => apiService.downloadFile(doc.url!, doc.type)}
                        className="p-3 bg-white/5 hover:bg-white/10 text-white rounded-xl transition-all"
                      >
                        <Download size={16} />
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Paiement */}
          <div className="bg-white rounded-[2.5rem] p-8 border border-slate-200 shadow-sm relative overflow-hidden group">
            <div className="absolute -bottom-8 -right-8 text-slate-50 group-hover:text-amber-50/50 transition-colors">
              <CreditCard size={100} />
            </div>

            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <CreditCard size={16} /> PAIEMENT
              </h3>
              {!editingPlagePaiement && (
                <button onClick={() => setEditingPlagePaiement(true)} className="text-xs font-black text-blue-600 hover:underline underline-offset-4">
                  MODIFIER
                </button>
              )}
            </div>

            {editingPlagePaiement ? (
              <div className="space-y-4 relative z-10">
                <input
                  type="text"
                  value={newPlagePaiement}
                  onChange={(e) => setNewPlagePaiement(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-bold focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                  placeholder="Ex: Debut de mois..."
                />
                <div className="flex gap-2">
                  <button onClick={handleUpdatePlagePaiement} className="flex-1 py-3 bg-blue-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-blue-100">
                    Sauvegarder
                  </button>
                  <button onClick={() => setEditingPlagePaiement(false)} className="px-6 py-3 bg-slate-100 text-slate-600 rounded-2xl text-[10px] font-black uppercase tracking-widest">
                    X
                  </button>
                </div>
              </div>
            ) : (
              <div className="relative z-10">
                <div className="p-4 rounded-3xl bg-amber-50 border border-amber-100 mb-3">
                  <p className="text-xs text-amber-600 font-black uppercase tracking-widest mb-1">Période souhaitée</p>
                  <p className="text-lg font-black text-amber-900">{selectedStage.plage_paiement || "Non communiqué"}</p>
                </div>
                <p className="text-[10px] text-slate-400 font-medium italic">
                  Visible par l'administration pour le traitement des virements.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Commentaires Footer */}
      {selectedStage.commentaire && (
        <div className="bg-white rounded-[3rem] p-10 border border-slate-200 shadow-sm relative">
          <div className="absolute top-0 left-10 -translate-y-1/2 w-12 h-12 bg-blue-600 rounded-2xl shadow-lg flex items-center justify-center text-white">
            <MessageSquare size={24} />
          </div>
          <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mt-2 mb-6">NOTES ET COMMENTAIRES</h3>
          <p className="text-slate-600 text-lg leading-relaxed italic">
            "{selectedStage.commentaire}"
          </p>
        </div>
      )}

      {/* Modal Upload Simplifié avec Style Premium */}
      {uploadModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 bg-slate-900/60 backdrop-blur-md">
          <div className="bg-white rounded-[3rem] w-full max-w-lg overflow-hidden shadow-2xl animate-in zoom-in duration-300">
            <div className="p-10 text-center">
              <div className={`w-20 h-20 mx-auto mb-6 rounded-3xl flex items-center justify-center ${uploadType === 'attestation' ? 'bg-blue-50 text-blue-600' : 'bg-purple-50 text-purple-600'}`}>
                <UploadCloud size={40} />
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-2">Envoyer le Document</h3>
              <p className="text-slate-500 mb-10 font-medium">Glissez votre fichier {uploadType} ci-dessous.</p>

              <div className="group relative">
                <input
                  type="file"
                  onChange={(e) => setUploadFile(e.target.files?.[0] || null)}
                  className="absolute inset-0 opacity-0 cursor-pointer z-20"
                  accept=".pdf,.doc,.docx"
                />
                <div className="border-4 border-dashed border-slate-100 rounded-[2rem] p-12 transition-all group-hover:border-blue-400 group-hover:bg-slate-50">
                  <p className="text-slate-400 font-bold group-hover:text-blue-600 transition-colors tracking-wide">
                    {uploadFile ? uploadFile.name : "CLIQUEZ OU DÉPOSEZ"}
                  </p>
                  {uploadFile && <p className="text-[10px] text-emerald-500 font-black mt-2">DÉPÔT RÉUSSI ✓</p>}
                </div>
              </div>
            </div>

            <div className="bg-slate-50 p-6 flex gap-4">
              <button
                onClick={() => setUploadModal(false)}
                className="flex-1 py-4 text-slate-400 font-black uppercase tracking-widest hover:text-slate-900 transition-colors"
              >
                Annuler
              </button>
              <button
                onClick={handleUpload}
                disabled={!uploadFile}
                className={`flex-[2] py-4 rounded-2xl font-black uppercase tracking-widest shadow-xl transition-all active:scale-95 ${uploadFile ? 'bg-blue-600 text-white shadow-blue-100' : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                  }`}
              >
                Confirmer l'envoi
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MesStages;

