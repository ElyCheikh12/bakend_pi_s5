// import React, { useState, useEffect } from 'react';
// import { 
//   Building2, Calendar, FileText, FileCheck, Upload, 
//   CheckCircle, AlertCircle, Download, Mail, User,
//   Clock, Award, CreditCard, MapPin, Phone, MessageSquare,
//   ChevronRight, ExternalLink, UploadCloud
// } from 'lucide-react';
// import { Stage } from './types';
// import apiService from './apiServices';

// const MesStages: React.FC = () => {
//   const [stages, setStages] = useState<Stage[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [uploadModal, setUploadModal] = useState(false);
//   const [uploadType, setUploadType] = useState<'attestation' | 'convention' | null>(null);
//   const [uploadFile, setUploadFile] = useState<File | null>(null);
//   const [toast, setToast] = useState<{ message: string, type: 'success' | 'error' } | null>(null);
//   const [updatingPlagePaiement, setUpdatingPlagePaiement] = useState(false);
//   const [newPlagePaiement, setNewPlagePaiement] = useState('');
//   const [selectedStage, setSelectedStage] = useState<Stage | null>(null);

//   useEffect(() => {
//     fetchMonStage();
//   }, []);

//   const fetchMonStage = async () => {
//     try {
//       const res = await apiService.getStages();
//       setLoading(false);
//       // Supposons que l'API retourne les stages de l'étudiant connecté
//       setStages(res.results || []);
//       // Prendre le premier stage (étudiant a normalement un seul stage)
//       const currentStage = res.results?.[0] || null;
//       setSelectedStage(currentStage);
//       if (currentStage?.plage_paiement) {
//         setNewPlagePaiement(currentStage.plage_paiement);
//       }
//     } catch (error) {
//       console.error('Erreur lors du chargement du stage:', error);
//       setLoading(false);
//     }
//   };

//   const handleUpload = async () => {
//     if (!selectedStage || !uploadFile || !uploadType) return;

//     try {
//       const formData = new FormData();
//       formData.append('file', uploadFile);
//       formData.append('stageId', selectedStage.id.toString());
//       formData.append('documentType', uploadType);

//       await apiService.uploadDocument(formData);
      
//       setToast({ 
//         message: `${uploadType === 'attestation' ? 'Attestation' : 'Convention'} téléchargée avec succès!`, 
//         type: 'success' 
//       });
      
//       fetchMonStage();
//       setUploadModal(false);
//       setUploadFile(null);
//       setUploadType(null);
      
//     } catch (error) {
//       console.error('Erreur lors du téléchargement:', error);
//       setToast({ 
//         message: 'Erreur lors du téléchargement du document', 
//         type: 'error' 
//       });
//     }
//   };

//   const handleUpdatePlagePaiement = async () => {
//     if (!selectedStage || !newPlagePaiement.trim()) return;

//     setUpdatingPlagePaiement(true);
//     try {
//       // await apiService.updatePlagePaiement(selectedStage.id, newPlagePaiement);
//       setToast({
//         message: 'Plage de paiement mise à jour avec succès!',
//         type: 'success'
//       });
//       fetchMonStage();
//     } catch (error) {
//       setToast({
//         message: 'Erreur lors de la mise à jour',
//         type: 'error'
//       });
//     } finally {
//       setUpdatingPlagePaiement(false);
//     }
//   };

//   const getStatutColor = (statut: string) => {
//     switch (statut) {
//       case 'En attente': return 'bg-amber-100 text-amber-800';
//       case 'En cours': return 'bg-blue-100 text-blue-800';
//       case 'Terminé': return 'bg-emerald-100 text-emerald-800';
//       case 'Archivé': return 'bg-slate-100 text-slate-800';
//       default: return 'bg-gray-100 text-gray-800';
//     }
//   };

//   if (loading) {
//     return (
//       <div className="flex flex-col justify-center items-center h-[60vh] space-y-4">
//         <div className="w-12 h-12 rounded-full border-4 border-slate-200 border-t-blue-600 animate-spin"></div>
//         <p className="text-slate-500 font-medium">Chargement de votre stage...</p>
//       </div>
//     );
//   }

