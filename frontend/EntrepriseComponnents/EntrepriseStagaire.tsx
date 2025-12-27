
import React, { useState, useEffect, useMemo } from 'react';
import { 
  Users, Star, Archive, Download, CheckCircle, 
  Clock, Award, Search, Mail, Briefcase,
  Calendar, AlertCircle, X, MoreHorizontal,
  ChevronRight, ExternalLink,
  NotebookIcon
} from 'lucide-react';
import { Stage} from './types';
import apiService from './apiService';
// import { MOCK_STAGES } from '../mockData';

const EntrepriseStagaire: React.FC = () => {
  const [stages, setStages] = useState<Stage[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | Stage>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showNoteModal, setShowNoteModal] = useState(false);
  const [selectedStage, setSelectedStage] = useState<Stage | null>(null);
  const [note, setNote] = useState('');
  const [toast, setToast] = useState<{ message: string, type: 'success' | 'error' } | null>(null);

  useEffect(() => {
    fetchStagiaires();
  }, []);

  const fetchStagiaires = async () => {
    try {

        const res= await apiService.getInternships();

      setLoading(true);
      setStages(res);
      setTimeout(() => {
        setLoading(false);
      }, 800);
    } catch (error) {
      console.error('Erreur lors du chargement des stagiaires:', error);
      setLoading(false);
    }
  };

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

//   const handleUpdateStatut = async (stageId: number, newStatut: StatutStage) => {
//     setStages(prev => prev.map(s => s.id === stageId ? { ...s, statut: newStatut } : s));
//     showToast(`Le statut a été mis à jour vers: ${newStatut}`);
//   };

  const handleAddNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStage) return;
    const n = parseFloat(note);
    if (isNaN(n) || n < 0 || n > 20) {
      showToast('Veuillez entrer une note valide entre 0 et 20.', 'error');
      return;
    }
    setStages(prev => prev.map(s => s.id === selectedStage.id ? { ...s, noteEntreprise: n } : s));
    showToast('Note enregistrée avec succès !');
    setShowNoteModal(false);
    setSelectedStage(null);
    setNote('');
  };

  const handleArchive = (stageId: number) => {
    if (!confirm('Êtes-vous sûr de vouloir archiver ce stage ?')) return;
    // handleUpdateStatut(stageId, 'Archivé');
  };

  const stats = useMemo(() => ({
    total: stages.length,
    enAttente: stages.filter(s => s.statut === 'En attente').length,
    enCours: stages.filter(s => s.statut === 'En cours').length,
    termines: stages.filter(s => s.statut === 'Terminé').length,
  }), [stages]);

