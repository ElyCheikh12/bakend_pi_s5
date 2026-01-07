
// import React, { useState, useEffect, useMemo } from 'react';
// import { 
//   Users, Star, Archive, Download, CheckCircle, 
//   Clock, Award, Search, Mail, Briefcase,
//   Calendar, AlertCircle, X, MoreHorizontal,
//   ChevronRight, ExternalLink,
//   NotebookIcon
// } from 'lucide-react';
// import { Stage} from './types';
// import apiService from './apiServices';
// // import { MOCK_STAGES } from '../mockData';

// const Etudiantstages: React.FC = () => {
//   const [stages, setStages] = useState<Stage[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [filter, setFilter] = useState<'all' | Stage>('all');
//   const [searchQuery, setSearchQuery] = useState('');
//   const [showNoteModal, setShowNoteModal] = useState(false);
//   const [selectedStage, setSelectedStage] = useState<Stage | null>(null);
//   const [note, setNote] = useState('');
//   const [toast, setToast] = useState<{ message: string, type: 'success' | 'error' } | null>(null);

//   useEffect(() => {
//     fetchStagiaires();
//   }, []);

//   const fetchStagiaires = async () => {
//     try {

//       const res= await apiService.getStages();

//       setLoading(true);
//       setStages(res.results);
//       setTimeout(() => {
//         setLoading(false);
//       }, 800);
//     } catch (error) {
//       console.error('Erreur lors du chargement des stagiaires:', error);
//       setLoading(false);
//     }
    
//   };



//   const stats = useMemo(() => ({
//     total: stages.length,
//     enAttente: stages.filter(s => s.statut === 'En attente').length,
//     enCours: stages.filter(s => s.statut === 'En cours').length,
//     termines: stages.filter(s => s.statut === 'Terminé').length,
//   }), [stages]);



//   const getStatutStyles = (statut: string) => {
//     switch (statut) {
//       case 'En attente': return 'bg-amber-50 text-amber-700 border-amber-100';
//       case 'En cours': return 'bg-blue-50 text-blue-700 border-blue-100';
//       case 'Terminé': return 'bg-emerald-50 text-emerald-700 border-emerald-100';
//       case 'Archivé': return 'bg-slate-50 text-slate-700 border-slate-100';
//       default: return 'bg-gray-50 text-gray-700 border-gray-100';
//     }
//   };

//   if (loading) {
//     return (
//       <div className="flex flex-col justify-center items-center h-[60vh] space-y-4">
//         <div className="w-12 h-12 rounded-full border-4 border-slate-200 border-t-blue-600 animate-spin"></div>
//         <p className="text-slate-500 font-medium">Récupération des données...</p>
//       </div>
//     );
//   }

//   return (
//     <div className="max-w-[1400px] mx-auto space-y-8 animate-in fade-in duration-500">
//       {toast && (
//         <div className={`fixed top-4 right-4 z-[100] px-6 py-3 rounded-lg shadow-2xl flex items-center space-x-3 transition-all transform animate-in slide-in-from-right duration-300 ${toast.type === 'success' ? 'bg-emerald-600 text-white' : 'bg-red-600 text-white'}`}>
//           <CheckCircle className="w-5 h-5" />
//           <span className="font-medium">{toast.message}</span>
//         </div>
//       )}

//       {/* Header section */}
//       <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
//         <div>
//           <h1 className="text-3xl font-black text-slate-900 tracking-tight">Liste des Stagiaires</h1>
//           <p className="text-slate-500">Gérez le cycle de vie de vos stagiaires en un coup d'œil.</p>
//         </div>
      
//       </div>

//       {/* Filters & Search Bar */}
//       <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
//         <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex flex-col md:flex-row gap-4">
//           <div className="relative flex-1">
//             <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
//             <input 
//               type="text" 
//               placeholder="Rechercher par nom ou offre..." 
//               className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all text-sm"
//               value={searchQuery}
//               onChange={(e) => setSearchQuery(e.target.value)}
//             />
//           </div>
        
//         </div>