//   if (!selectedStage || stages.length === 0) {
//     return (
//       <div className="max-w-4xl mx-auto">
//         <div className="text-center py-12">
//           <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-blue-50 flex items-center justify-center">
//             <Building2 className="w-10 h-10 text-blue-500" />
//           </div>
//           <h2 className="text-2xl font-bold text-slate-900 mb-3">
//             Aucun stage en cours
//           </h2>
//           <p className="text-slate-600 max-w-md mx-auto mb-8">
//             Vous n'avez pas encore de stage attribué pour cette année universitaire.
//           </p>
//           <button 
//             onClick={() => window.location.href = '/offres'}
//             className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
//           >
//             <ExternalLink className="w-4 h-4" />
//             Voir les offres disponibles
//           </button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in duration-500">
//       {/* Toast Notification */}
//       {toast && (
//         <div className={`fixed top-4 right-4 z-50 px-6 py-3 rounded-lg shadow-2xl flex items-center space-x-3 transition-all transform animate-in slide-in-from-right duration-300 ${toast.type === 'success' ? 'bg-emerald-600 text-white' : 'bg-red-600 text-white'}`}>
//           <CheckCircle className="w-5 h-5" />
//           <span className="font-medium">{toast.message}</span>
//         </div>
//       )}

//       {/* Header */}
//       <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
//         <div>
//           <h1 className="text-3xl font-black text-slate-900 tracking-tight">Mon Stage</h1>
//           <p className="text-slate-500">Informations sur votre stage actuel</p>
//         </div>
//         <div className="flex items-center gap-3">
//           <span className={`px-4 py-2 rounded-full text-sm font-bold ${getStatutColor(selectedStage.statut)}`}>
//             {selectedStage.statut}
//           </span>
//           {selectedStage.remunerer && (
//             <span className="px-4 py-2 bg-emerald-100 text-emerald-800 rounded-full text-sm font-bold flex items-center gap-2">
//               <Award className="w-4 h-4" />
//               Stage rémunéré
//             </span>
//           )}
//         </div>
//       </div>

//       {/* Main Card */}
//       <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden">
//         {/* Stage Info */}
//         <div className="p-8">
//           <div className="grid md:grid-cols-2 gap-8">
//             {/* Colonne gauche - Informations du stage */}
//             <div className="space-y-8">
//               {/* Sujet du stage */}
//               <div>
//                 <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">
//                   Sujet du stage
//                 </h3>
//                 <p className="text-lg font-semibold text-slate-900">
//                   {selectedStage.sujet_stage}
//                 </p>
//               </div>

//               {/* Entreprise */}
//               <div>
//                 <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-2">
//                   <Building2 className="w-4 h-4" />
//                   Entreprise
//                 </h3>
//                 <div className="space-y-2">
//                   <p className="text-lg font-bold text-blue-700">{selectedStage.entreprise_nom}</p>
//                   <div className="space-y-1">
//                     <p className="text-sm text-slate-700 flex items-center gap-2">
//                       <User className="w-4 h-4 text-slate-400" />
//                       <span className="font-medium">Responsable:</span> {selectedStage.nom_responsable_entrprise}
//                     </p>
//                     <p className="text-sm text-slate-700 flex items-center gap-2">
//                       <Phone className="w-4 h-4 text-slate-400" />
//                       <span className="font-medium">Contact:</span> {selectedStage.contact_entrprise}
//                     </p>
//                   </div>
//                 </div>
//               </div>

//               {/* Encadrant académique */}
//               {selectedStage.enseignant && (
//                 <div>
//                   <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">
//                     Encadrant académique
//                   </h3>
//                   <p className="text-lg font-semibold text-slate-900">
//                     {selectedStage.enseignant}
//                   </p>
//                 </div>
//               )}
//             </div>

//             {/* Colonne droite - Documents et paiement */}
//             <div className="space-y-8">
//               {/* Documents */}
//               <div>
//                 <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">
//                   Documents requis
//                 </h3>
//                 <div className="space-y-4">
//                   {/* Attestation */}
//                   <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
//                     <div className="flex items-center gap-3">
//                       <div className={`p-2 rounded-lg ${selectedStage.has_attestation ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
//                         <FileText className="w-5 h-5" />
//                       </div>
//                       <div>
//                         <p className="font-semibold text-slate-900">Attestation de stage</p>
//                         <p className="text-sm text-slate-500">Document attestant votre présence</p>
//                       </div>
//                     </div>
//                     <div className="flex items-center gap-3">
//                       {selectedStage.has_attestation ? (
//                         <>
//                           <CheckCircle className="w-5 h-5 text-emerald-500" />
//                           <button 
//                             onClick={() => window.open(selectedStage.attestation_url, '_blank')}
//                             className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors"
//                           >
//                             <Download className="w-4 h-4" />
//                             Télécharger
//                           </button>
//                         </>
//                       ) : (
//                         <>
//                           <AlertCircle className="w-5 h-5 text-amber-500" />
//                           <button
//                             onClick={() => {
//                               setUploadType('attestation');
//                               setUploadModal(true);
//                             }}
//                             className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
//                           >
//                             <Upload className="w-4 h-4" />
//                             Envoyer
//                           </button>
//                         </>
//                       )}
//                     </div>
//                   </div>

