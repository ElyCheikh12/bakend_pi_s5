import React, { useState, useEffect, useMemo } from 'react';
import { 
  Search, Calendar, X, ChevronRight,
  ChevronLeft, ChevronsLeft, ChevronsRight,
  CheckCircle, NotebookIcon
} from 'lucide-react';
import { Stage } from './types';
import apiService from './apiService';

const EntrepriseStagaire: React.FC = () => {
  const [allStages, setAllStages] = useState<Stage[]>([]);
  const [filteredStages, setFilteredStages] = useState<Stage[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [showNoteModal, setShowNoteModal] = useState(false);
  const [selectedStage, setSelectedStage] = useState<Stage | null>(null);
  const [note, setNote] = useState('');
  const [noteError, setNoteError] = useState('');
  const [toast, setToast] = useState<{ message: string, type: 'success' | 'error' } | null>(null);
  
  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    fetchStagiaires();
  }, []);

  useEffect(() => {
    // Apply search filter
    if (searchQuery.trim() === '') {
      setFilteredStages(allStages);
    } else {
      const query = searchQuery.toLowerCase();
      const filtered = allStages.filter(stage => 
        stage.titreOffre?.toLowerCase().includes(query) ||
        stage.statut?.toLowerCase().includes(query)
      );
      setFilteredStages(filtered);
    }
    setCurrentPage(1); // Reset to first page when filtering
  }, [searchQuery, allStages]);

  // Calculate paginated stages
  const paginatedStages = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    return filteredStages.slice(startIndex, endIndex);
  }, [filteredStages, currentPage, pageSize]);

  // Calculate total pages
  useEffect(() => {
    const total = Math.ceil(filteredStages.length / pageSize);
    setTotalPages(total || 1);
  }, [filteredStages, pageSize]);

  const fetchStagiaires = async () => {
    try {
      setLoading(true);
      const res = await apiService.getInternships();
      
      // Handle both array response and paginated response
      const stagesArray = Array.isArray(res) ? res : (res.results || []);
      setAllStages(stagesArray);
      setFilteredStages(stagesArray);
      
      setTimeout(() => {
        setLoading(false);
      }, 800);
    } catch (error) {
      console.error('Erreur lors du chargement des stagiaires:', error);
      setLoading(false);
      showToast('Erreur lors du chargement des stagiaires', 'error');
    }
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleAddNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStage) return;
    
    const n = parseFloat(note);
    
    // Validate note
    if (isNaN(n) || n < 0 || n > 20) {
      setNoteError('Veuillez entrer une note valide entre 0 et 20.');
      return;
    }
    
    // Reset error
    setNoteError('');
    
    try {
      // Call API to add note
      await apiService.handleAddNote(selectedStage.id.toString(), n);
      
      // Update local state
      setAllStages(prev => prev.map(s => s.id === selectedStage.id ? { ...s, noteEntreprise: n } : s));
      setFilteredStages(prev => prev.map(s => s.id === selectedStage.id ? { ...s, noteEntreprise: n } : s));
      
      showToast('Note enregistrée avec succès !');
      setShowNoteModal(false);
      setSelectedStage(null);
      setNote('');
    } catch (error) {
      console.error('Erreur lors de l\'enregistrement de la note:', error);
      showToast('Erreur lors de l\'enregistrement de la note', 'error');
    }
  };

  const handleArchive = (stageId: number) => {
    if (!confirm('Êtes-vous sûr de vouloir archiver ce stage ?')) return;
    // handleUpdateStatut(stageId, 'Archivé');
  };

  const stats = useMemo(() => ({
    total: allStages.length,
    enAttente: allStages.filter(s => s.statut === 'En attente').length,
    enCours: allStages.filter(s => s.statut === 'En cours').length,
    termines: allStages.filter(s => s.statut === 'Terminé').length,
  }), [allStages]);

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
      {/* Toast notification */}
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
        {/* Optional: Add stats cards here */}
        <div className="flex gap-4">
          
         
        </div>
      </div>

      {/* Filters & Search Bar */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            <input 
              type="text" 
              placeholder="Rechercher par nom, offre ou statut..." 
              className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all text-sm"
              value={searchQuery}
              onChange={handleSearch}
            />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-slate-600 whitespace-nowrap">Afficher:</span>
            <select 
              value={pageSize}
              onChange={(e) => {
                setPageSize(Number(e.target.value));
                setCurrentPage(1);
              }}
              className="px-3 py-2 bg-white border border-slate-200 rounded-lg text-slate-900 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none text-sm"
            >
              <option value="5">5</option>
              <option value="10">10</option>
              <option value="20">20</option>
              <option value="50">50</option>
            </select>
          </div>
        </div>

        {/* Table Container */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <table className="w-full border-collapse min-w-[1000px]">
            <thead>
              <tr className="text-left bg-slate-50/80">
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Stagiaire</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Offre & Titre</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Matricule</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Période</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider text-center">Statut</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider text-center">Notes / 20</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="w-full">
              {paginatedStages.length > 0 ? (
                paginatedStages.map((stage) => (
                  <tr key={stage.id} className="hover:bg-slate-50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div>
                          <div className="text-sm font-bold text-slate-900">{stage.name}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-semibold text-slate-800">{stage.titreOffre}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-semibold text-slate-800">{stage.matricule}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1.5 text-xs text-slate-600 font-medium">
                        <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      
                          <span>
                           {stage.periode}
                          </span>
                        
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
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <ActionButton 
                          onClick={() => { 
                            setSelectedStage(stage); 
                            setShowNoteModal(true); 
                            setNote(stage.noteEntreprise?.toString() || ''); 
                          }}
                          icon={<NotebookIcon className="w-4 h-4" />}
                          color="text-amber-600 hover:bg-amber-50"
                          tooltip={stage.noteEntreprise ? "Modifier la note" : "Ajouter une note"}
                        />
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-slate-500">
                    {searchQuery ? 'Aucun stage ne correspond à votre recherche' : 'Aucun stage trouvé'}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
          
          {/* Pagination */}
          {filteredStages.length > 0 && (
            <div className="bg-gray-50 px-4 py-3 border-t border-gray-200">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="text-sm text-gray-700">
                    <span className="font-medium">Résultats :</span>{' '}
                    {((currentPage - 1) * pageSize) + 1} -{' '}
                    {Math.min(currentPage * pageSize, filteredStages.length)}{' '}
                    sur {filteredStages.length} stages
                  </div>
                </div>
                
                <div className="flex items-center gap-1">
                  {/* First Page */}
                  <button
                    onClick={() => handlePageChange(1)}
                    disabled={currentPage === 1}
                    className="p-2 border border-gray-300 rounded disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white transition-colors"
                    title="Première page"
                  >
                    <ChevronsLeft className="w-4 h-4" />
                  </button>
                  
                  {/* Previous Page */}
                  <button
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="p-2 border border-gray-300 rounded disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white transition-colors"
                    title="Page précédente"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  
                  {/* Page Numbers */}
                  {(() => {
                    const pages = [];
                    const maxVisible = 5;
                    let start = Math.max(1, currentPage - Math.floor(maxVisible / 2));
                    let end = Math.min(totalPages, start + maxVisible - 1);
                    
                    if (end - start + 1 < maxVisible) {
                      start = Math.max(1, end - maxVisible + 1);
                    }
                    
                    for (let i = start; i <= end; i++) {
                      pages.push(
                        <button
                          key={i}
                          onClick={() => handlePageChange(i)}
                          className={`min-w-[40px] px-3 py-2 border text-sm transition-colors ${
                            currentPage === i
                              ? 'bg-blue-600 text-white border-blue-600'
                              : 'border-gray-300 hover:bg-gray-50'
                          }`}
                        >
                          {i}
                        </button>
                      );
                    }
                    
                    if (start > 1) {
                      pages.unshift(
                        <span key="start-ellipsis" className="px-2 text-gray-500">
                          ...
                        </span>
                      );
                    }
                    
                    if (end < totalPages) {
                      pages.push(
                        <span key="end-ellipsis" className="px-2 text-gray-500">
                          ...
                        </span>
                      );
                    }
                    
                    return pages;
                  })()}
                  
                  {/* Next Page */}
                  <button
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="p-2 border border-gray-300 rounded disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white transition-colors"
                    title="Page suivante"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  
                  {/* Last Page */}
                  <button
                    onClick={() => handlePageChange(totalPages)}
                    disabled={currentPage === totalPages}
                    className="p-2 border border-gray-300 rounded disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white transition-colors"
                    title="Dernière page"
                  >
                    <ChevronsRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Note Modal */}
      {showNoteModal && selectedStage && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-[110] p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200 border border-slate-100">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <h2 className="text-xl font-black text-slate-900">
                  {selectedStage.noteEntreprise ? 'Modifier la note' : 'Ajouter une note'}
                </h2>
                <button onClick={() => setShowNoteModal(false)} className="p-1 hover:bg-slate-100 rounded-full transition-colors">
                  <X className="w-5 h-5 text-slate-400" />
                </button>
              </div>
              <p className="text-sm text-slate-500 mb-6">
                Attribuez une note de performance à <strong>{selectedStage.name}</strong>.
              </p>
              
              {noteError && (
                <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
                  {noteError}
                </div>
              )}
              
              <form onSubmit={handleAddNote} className="space-y-6">
                <div className="relative">
                  <input
                    type="number" 
                    step="0.5" 
                    min="0" 
                    max="20" 
                    autoFocus 
                    placeholder="0.0"
                    value={note} 
                    onChange={(e) => {
                      setNote(e.target.value);
                      if (noteError) setNoteError('');
                    }}
                    className={`w-full text-center text-5xl font-black py-4 bg-slate-50 border-2 rounded-2xl focus:outline-none transition-all ${
                      noteError 
                        ? 'border-red-300 text-red-600' 
                        : 'border-slate-100 text-blue-600 focus:border-blue-500'
                    }`}
                    required
                  />
                  <span className="absolute bottom-2 right-4 text-xs font-bold text-slate-300">/ 20</span>
                </div>
                <div className="flex gap-3">
                  <button 
                    type="button"
                    onClick={() => setShowNoteModal(false)}
                    className="flex-1 bg-slate-100 text-slate-700 py-3 rounded-xl font-bold hover:bg-slate-200 transition-all"
                  >
                    Annuler
                  </button>
                  <button 
                    type="submit" 
                    className="flex-1 bg-slate-900 text-white py-3 rounded-xl font-bold hover:bg-black transition-all shadow-lg shadow-slate-200"
                  >
                    Enregistrer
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

const NoteBadge = ({ label, note, color }: { label: string, note: number | null | undefined, color: 'blue' | 'purple' }) => (
  <div className={`flex flex-col items-center justify-center w-11 h-11 rounded-xl border ${note !== undefined && note !== null ? (color === 'blue' ? 'bg-blue-50 border-blue-100' : 'bg-purple-50 border-purple-100') : 'bg-slate-50 border-slate-100 opacity-40'}`}>
    <span className="text-[7px] font-black uppercase text-slate-400 leading-none mb-0.5">{label}</span>
    <span className={`text-xs font-black ${note !== undefined && note !== null ? (color === 'blue' ? 'text-blue-700' : 'text-purple-700') : 'text-slate-300'}`}>
      {note !== undefined && note !== null ? note.toFixed(1) : '-'}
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