//         {/* Table Container */}
//         <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
//           <table className="w-full border-collapse min-w-[1000px]">
//             <thead>
//               <tr className="text-left bg-slate-50/80">
//                 <th className="px-6 py-4 text-[11px] font-black text-slate-500 uppercase tracking-widest border-b border-slate-100">Entreprise</th>
//                 <th className="px-6 py-4 text-[11px] font-black text-slate-500 uppercase tracking-widest border-b border-slate-100">Offre & Département</th>
//                 <th className="px-6 py-4 text-[11px] font-black text-slate-500 uppercase tracking-widest border-b border-slate-100">Période</th>
//                 <th className="px-6 py-4 text-[11px] font-black text-slate-500 uppercase tracking-widest border-b border-slate-100 text-center">Statut</th>
//                 <th className="px-6 py-4 text-[11px] font-black text-slate-500 uppercase tracking-widest border-b border-slate-100 text-center">Notes / 20</th>
//                 {/* <th className="px-6 py-4 text-[11px] font-black text-slate-500 uppercase tracking-widest border-b border-slate-100 text-right">Actions</th> */}
//               </tr>
//             </thead>
//             <tbody className="divide-y divide-slate-50">
//               {stages.map((stage) => (
//                 <tr key={stage.id} className="hover:bg-slate-50 transition-colors group">
//                   <td className="px-6 py-4">
//                     <div className="flex items-center gap-3">
//                       {/* <img src={stage.etudiantDetails.avatar} className="w-9 h-9 rounded-full object-cover ring-2 ring-white" alt="" /> */}
//                       <div>
//                         <div className="text-sm font-bold text-slate-900">{stage.entrepriseName}</div>
//                         {/* <div className="text-xs text-slate-500 font-medium">{stage..email}</div> */}
//                       </div>
//                     </div>
//                   </td>
//                   <td className="px-6 py-4">
//                     <div className="text-sm font-semibold text-slate-800">{stage.titreOffre}</div>
//                     {/* <div className="text-[10px] font-bold text-blue-600 uppercase tracking-tight">{stage.offreDetails.departement}</div> */}
//                   </td>
//                   <td className="px-6 py-4">
//                     <div className="flex items-center gap-1.5 text-xs text-slate-600 font-medium">
//                       <Calendar className="w-3.5 h-3.5 text-slate-400" />
//                       {stage.periode}
//                     </div>
//                   </td>
//                   <td className="px-6 py-4 text-center">
//                     <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-black border uppercase tracking-wider ${getStatutStyles(stage.statut)}`}>
//                       {stage.statut}
//                     </span>
//                   </td>
//                   <td className="px-6 py-4">
//                     <div className="flex items-center justify-center gap-2">
//                     </div>
//                   </td>
                
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* Note Modal */}
     
//     </div>
//   );
// };




// const ActionButton = ({ onClick, icon, color, tooltip }: { onClick: () => void, icon: React.ReactNode, color: string, tooltip: string }) => (
//   <button 
//     onClick={onClick}
//     className={`p-2 rounded-lg transition-all ${color}`}
//     title={tooltip}
//   >
//     {icon}
//   </button>
// );

// export default Etudiantstages;


import React, { useState, useEffect, useMemo } from 'react';
import { 
  Users, Star, Archive, Download, CheckCircle, 
  Clock, Award, Search, Mail, Briefcase,
  Calendar, AlertCircle, X, MoreHorizontal,
  ChevronRight, ExternalLink,
  NotebookIcon, Upload, FileText, FileCheck
} from 'lucide-react';
import { Stage} from './types';
import apiService from './apiServices';