//                   {/* Convention */}
//                   <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
//                     <div className="flex items-center gap-3">
//                       <div className={`p-2 rounded-lg ${selectedStage.has_convention ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
//                         <FileCheck className="w-5 h-5" />
//                       </div>
//                       <div>
//                         <p className="font-semibold text-slate-900">Convention de stage</p>
//                         <p className="text-sm text-slate-500">Document officiel de l'entreprise</p>
//                       </div>
//                     </div>
//                     <div className="flex items-center gap-3">
//                       {selectedStage.has_convention ? (
//                         <>
//                           <CheckCircle className="w-5 h-5 text-emerald-500" />
//                           <button 
//                             onClick={() => window.open(selectedStage.convention_url, '_blank')}
//                             className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors"
//                           >
//                             <Download className="w-4 h-4" />
//                             Télécharger
//                           </button>
//                         </>
//                       ) : (
//                         <>
//                           <AlertCircle className="w-5 h-5 text-amber-500" />
//                           <button
//                             onClick={() => {
//                               setUploadType('convention');
//                               setUploadModal(true);
//                             }}
//                             className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-purple-600 hover:bg-purple-700 rounded-lg transition-colors"
//                           >
//                             <Upload className="w-4 h-4" />
//                             Envoyer
//                           </button>
//                         </>
//                       )}
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               {/* Plage de paiement */}
//               <div>
//                 <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4 flex items-center gap-2">
//                   <CreditCard className="w-4 h-4" />
//                   Informations de paiement
//                 </h3>
//                 <div className="p-4 bg-slate-50 rounded-xl">
//                   <div className="space-y-3">
//                     <div className="flex items-center justify-between">
//                       <span className="font-medium text-slate-900">Plage de paiement</span>
//                       <span className={`px-2 py-1 rounded text-sm font-medium ${selectedStage.plage_paiement && selectedStage.plage_paiement !== 'pas Encors connait' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
//                         {selectedStage.plage_paiement || 'Non renseignée'}
//                       </span>
//                     </div>
//                     <div className="flex gap-2">
//                       <input
//                         type="text"
//                         value={newPlagePaiement}
//                         onChange={(e) => setNewPlagePaiement(e.target.value)}
//                         placeholder="Ex: 1-15 du mois, Dernière semaine..."
//                         className="flex-1 px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
//                       />
//                       <button
//                         onClick={handleUpdatePlagePaiement}
//                         disabled={updatingPlagePaiement || !newPlagePaiement.trim()}
//                         className="px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
//                       >
//                         {updatingPlagePaiement ? 'Mise à jour...' : 'Mettre à jour'}
//                       </button>
//                     </div>
//                     <p className="text-xs text-slate-500">
//                       Cette information sera visible par l'administration pour le traitement de votre rémunération.
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Footer - Commentaires */}
//         {selectedStage.commentaire && (
//           <div className="border-t border-slate-200 p-8 bg-blue-50/50">
//             <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-2">
//               <MessageSquare className="w-4 h-4" />
//               Commentaires
//             </h3>
//             <div className="p-4 bg-white rounded-xl border border-slate-200">
//               <p className="text-slate-700">{selectedStage.commentaire}</p>
//             </div>
//           </div>
//         )}
//       </div>

//       {/* Actions rapides */}
//       <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
//         <button
//           onClick={() => {
//             setUploadType('attestation');
//             setUploadModal(true);
//           }}
//           disabled={selectedStage.has_attestation}
//           className={`flex items-center justify-center gap-3 p-4 rounded-xl transition-all group ${selectedStage.has_attestation 
//             ? 'bg-emerald-50 border-2 border-emerald-100 cursor-default' 
//             : 'bg-white border-2 border-blue-100 hover:border-blue-300 hover:bg-blue-50'}`}
//         >
//           <div className={`p-2 rounded-lg ${selectedStage.has_attestation ? 'bg-emerald-100 text-emerald-600' : 'bg-blue-100 text-blue-600 group-hover:bg-blue-200'}`}>
//             <UploadCloud className="w-5 h-5" />
//           </div>
//           <span className="font-semibold text-slate-900">
//             {selectedStage.has_attestation ? 'Attestation envoyée' : 'Envoyer attestation'}
//           </span>
//         </button>