//   const filteredStages = stages.filter(stage => {
//     const matchesFilter = filter === 'all';
//     const matchesSearch = 
//       stage.etudiantDetails.nom.toLowerCase().includes(searchQuery.toLowerCase()) ||
//       stage.etudiantDetails.prenom.toLowerCase().includes(searchQuery.toLowerCase()) ||
//       stage.offreDetails.titre.toLowerCase().includes(searchQuery.toLowerCase());
//     return matchesFilter && matchesSearch;
//   });

  const getStatutStyles = (statut: string) => {
    switch (statut) {
      case 'En attente': return 'bg-amber-50 text-amber-700 border-amber-100';
      case 'En cours': return 'bg-blue-50 text-blue-700 border-blue-100';
      case 'Terminé': return 'bg-emerald-50 text-emerald-700 border-emerald-100';
      case 'Archivé': return 'bg-slate-50 text-slate-700 border-slate-100';
      default: return 'bg-gray-50 text-gray-700 border-gray-100';
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center h-[60vh] space-y-4">
        <div className="w-12 h-12 rounded-full border-4 border-slate-200 border-t-blue-600 animate-spin"></div>
        <p className="text-slate-500 font-medium">Récupération des données...</p>
      </div>
    );
  }

  return (
    <div className="max-w-[1400px] mx-auto space-y-8 animate-in fade-in duration-500">
      {toast && (
        <div className={`fixed top-4 right-4 z-[100] px-6 py-3 rounded-lg shadow-2xl flex items-center space-x-3 transition-all transform animate-in slide-in-from-right duration-300 ${toast.type === 'success' ? 'bg-emerald-600 text-white' : 'bg-red-600 text-white'}`}>
          <CheckCircle className="w-5 h-5" />
          <span className="font-medium">{toast.message}</span>
        </div>
      )}

      {/* Header section */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Liste des Stagiaires</h1>
          <p className="text-slate-500">Gérez le cycle de vie de vos stagiaires en un coup d'œil.</p>
        </div>
        {/* <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <StatMini label="Tous" value={stats.total} color="text-slate-600" />
          <StatMini label="Actifs" value={stats.enCours} color="text-blue-600" />
          <StatMini label="Nouveaux" value={stats.enAttente} color="text-amber-600" />
          <StatMini label="Finis" value={stats.termines} color="text-emerald-600" />
        </div> */}
      </div>

      {/* Filters & Search Bar */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            <input 
              type="text" 
              placeholder="Rechercher par nom ou offre..." 
              className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all text-sm"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1 md:pb-0">
            {/* {(['all', 'En attente', 'En cours', 'Terminé', 'Archivé'] as const).map((s) => (
              <button
                key={s}
                onClick={() => {}}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
                  filter === s
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-blue-200'
                }`}
              >
                {s === 'all' ? 'Tous les stages' : s}
              </button>
            ))} */}
          </div>
        </div>

        {/* Table Container */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse min-w-[1000px]">
            <thead>
              <tr className="text-left bg-slate-50/80">
                <th className="px-6 py-4 text-[11px] font-black text-slate-500 uppercase tracking-widest border-b border-slate-100">Stagiaire</th>
                <th className="px-6 py-4 text-[11px] font-black text-slate-500 uppercase tracking-widest border-b border-slate-100">Offre & Département</th>
                <th className="px-6 py-4 text-[11px] font-black text-slate-500 uppercase tracking-widest border-b border-slate-100">Période</th>
                <th className="px-6 py-4 text-[11px] font-black text-slate-500 uppercase tracking-widest border-b border-slate-100 text-center">Statut</th>
                <th className="px-6 py-4 text-[11px] font-black text-slate-500 uppercase tracking-widest border-b border-slate-100 text-center">Notes / 20</th>
                <th className="px-6 py-4 text-[11px] font-black text-slate-500 uppercase tracking-widest border-b border-slate-100 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {stages.map((stage) => (
                <tr key={stage.id} className="hover:bg-slate-50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      {/* <img src={stage.etudiantDetails.avatar} className="w-9 h-9 rounded-full object-cover ring-2 ring-white" alt="" /> */}
                      <div>
                        <div className="text-sm font-bold text-slate-900">{stage.name}</div>
                        {/* <div className="text-xs text-slate-500 font-medium">{stage..email}</div> */}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-semibold text-slate-800">{stage.titreOffre}</div>
                    {/* <div className="text-[10px] font-bold text-blue-600 uppercase tracking-tight">{stage.offreDetails.departement}</div> */}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1.5 text-xs text-slate-600 font-medium">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      {/* {new Date(stage.dateDebut).toLocaleDateString('fr-FR', { month: 'short', year: 'numeric' })} */}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-black border uppercase tracking-wider ${getStatutStyles(stage.statut)}`}>
                      {stage.statut}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-center gap-2">
                      <NoteBadge label="Ent." note={stage.noteEntreprise} color="blue" />
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center  justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        {/* <ActionButton 
                            onClick={() =>{}}
                            icon={<CheckCircle className="w-4 h-4" />}
                            color="text-blue-600 hover:bg-blue-50"
                            tooltip="Terminer"
                          /> */}
                          <ActionButton 
                            onClick={() => { setSelectedStage(stage); setShowNoteModal(true); }}
                            icon={<NotebookIcon className="w-4 h-4" />}
                            color="text-amber-600 hover:bg-amber-50"
                            tooltip="Noter"
                          />
                      {/* {stage.statut === 'En attente' && (
                        <ActionButton 
                          onClick={() => {}}
                          icon={<CheckCircle className="w-4 h-4" />}
                          color="text-emerald-600 hover:bg-emerald-50"
                          tooltip="Accepter"
                        />
                      )} */}
                      {/* {stage.statut === 'En cours' && (
                        <>
                          <ActionButton 
                            onClick={() =>{}}
                            icon={<CheckCircle className="w-4 h-4" />}
                            color="text-blue-600 hover:bg-blue-50"
                            tooltip="Terminer"
                          />
                          <ActionButton 
                            onClick={() => { setSelectedStage(stage); setShowNoteModal(true); }}
                            icon={<Star className="w-4 h-4" />}
                            color="text-amber-600 hover:bg-amber-50"
                            tooltip="Noter"
                          />
                        </>
                      )} */}

                      {/* {stage.statut === 'Terminé' && (
                        <ActionButton 
                          onClick={() => handleArchive(stage.id)}
                          icon={<Archive className="w-4 h-4" />}
                          color="text-slate-600 hover:bg-slate-100"
                          tooltip="Archiver"
                        />
                      )} */}
                      {/* <a 
                        href={stage.etudiantDetails.cv} 
                        target="_blank" 
                        className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                        title="Voir CV"
                      >
                        <Download className="w-4 h-4" />
                      </a> */}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Note Modal */}
      {showNoteModal && selectedStage && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-[110] p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200 border border-slate-100">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <h2 className="text-xl font-black text-slate-900">Évaluation</h2>
                <button onClick={() => setShowNoteModal(false)} className="p-1 hover:bg-slate-100 rounded-full transition-colors">
                  <X className="w-5 h-5 text-slate-400" />
                </button>
              </div>
              <p className="text-sm text-slate-500 mb-6">Attribuez une note de performance à <strong>{selectedStage.name}</strong>.</p>
              
              <form onSubmit={handleAddNote} className="space-y-6">
                <div className="relative">
                  <input
                    type="number" step="0.5" min="0" max="20" autoFocus placeholder="0.0"
                    value={note} onChange={(e) => setNote(e.target.value)}
                    className="w-full text-center text-5xl font-black py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-blue-500 outline-none text-blue-600 transition-all"
                    required
                  />
                  <span className="absolute bottom-2 right-4 text-xs font-bold text-slate-300">/ 20</span>
                </div>
                <button type="submit" className="w-full bg-slate-900 text-white py-3 rounded-xl font-bold hover:bg-black transition-all shadow-lg shadow-slate-200">
                  Enregistrer la note
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const StatMini = ({ label, value, color }: { label: string, value: number, color: string }) => (
  <div className="bg-white px-4 py-2 rounded-xl border border-slate-100 shadow-sm flex flex-col min-w-[80px]">
    <span className="text-[9px] font-black text-slate-400 uppercase tracking-tighter">{label}</span>
    <span className={`text-lg font-black ${color}`}>{value}</span>
  </div>
);

const NoteBadge = ({ label, note, color }: { label: string, note: number | null | undefined, color: 'blue' | 'purple' }) => (
  <div className={`flex flex-col items-center justify-center w-11 h-11 rounded-xl border ${note ? (color === 'blue' ? 'bg-blue-50 border-blue-100' : 'bg-purple-50 border-purple-100') : 'bg-slate-50 border-slate-100 opacity-40'}`}>
    <span className="text-[7px] font-black uppercase text-slate-400 leading-none mb-0.5">{label}</span>
    <span className={`text-xs font-black ${note ? (color === 'blue' ? 'text-blue-700' : 'text-purple-700') : 'text-slate-300'}`}>
      {note ?? '-'}  {note ==null ? "Pas Note": note}
    </span>
  </div>
);

const ActionButton = ({ onClick, icon, color, tooltip }: { onClick: () => void, icon: React.ReactNode, color: string, tooltip: string }) => (
  <button 
    onClick={onClick}
    className={`p-2 rounded-lg transition-all ${color}`}
    title={tooltip}
  >
    {icon}
  </button>
);

export default EntrepriseStagaire;