const Etudiantstages: React.FC = () => {
  const [stages, setStages] = useState<Stage[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | Stage>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showNoteModal, setShowNoteModal] = useState(false);
  const [selectedStage, setSelectedStage] = useState<Stage | null>(null);
  const [note, setNote] = useState('');
  const [toast, setToast] = useState<{ message: string, type: 'success' | 'error' } | null>(null);
  const [uploadModal, setUploadModal] = useState(false);
  const [uploadType, setUploadType] = useState<'attestation' | 'convention' | null>(null);
  const [uploadFile, setUploadFile] = useState<File | null>(null);

  useEffect(() => {
    fetchStagiaires();
  }, []);

  const fetchStagiaires = async () => {
    try {
      const res = await apiService.getStages();
      setLoading(true);
      setStages(res.results);
      setTimeout(() => {
        setLoading(false);
      }, 800);
    } catch (error) {
      console.error('Erreur lors du chargement des stagiaires:', error);
      setLoading(false);
    }
  };

  // Fonction pour gérer l'upload
  const handleUpload = async () => {
    if (!selectedStage || !uploadFile || !uploadType) return;

    try {
      const formData = new FormData();
      formData.append('file', uploadFile);
      formData.append('stageId', selectedStage.id.toString());
      formData.append('documentType', uploadType);

      // Appel API pour uploader le document
      await apiService.uploadDocument(formData);
      
      setToast({ 
        message: `${uploadType === 'attestation' ? 'Attestation' : 'Convention'} téléchargée avec succès!`, 
        type: 'success' 
      });
      
      // Recharger les données
      fetchStagiaires();
      setUploadModal(false);
      setUploadFile(null);
      setUploadType(null);
      setSelectedStage(null);
      
    } catch (error) {
      console.error('Erreur lors du téléchargement:', error);
      setToast({ 
        message: 'Erreur lors du téléchargement du document', 
        type: 'error' 
      });
    }
  };

  // Fonction pour ouvrir le modal d'upload
  const openUploadModal = (stage: Stage, type: 'attestation' | 'convention') => {
    setSelectedStage(stage);
    setUploadType(type);
    setUploadModal(true);
  };

  const stats = useMemo(() => ({
    total: stages.length,
    enAttente: stages.filter(s => s.statut === 'En attente').length,
    enCours: stages.filter(s => s.statut === 'En cours').length,
    termines: stages.filter(s => s.statut === 'Terminé').length,
  }), [stages]);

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
        </div>

        {/* Table Container */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <table className="w-full border-collapse min-w-[1000px]">
            <thead>
              <tr className="text-left bg-slate-50/80">
                <th className="px-6 py-4 text-[11px] font-black text-slate-500 uppercase tracking-widest border-b border-slate-100">Entreprise</th>
                <th className="px-6 py-4 text-[11px] font-black text-slate-500 uppercase tracking-widest border-b border-slate-100">Offre Titre</th>
                <th className="px-6 py-4 text-[11px] font-black text-slate-500 uppercase tracking-widest border-b border-slate-100">Période</th>
                <th className="px-6 py-4 text-[11px] font-black text-slate-500 uppercase tracking-widest border-b border-slate-100 text-center">Statut</th>
                <th className="px-6 py-4 text-[11px] font-black text-slate-500 uppercase tracking-widest border-b border-slate-100 text-center">Documents</th>
                <th className="px-6 py-4 text-[11px] font-black text-slate-500 uppercase tracking-widest border-b border-slate-100 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {stages.map((stage) => (
                <tr key={stage.id} className="hover:bg-slate-50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div>
                        <div className="text-sm font-bold text-slate-900">{stage.entrepriseName}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-semibold text-slate-800">{stage.titreOffre}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1.5 text-xs text-slate-600 font-medium">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      {stage.periode}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-black border uppercase tracking-wider ${getStatutStyles(stage.statut)}`}>
                      {stage.statut}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col gap-2 items-center">
                      {/* Attestation */}
                      <div className="flex items-center gap-2">
                        <div className={`flex items-center gap-1 ${stage.has_attestation ? 'text-emerald-600' : 'text-amber-600'}`}>
                          <FileText className="w-4 h-4" />
                          <span className="text-xs font-medium">Attestation</span>
                        </div>
                        {stage.has_attestation ? (
                          <CheckCircle className="w-4 h-4 text-emerald-500" />
                        ) : (
                          <AlertCircle className="w-4 h-4 text-amber-500" />
                        )}
                      </div>
                      
                      {/* Convention */}
                      <div className="flex items-center gap-2">
                        <div className={`flex items-center gap-1 ${stage.has_convention ? 'text-emerald-600' : 'text-amber-600'}`}>
                          <FileCheck className="w-4 h-4" />
                          <span className="text-xs font-medium">Convention</span>
                        </div>
                        {stage.has_convention ? (
                          <CheckCircle className="w-4 h-4 text-emerald-500" />
                        ) : (
                          <AlertCircle className="w-4 h-4 text-amber-500" />
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <div className="flex justify-center gap-2">
                      {/* Bouton pour uploader attestation manquante */}
                      {!stage.has_attestation && (
                        <button
                          onClick={() => openUploadModal(stage, 'attestation')}
                          className="flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
                          title="Télécharger l'attestation"
                        >
                          <Upload className="w-3 h-3" />
                          Attestation
                        </button>
                      )}
                      
                      {/* Bouton pour uploader convention manquante */}
                      {!stage.has_convention && (
                        <button
                          onClick={() => openUploadModal(stage, 'convention')}
                          className="flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-white bg-purple-600 hover:bg-purple-700 rounded-lg transition-colors"
                          title="Télécharger la convention"
                        >
                          <Upload className="w-3 h-3" />
                          Convention
                        </button>
                      )}
                      
                      {/* Si tous les documents sont présents */}
                      {stage.has_attestation && stage.has_convention && (
                        <span className="text-xs text-emerald-600 font-medium flex items-center gap-1">
                          <CheckCircle className="w-4 h-4" />
                          Complet
                        </span>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal d'upload */}
      {uploadModal && selectedStage && uploadType && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-slate-900">
                Télécharger {uploadType === 'attestation' ? "l'attestation" : "la convention"}
              </h3>
              <button
                onClick={() => setUploadModal(false)}
                className="text-slate-400 hover:text-slate-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="mb-6">
              <p className="text-slate-600 mb-2">
                Pour <span className="font-semibold">{selectedStage.entrepriseName}</span> - {selectedStage.titreOffre}
              </p>
              <p className="text-sm text-slate-500">
                Veuillez sélectionner le fichier à télécharger (PDF, DOC, DOCX, JPG, PNG)
              </p>
            </div>
            
            <div className="mb-6">
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Fichier {uploadType === 'attestation' ? "d'attestation" : "de convention"}
              </label>
              <input
                type="file"
                accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                onChange={(e) => setUploadFile(e.target.files?.[0] || null)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              />
              {uploadFile && (
                <p className="mt-2 text-sm text-emerald-600 font-medium">
                  ✓ {uploadFile.name} sélectionné
                </p>
              )}
            </div>
            
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setUploadModal(false)}
                className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-800 transition-colors"
              >
                Annuler
              </button>
              <button
                onClick={handleUpload}
                disabled={!uploadFile}
                className={`px-4 py-2 text-sm font-medium text-white rounded-lg transition-colors ${
                  uploadFile 
                    ? uploadType === 'attestation' 
                      ? 'bg-blue-600 hover:bg-blue-700' 
                      : 'bg-purple-600 hover:bg-purple-700'
                    : 'bg-slate-300 cursor-not-allowed'
                }`}
              >
                Télécharger
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Etudiantstages;