//         <button
//           onClick={() => {
//             setUploadType('convention');
//             setUploadModal(true);
//           }}
//           disabled={selectedStage.has_convention}
//           className={`flex items-center justify-center gap-3 p-4 rounded-xl transition-all group ${selectedStage.has_convention 
//             ? 'bg-emerald-50 border-2 border-emerald-100 cursor-default' 
//             : 'bg-white border-2 border-purple-100 hover:border-purple-300 hover:bg-purple-50'}`}
//         >
//           <div className={`p-2 rounded-lg ${selectedStage.has_convention ? 'bg-emerald-100 text-emerald-600' : 'bg-purple-100 text-purple-600 group-hover:bg-purple-200'}`}>
//             <FileCheck className="w-5 h-5" />
//           </div>
//           <span className="font-semibold text-slate-900">
//             {selectedStage.has_convention ? 'Convention envoyée' : 'Envoyer convention'}
//           </span>
//         </button>

//         <button
//           onClick={() => window.location.href = `/offre/${selectedStage.id}`}
//           className="flex items-center justify-center gap-3 p-4 bg-white border-2 border-slate-100 rounded-xl hover:border-slate-300 hover:bg-slate-50 transition-all group"
//         >
//           <div className="p-2 bg-slate-100 text-slate-600 rounded-lg group-hover:bg-slate-200 transition-colors">
//             <ExternalLink className="w-5 h-5" />
//           </div>
//           <span className="font-semibold text-slate-900">Voir l'offre</span>
//         </button>

//         <button
//           onClick={() => window.location.href = '/contact'}
//           className="flex items-center justify-center gap-3 p-4 bg-white border-2 border-emerald-100 rounded-xl hover:border-emerald-300 hover:bg-emerald-50 transition-all group"
//         >
//           <div className="p-2 bg-emerald-100 text-emerald-600 rounded-lg group-hover:bg-emerald-200 transition-colors">
//             <Mail className="w-5 h-5" />
//           </div>
//           <span className="font-semibold text-slate-900">Contacter l'admin</span>
//         </button>
//       </div>

//       {/* Modal d'upload */}
//       {uploadModal && selectedStage && uploadType && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
//           <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 p-6">
//             <div className="flex justify-between items-center mb-6">
//               <h3 className="text-xl font-bold text-slate-900">
//                 Envoyer {uploadType === 'attestation' ? "l'attestation" : "la convention"}
//               </h3>
//               <button
//                 onClick={() => setUploadModal(false)}
//                 className="text-slate-400 hover:text-slate-600 transition-colors"
//               >
//                 <ChevronRight className="w-5 h-5" />
//               </button>
//             </div>
            
//             <div className="mb-6">
//               <p className="text-slate-600 mb-2">
//                 Pour votre stage chez <span className="font-semibold">{selectedStage.entreprise_nom}</span>
//               </p>
//               <p className="text-sm text-slate-500">
//                 Sélectionnez le fichier à envoyer (PDF, DOC, DOCX, JPG, PNG)
//               </p>
//             </div>
            
//             <div className="mb-6">
//               <div className="border-2 border-dashed border-slate-300 rounded-xl p-8 text-center hover:border-blue-400 transition-colors">
//                 <UploadCloud className="w-12 h-12 text-slate-400 mx-auto mb-4" />
//                 <input
//                   type="file"
//                   id="file-upload"
//                   accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
//                   onChange={(e) => setUploadFile(e.target.files?.[0] || null)}
//                   className="hidden"
//                 />
//                 <label htmlFor="file-upload" className="cursor-pointer">
//                   <p className="text-slate-700 mb-2">
//                     Cliquez pour sélectionner un fichier
//                   </p>
//                   <p className="text-sm text-slate-500">
//                     ou glissez-déposez le fichier ici
//                   </p>
//                 </label>
//               </div>
//               {uploadFile && (
//                 <div className="mt-4 p-4 bg-emerald-50 rounded-xl border border-emerald-200">
//                   <p className="text-emerald-700 font-medium flex items-center gap-2">
//                     <CheckCircle className="w-4 h-4" />
//                     {uploadFile.name}
//                   </p>
//                   <p className="text-sm text-emerald-600">
//                     {(uploadFile.size / 1024 / 1024).toFixed(2)} MB
//                   </p>
//                 </div>
//               )}
//             </div>
            
//             <div className="flex justify-end gap-3">
//               <button
//                 onClick={() => setUploadModal(false)}
//                 className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-800 transition-colors"
//               >
//                 Annuler
//               </button>
//               <button
//                 onClick={handleUpload}
//                 disabled={!uploadFile}
//                 className={`px-4 py-2 text-sm font-medium text-white rounded-lg transition-colors ${
//                   uploadFile 
//                     ? uploadType === 'attestation' 
//                       ? 'bg-blue-600 hover:bg-blue-700' 
//                       : 'bg-purple-600 hover:bg-purple-700'
//                     : 'bg-slate-300 cursor-not-allowed'
//                 }`}
//               >
//                 Envoyer le document
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default MesStages;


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
      const res = await apiService.getStages();
      setLoading(false);
      setStages(res.results || []);
      const currentStage = res.results?.[0] || null;
      setSelectedStage(currentStage);
      if (currentStage?.plage_paiement) {
        setNewPlagePaiement(currentStage.plage_paiement);
      }
    } catch (error) {
      console.error('Erreur lors du chargement du stage:', error);
      setLoading(false);
    }
  };

  // Upload initial de document
  const handleUpload = async () => {
    if (!selectedStage || !uploadFile || !uploadType) return;

    try {
      const formData = new FormData();
      formData.append('file', uploadFile);
      formData.append('stageId', selectedStage.id.toString());
      formData.append('documentType', uploadType);

      await apiService.uploadDocument(formData);
      
      setToast({ 
        message: `${uploadType === 'attestation' ? 'Attestation' : 'Convention'} téléchargée avec succès!`, 
        type: 'success' 
      });
      
      fetchMonStage();
      setUploadModal(false);
      setUploadFile(null);
      setUploadType(null);
      
    } catch (error) {
      console.error('Erreur lors du téléchargement:', error);
      setToast({ 
        message: 'Erreur lors du téléchargement du document', 
        type: 'error' 
      });
    }
  };

  // Mise à jour de la plage de paiement
  const handleUpdatePlagePaiement = async () => {
    if (!selectedStage || !newPlagePaiement.trim()) return;

    setUpdatingPlagePaiement(true);
    try {
      await apiService.updatePlagePaiement(selectedStage.id, newPlagePaiement);
      setToast({
        message: 'Plage de paiement mise à jour avec succès!',
        type: 'success'
      });
      setEditingPlagePaiement(false);
      fetchMonStage();
    } catch (error) {
      console.log(error);
      setToast({
        message: 'Erreur lors de la mise à jour',
        type: 'error'
      });
    } finally {
      setUpdatingPlagePaiement(false);
    }
  };

  // Remplacement d'attestation
  const handleReplaceAttestation = async () => {
    if (!selectedStage || !replacementAttestation) return;

    try {
      const formData = new FormData();
      formData.append('file', replacementAttestation);
      formData.append('stageId', selectedStage.id.toString());
      formData.append('documentType', 'attestation');
      formData.append('replace', 'true'); // Indiquer qu'on remplace

      await apiService.updateDocument(selectedStage.id ,  'attestation' ,  replacementAttestation );
      
      setToast({ 
        message: 'Attestation mise à jour avec succès!', 
        type: 'success' 
      });
      
      setEditingAttestation(false);
      setReplacementAttestation(null);
      fetchMonStage();
      
    } catch (error) {
      console.error('Erreur lors du remplacement:', error);
      setToast({ 
        message: 'Erreur lors de la mise à jour de l\'attestation', 
        type: 'error' 
      });
    }
  };

  // Remplacement de convention
  const handleReplaceConvention = async () => {
    if (!selectedStage || !replacementConvention) return;

    try {
      const formData = new FormData();
      formData.append('file', replacementConvention);
      formData.append('stageId', selectedStage.id.toString());
      formData.append('documentType', 'convention');
      formData.append('replace', 'true'); // Indiquer qu'on remplace

      await apiService.updateDocument(selectedStage.id , 'convention' , replacementConvention);
      
      setToast({ 
        message: 'Convention mise à jour avec succès!', 
        type: 'success' 
      });
      
      setEditingConvention(false);
      setReplacementConvention(null);
      fetchMonStage();
      
    } catch (error) {
      console.error('Erreur lors du remplacement:', error);
      setToast({ 
        message: 'Erreur lors de la mise à jour de la convention', 
        type: 'error' 
      });
    }
  };

  // Suppression d'un document
  const handleDeleteDocument = async (type: 'attestation' | 'convention') => {
    if (!selectedStage || !window.confirm(`Êtes-vous sûr de vouloir supprimer ${type === 'attestation' ? 'l\'attestation' : 'la convention'} ?`)) return;

    try {
      await apiService.deleteDocument(selectedStage.id, type);
      
      setToast({ 
        message: `${type === 'attestation' ? 'Attestation' : 'Convention'} supprimée avec succès!`, 
        type: 'success' 
      });
      
      fetchMonStage();
      
    } catch (error) {
      console.error('Erreur lors de la suppression:', error);
      setToast({ 
        message: `Erreur lors de la suppression ${type === 'attestation' ? 'de l\'attestation' : 'de la convention'}`, 
        type: 'error' 
      });
    }
  };

  const getStatutColor = (statut: string) => {
    switch (statut) {
      case 'En attente': return 'bg-amber-100 text-amber-800';
      case 'En cours': return 'bg-blue-100 text-blue-800';
      case 'Terminé': return 'bg-emerald-100 text-emerald-800';
      case 'Archivé': return 'bg-slate-100 text-slate-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center h-[60vh] space-y-4">
        <div className="w-12 h-12 rounded-full border-4 border-slate-200 border-t-blue-600 animate-spin"></div>
        <p className="text-slate-500 font-medium">Chargement de votre stage...</p>
      </div>
    );
  }

  if (!selectedStage || stages.length === 0) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="text-center py-12">
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-blue-50 flex items-center justify-center">
            <Building2 className="w-10 h-10 text-blue-500" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-3">
            Aucun stage en cours
          </h2>
          <p className="text-slate-600 max-w-md mx-auto mb-8">
            Vous n'avez pas encore de stage attribué pour cette année universitaire.
          </p>
          <button 
            onClick={() => window.location.href = '/offres'}
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
          >
            <ExternalLink className="w-4 h-4" />
            Voir les offres disponibles
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in duration-500">
      {/* Toast Notification */}
      {toast && (
        <div className={`fixed top-4 right-4 z-50 px-6 py-3 rounded-lg shadow-2xl flex items-center space-x-3 transition-all transform animate-in slide-in-from-right duration-300 ${toast.type === 'success' ? 'bg-emerald-600 text-white' : 'bg-red-600 text-white'}`}>
          <CheckCircle className="w-5 h-5" />
          <span className="font-medium">{toast.message}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Mon Stage</h1>
          <p className="text-slate-500">Informations sur votre stage actuel</p>
        </div>
        <div className="flex items-center gap-3">
          <span className={`px-4 py-2 rounded-full text-sm font-bold ${getStatutColor(selectedStage.statut)}`}>
            {selectedStage.statut}
          </span>
          {selectedStage.remunerer && (
            <span className="px-4 py-2 bg-emerald-100 text-emerald-800 rounded-full text-sm font-bold flex items-center gap-2">
              <Award className="w-4 h-4" />
              Stage rémunéré
            </span>
          )}
        </div>
      </div>

      {/* Main Card */}
      <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden">
        <div className="p-8">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Colonne gauche */}
            <div className="space-y-8">
              <div>
                <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">
                  Sujet du stage
                </h3>
                <p className="text-lg font-semibold text-slate-900">
                  {selectedStage.sujet_stage}
                </p>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-2">
                  <Building2 className="w-4 h-4" />
                  Entreprise
                </h3>
                <div className="space-y-2">
                  <p className="text-lg font-bold text-blue-700">{selectedStage.entreprise_nom}</p>
                  <div className="space-y-1">
                    <p className="text-sm text-slate-700 flex items-center gap-2">
                      <User className="w-4 h-4 text-slate-400" />
                      <span className="font-medium">Responsable:</span> {selectedStage.nom_responsable_entrprise}
                    </p>
                    <p className="text-sm text-slate-700 flex items-center gap-2">
                      <Phone className="w-4 h-4 text-slate-400" />
                      <span className="font-medium">Contact:</span> {selectedStage.contact_entrprise}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Colonne droite - Documents et paiement */}
            <div className="space-y-8">
              {/* Documents */}
              <div>
                <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">
                  Documents requis
                </h3>
                <div className="space-y-4">
                  {/* Attestation */}
                  <div className="p-4 bg-slate-50 rounded-xl">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${selectedStage.has_attestation ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                          <FileText className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="font-semibold text-slate-900">Attestation de stage</p>
                          <p className="text-sm text-slate-500">Document attestant votre présence</p>
                        </div>
                      </div>
                      {selectedStage.has_attestation && !editingAttestation && (
                        <button
                          onClick={() => setEditingAttestation(true)}
                          className="flex items-center gap-1 px-3 py-1 text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors"
                        >
                          <Edit className="w-4 h-4" />
                          Modifier
                        </button>
                      )}
                    </div>

                    {!selectedStage.has_attestation ? (
                      <div className="flex justify-end">
                        <button
                          onClick={() => {
                            setUploadType('attestation');
                            setUploadModal(true);
                          }}
                          className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
                        >
                          <Upload className="w-4 h-4" />
                          Envoyer
                        </button>
                      </div>
                    ) : editingAttestation ? (
                      <div className="mt-4 space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-slate-700">Fichier actuel:</span>
                          <a 
                            href={selectedStage.attestation_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-800"
                          >
                            <Eye className="w-4 h-4" />
                            Voir
                          </a>
                        </div>
                        <div className="border-2 border-dashed border-slate-300 rounded-lg p-4 text-center hover:border-blue-400 transition-colors">
                          <input
                            type="file"
                            accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                            onChange={(e) => setReplacementAttestation(e.target.files?.[0] || null)}
                            className="hidden"
                            id="replace-attestation"
                          />
                          <label htmlFor="replace-attestation" className="cursor-pointer block">
                            <UploadCloud className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                            <p className="text-sm text-slate-600">
                              Cliquez pour sélectionner un nouveau fichier
                            </p>
                          </label>
                          {replacementAttestation && (
                            <p className="mt-2 text-sm text-emerald-600">
                              ✓ {replacementAttestation.name}
                            </p>
                          )}
                        </div>
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => {
                              setEditingAttestation(false);
                              setReplacementAttestation(null);
                            }}
                            className="px-3 py-1.5 text-sm font-medium text-slate-600 hover:text-slate-800"
                          >
                            Annuler
                          </button>
                          <button
                            onClick={() => handleDeleteDocument('attestation')}
                            className="px-3 py-1.5 text-sm font-medium text-red-600 hover:text-red-800"
                          >
                            Supprimer
                          </button>
                          <button
                            onClick={handleReplaceAttestation}
                            disabled={!replacementAttestation}
                            className="px-3 py-1.5 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            <Save className="w-4 h-4 inline mr-1" />
                            Mettre à jour
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-center justify-end gap-3">
                        <CheckCircle className="w-5 h-5 text-emerald-500" />
                        <button 
                          onClick={() => window.open(selectedStage.attestation_url, '_blank')}
                          className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors"
                        >
                          <Download className="w-4 h-4" />
                          Télécharger
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Convention */}
                  <div className="p-4 bg-slate-50 rounded-xl">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${selectedStage.has_convention ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                          <FileCheck className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="font-semibold text-slate-900">Convention de stage</p>
                          <p className="text-sm text-slate-500">Document officiel de l'entreprise</p>
                        </div>
                      </div>
                      {selectedStage.has_convention && !editingConvention && (
                        <button
                          onClick={() => setEditingConvention(true)}
                          className="flex items-center gap-1 px-3 py-1 text-sm font-medium text-purple-600 hover:text-purple-800 transition-colors"
                        >
                          <Edit className="w-4 h-4" />
                          Modifier
                        </button>
                      )}
                    </div>

                    {!selectedStage.has_convention ? (
                      <div className="flex justify-end">
                        <button
                          onClick={() => {
                            setUploadType('convention');
                            setUploadModal(true);
                          }}
                          className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-purple-600 hover:bg-purple-700 rounded-lg transition-colors"
                        >
                          <Upload className="w-4 h-4" />
                          Envoyer
                        </button>
                      </div>
                    ) : editingConvention ? (
                      <div className="mt-4 space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-slate-700">Fichier actuel:</span>
                          <a 
                            href={selectedStage.convention_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1 text-sm text-purple-600 hover:text-purple-800"
                          >
                            <Eye className="w-4 h-4" />
                            Voir
                          </a>
                        </div>
                        <div className="border-2 border-dashed border-slate-300 rounded-lg p-4 text-center hover:border-purple-400 transition-colors">
                          <input
                            type="file"
                            accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                            onChange={(e) => setReplacementConvention(e.target.files?.[0] || null)}
                            className="hidden"
                            id="replace-convention"
                          />
                          <label htmlFor="replace-convention" className="cursor-pointer block">
                            <UploadCloud className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                            <p className="text-sm text-slate-600">
                              Cliquez pour sélectionner un nouveau fichier
                            </p>
                          </label>
                          {replacementConvention && (
                            <p className="mt-2 text-sm text-emerald-600">
                              ✓ {replacementConvention.name}
                            </p>
                          )}
                        </div>
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => {
                              setEditingConvention(false);
                              setReplacementConvention(null);
                            }}
                            className="px-3 py-1.5 text-sm font-medium text-slate-600 hover:text-slate-800"
                          >
                            Annuler
                          </button>
                          <button
                            onClick={() => handleDeleteDocument('convention')}
                            className="px-3 py-1.5 text-sm font-medium text-red-600 hover:text-red-800"
                          >
                            Supprimer
                          </button>
                          <button
                            onClick={handleReplaceConvention}
                            disabled={!replacementConvention}
                            className="px-3 py-1.5 text-sm font-medium text-white bg-purple-600 hover:bg-purple-700 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            <Save className="w-4 h-4 inline mr-1" />
                            Mettre à jour
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-center justify-end gap-3">
                        <CheckCircle className="w-5 h-5 text-emerald-500" />
                        <button 
                          onClick={() => window.open(selectedStage.convention_url, '_blank')}
                          className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-purple-600 hover:text-purple-800 transition-colors"
                        >
                          <Download className="w-4 h-4" />
                          Télécharger
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Plage de paiement */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-2">
                    <CreditCard className="w-4 h-4" />
                    Informations de paiement
                  </h3>
                  {!editingPlagePaiement && (
                    <button
                      onClick={() => setEditingPlagePaiement(true)}
                      className="flex items-center gap-1 px-3 py-1 text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors"
                    >
                      <Edit className="w-4 h-4" />
                      Modifier
                    </button>
                  )}
                </div>
                
                <div className="p-4 bg-slate-50 rounded-xl">
                  {editingPlagePaiement ? (
                    <div className="space-y-3">
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={newPlagePaiement}
                          onChange={(e) => setNewPlagePaiement(e.target.value)}
                          placeholder="Ex: 1-15 du mois, Dernière semaine..."
                          className="flex-1 px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                        />
                        <button
                          onClick={handleUpdatePlagePaiement}
                          disabled={updatingPlagePaiement || !newPlagePaiement.trim()}
                          className="px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          {updatingPlagePaiement ? <RefreshCw className="w-4 h-4 animate-spin" /> : 'Sauvegarder'}
                        </button>
                      </div>
                      <div className="flex justify-end">
                        <button
                          onClick={() => {
                            setEditingPlagePaiement(false);
                            setNewPlagePaiement(selectedStage.plage_paiement || '');
                          }}
                          className="px-3 py-1.5 text-sm font-medium text-slate-600 hover:text-slate-800"
                        >
                          Annuler
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-slate-900">Plage de paiement</span>
                        <span className={`px-2 py-1 rounded text-sm font-medium ${selectedStage.plage_paiement && selectedStage.plage_paiement !== 'pas Encors connait' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
                          {selectedStage.plage_paiement || 'Non renseignée'}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500">
                        Cette information sera visible par l'administration pour le traitement de votre rémunération.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer - Commentaires */}
        {selectedStage.commentaire && (
          <div className="border-t border-slate-200 p-8 bg-blue-50/50">
            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-2">
              <MessageSquare className="w-4 h-4" />
              Commentaires
            </h3>
            <div className="p-4 bg-white rounded-xl border border-slate-200">
              <p className="text-slate-700">{selectedStage.commentaire}</p>
            </div>
          </div>
        )}
      </div>

      {/* Modal d'upload initial */}
      {uploadModal && selectedStage && uploadType && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-slate-900">
                Envoyer {uploadType === 'attestation' ? "l'attestation" : "la convention"}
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
                Pour votre stage chez <span className="font-semibold">{selectedStage.entreprise_nom}</span>
              </p>
              <p className="text-sm text-slate-500">
                Sélectionnez le fichier à envoyer (PDF, DOC, DOCX, JPG, PNG)
              </p>
            </div>
            
            <div className="mb-6">
              <div className="border-2 border-dashed border-slate-300 rounded-xl p-8 text-center hover:border-blue-400 transition-colors">
                <UploadCloud className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                <input
                  type="file"
                  id="file-upload"
                  accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                  onChange={(e) => setUploadFile(e.target.files?.[0] || null)}
                  className="hidden"
                />
                <label htmlFor="file-upload" className="cursor-pointer">
                  <p className="text-slate-700 mb-2">
                    Cliquez pour sélectionner un fichier
                  </p>
                  <p className="text-sm text-slate-500">
                    ou glissez-déposez le fichier ici
                  </p>
                </label>
              </div>
              {uploadFile && (
                <div className="mt-4 p-4 bg-emerald-50 rounded-xl border border-emerald-200">
                  <p className="text-emerald-700 font-medium flex items-center gap-2">
                    <CheckCircle className="w-4 h-4" />
                    {uploadFile.name}
                  </p>
                  <p className="text-sm text-emerald-600">
                    {(uploadFile.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                </div>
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
                Envoyer le document
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MesStages;