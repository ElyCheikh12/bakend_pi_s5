// import React, { useEffect, useState } from 'react';
// import { Upload, Edit2, Save, X, Plus, Eye, Download, Badge, XCircle } from 'lucide-react';
// import { Button, Card } from './SharedUI';
// import { Input } from '@/EntrepriseComponnents/SharedUI';
// import apiService from './apiServices';
// import { Etudiant } from './types';

// const EtudiantProfil: React.FC = () => {
//   const [student, setStudent] = useState<Etudiant | null>(null);
//   const [editedStudent, setEditedStudent] = useState<Etudiant | null>(null);
//   const [isEditing, setIsEditing] = useState(false);
//   const [newCompetence, setNewCompetence] = useState('');
//   const [cvFile, setCvFile] = useState<File | null>(null);
//   const [isLoading, setIsLoading] = useState(false);
  
//   // États pour le PDF viewer
//   const [showPDFViewer, setShowPDFViewer] = useState(false);
//   const [pdfUrl, setPdfUrl] = useState<string | null>(null);
//   const [pdfLoading, setPdfLoading] = useState(false);

//   // Fonction pour extraire le nom de fichier du chemin
//   const getFileNameFromPath = (path: string): string => {
//     if (!path) return '';
//     const parts = path.split('/');
//     return parts[parts.length - 1];
//   };

//   const handleCancel = () => {
//     setEditedStudent(student);
//     setCvFile(null);
//     setIsEditing(false);
//   };

//   const handleAddCompetence = () => {
//     if (!editedStudent) return;
    
//     if (newCompetence.trim() && !editedStudent.competences.includes(newCompetence.trim())) {
//       setEditedStudent({
//         ...editedStudent,
//         competences: [...editedStudent.competences, newCompetence.trim()]
//       });
//       setNewCompetence('');
//     }
//   };

//   const handleRemoveCompetence = (comp: string) => {
//     if (!editedStudent) return;
    
//     setEditedStudent({
//       ...editedStudent,
//       competences: editedStudent.competences.filter(c => c !== comp)
//     });
//   };

//   const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const file = e.target.files?.[0];
//     if (file && file.type === 'application/pdf') {
//       if (file.size > 10 * 1024 * 1024) {
//         alert('Le fichier est trop volumineux. Maximum 10MB autorisé.');
//         return;
//       }
      
//       setCvFile(file);
//       // Stocker seulement le nom du fichier pour l'affichage
//       setEditedStudent({
//         ...editedStudent!,
//         cv: file.name
//       });
//     } else {
//       alert('Veuillez sélectionner un fichier PDF');
//     }
//   };

//   const handleViewCV = async () => {
//     if (!student?.cv) {
//       alert('Aucun CV disponible');
//       return;
//     }

//     try {
//       setPdfLoading(true);
//       // Extraire le nom du fichier du chemin
//       const fileName = getFileNameFromPath(student.cv);
//       const response = await apiService.downloadCV(fileName);
      
//       // Créer un blob pour le PDF
//       const blob = new Blob([response], { type: 'application/pdf' });
//       const url = window.URL.createObjectURL(blob);
      
//       // Stocker l'URL et ouvrir le viewer
//       setPdfUrl(url);
//       setShowPDFViewer(true);
      
//     } catch (error) {
//       console.error('Erreur lors de la visualisation du CV:', error);
//       alert('Impossible de visualiser le CV');
//     } finally {
//       setPdfLoading(false);
//     }
//   };

//   const handleDownloadCV = async () => {
//     if (!student?.cv) {
//       alert('Aucun CV disponible');
//       return;
//     }

//     try {
//       setIsLoading(true);
//       // Extraire le nom du fichier du chemin
//       const fileName = getFileNameFromPath(student.cv);
//       const response = await apiService.downloadCV(fileName);
      
//       const blob = new Blob([response], { type: 'application/pdf' });
//       const url = window.URL.createObjectURL(blob);
      
//       const link = document.createElement('a');
//       link.href = url;
//       // Utiliser le nom du fichier pour le téléchargement
//       link.download = fileName || 'cv_etudiant.pdf';
//       document.body.appendChild(link);
//       link.click();
//       document.body.removeChild(link);
      
//       setTimeout(() => window.URL.revokeObjectURL(url), 1000);
//       alert('CV téléchargé avec succès !');
//     } catch (error) {
//       console.error('Erreur lors du téléchargement du CV:', error);
//       alert('Erreur lors du téléchargement du CV');
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const closePDFViewer = () => {
//     setShowPDFViewer(false);
//     if (pdfUrl) {
//       window.URL.revokeObjectURL(pdfUrl);
//       setPdfUrl(null);
//     }
//   };

//   const handelUpdateProfile = async () => {
//     if (!editedStudent) return;

//     try {
//       setIsLoading(true);
//       const formData = new FormData();
//       formData.append('nom', editedStudent.nom);
//       formData.append('prenom', editedStudent.prenom);
//       formData.append('email', editedStudent.email);
//       formData.append('niveau', editedStudent.niveau);
//       formData.append('competences', JSON.stringify(editedStudent.competences));
      
//       if (cvFile) {
//         formData.append('cv', cvFile);
//       }

//       const res = await apiService.handelUpdte(formData);
//       setStudent(res);
//       setEditedStudent(res);
//       setCvFile(null);
//       setIsEditing(false);
      
//       alert('Profil mis à jour avec succès !');
//     } catch (err) {
//       console.error(err);
//       alert('Erreur lors de la mise à jour du profil');
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handelProfil = async () => {
//     try {
//       setIsLoading(true);
//       const res = await apiService.handelProfil();
//       setStudent(res);
//       setEditedStudent(res);
//     } catch (err) {
//       console.error(err);
//       alert('Erreur lors du chargement du profil');
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   useEffect(() => {
//     handelProfil();
//   }, []);

//   // Nettoyer l'URL blob quand le composant est démonté
//   useEffect(() => {
//     return () => {
//       if (pdfUrl) {
//         window.URL.revokeObjectURL(pdfUrl);
//       }
//     };
//   }, [pdfUrl]);

//   if (!student || !editedStudent) {
//     return (
//       <div className="min-h-screen flex items-center justify-center">
//         <p className="text-slate-600 text-lg">Chargement du profil...</p>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4 md:p-8">
//       <div className="max-w-5xl mx-auto space-y-6">
//         {/* Header */}
//         <div className="flex items-center justify-between">
//           <div>
//             <h1 className="text-3xl font-bold text-slate-800">Mon Profil</h1>
//             <p className="text-slate-600 mt-1">Gérez vos informations personnelles et académiques</p>
//           </div>
//           {!isEditing ? (
//             <Button 
//               onClick={() => setIsEditing(true)} 
//               variant="primary"
//               disabled={isLoading}
//             >
//               <Edit2 size={18} />
//               Modifier
//             </Button>
//           ) : (
//             <div className="flex gap-2">
//               <Button 
//                 onClick={handelUpdateProfile} 
//                 variant="secondary"
//                 disabled={isLoading}
//               >
//                 <Save size={18} />
//                 {isLoading ? 'Enregistrement...' : 'Enregistrer'}
//               </Button>
//               <Button 
//                 onClick={handleCancel} 
//                 variant="outline"
//                 disabled={isLoading}
//               >
//                 <X size={18} />
//                 Annuler
//               </Button>
//             </div>
//           )}
//         </div>

//         {/* Informations Personnelles */}
//         <Card title="Informations Personnelles">
//           <div className="space-y-6">
//             <div className="flex items-start gap-6">
//               <div className="flex-1">
//                 <div className="flex items-center gap-3 mb-2">
//                   <h3 className="text-2xl font-bold text-slate-800">
//                     {student.prenom} {student.nom}
//                   </h3>
//                   <Badge>{student.niveau}</Badge>
//                 </div>
//                 <p className="text-slate-600">{student.email}</p>
//               </div>
//             </div>

//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               <Input 
//                 label="Nom" 
//                 value={isEditing ? editedStudent.nom : student.nom}
//                 onChange={(e) => setEditedStudent({...editedStudent, nom: e.target.value})}
//                 className={!isEditing ? 'opacity-50 cursor-not-allowed' : ''}
//                 disabled={!isEditing || isLoading}
//               />
//               <Input 
//                 label="Prénom" 
//                 value={isEditing ? editedStudent.prenom : student.prenom}
//                 onChange={(e) => setEditedStudent({...editedStudent, prenom: e.target.value})}
//                 className={!isEditing ? 'opacity-50 cursor-not-allowed' : ''}
//                 disabled={!isEditing || isLoading}
//               />
//               <Input 
//                 label="Email Universitaire" 
//                 type="email"
//                 value={isEditing ? editedStudent.email : student.email}
//                 onChange={(e) => setEditedStudent({...editedStudent, email: e.target.value})}
//                 className={!isEditing ? 'opacity-50 cursor-not-allowed' : ''}
//                 disabled={!isEditing || isLoading}
//               />
//               <div className="flex flex-col gap-1.5">
//                 <label className="text-sm font-medium text-slate-700">Niveau d'études</label>
//                 <Input 
//                   label="Niveau" 
//                   type="text"
//                   value={isEditing ? (editedStudent.niveau || '') : (student.niveau || '')}
//                   onChange={(e) => setEditedStudent({...editedStudent, niveau: e.target.value})}
//                   className={!isEditing ? 'opacity-50 cursor-not-allowed' : ''}
//                   disabled={!isEditing || isLoading}
//                 />
//               </div>
//             </div>
//           </div>
//         </Card>

//         {/* Compétences */}
//         <Card title="Mes Compétences">
//           <div className="space-y-4">
//             <div className="flex flex-wrap gap-2">
//               {(isEditing ? editedStudent : student).competences.map((comp, idx) => (
//                 <div key={idx} className="flex items-center gap-2 bg-indigo-50 border border-indigo-200 px-3 py-1.5 rounded-full">
//                   <span className="text-indigo-700 font-medium text-sm">{comp}</span>
//                   {isEditing && (
//                     <button 
//                       onClick={() => handleRemoveCompetence(comp)}
//                       className="text-indigo-500 hover:text-indigo-700 transition-colors"
//                       disabled={isLoading}
//                     >
//                       <X size={14} />
//                     </button>
//                   )}
//                 </div>
//               ))}
//             </div>

//             {isEditing && (
//               <div className="flex gap-2 pt-4 border-t">
//                 <Input 
//                   placeholder="Ajouter une compétence..."
//                   value={newCompetence}
//                   onChange={(e) => setNewCompetence(e.target.value)}
//                 //   onKeyPress={(e) => {
//                 //     if (e.key === 'Enter') {
//                 //       e.preventDefault();
//                 //       handleAddCompetence();
//                 //     }
//                 //   }}
//                   className="flex-1"
//                   disabled={isLoading}
//                 />
//                 <Button 
//                   onClick={handleAddCompetence} 
//                   variant="secondary"
//                   disabled={isLoading}
//                 >
//                   <Plus size={18} />
//                   Ajouter
//                 </Button>
//               </div>
//             )}
//           </div>
//         </Card>

//         {/* CV */}
//         <Card title="Curriculum Vitae">
//           <div className="space-y-4">
//             {student.cv ? (
//               <div className="flex items-center justify-between p-4 border-2 border-slate-200 rounded-xl bg-slate-50">
//                 <div className="flex items-center gap-4">
//                   <div className="w-12 h-12 bg-red-500 rounded-lg flex items-center justify-center text-white">
//                     <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
//                     </svg>
//                   </div>
//                   <div>
//                     <p className="font-semibold text-slate-800">
//                       {getFileNameFromPath(student.cv)}
//                     </p>
//                     <p className="text-sm text-slate-500">
//                       Dernière mise à jour: {new Date().toLocaleDateString('fr-FR')}
//                     </p>
//                   </div>
//                 </div>
//                 <div className="flex gap-2">
//                   <Button 
//                     onClick={handleViewCV} 
//                     variant="outline" 
//                     className="text-sm"
//                     disabled={isLoading || pdfLoading}
//                   >
//                     <Eye size={16} className="mr-1" />
//                     {pdfLoading ? 'Chargement...' : 'Voir'}
//                   </Button>
//                   <Button 
//                     onClick={handleDownloadCV} 
//                     variant="outline" 
//                     className="text-sm"
//                     disabled={isLoading}
//                   >
//                     <Download size={16} className="mr-1" />
//                     Télécharger
//                   </Button>
//                   {isEditing && (
//                     <label className="cursor-pointer">
//                       <input 
//                         type="file" 
//                         accept=".pdf" 
//                         onChange={handleFileUpload}
//                         className="hidden"
//                         disabled={isLoading}
//                       />
//                       <div className={`px-4 py-2 rounded-lg font-medium transition-all flex items-center justify-center gap-2 border border-slate-300 text-slate-700 text-sm ${isLoading ? 'opacity-50 cursor-not-allowed' : 'hover:bg-slate-50 cursor-pointer'}`}>
//                         <Upload size={16} />
//                         Changer
//                       </div>
//                     </label>
//                   )}
//                 </div>
//               </div>
//             ) : (
//               <div className="text-center py-12 border-2 border-dashed border-slate-300 rounded-xl">
//                 <Upload className="w-12 h-12 mx-auto text-slate-400 mb-3" />
//                 <p className="text-slate-600 mb-4">Aucun CV téléchargé</p>
//                 {isEditing && (
//                   <label className="cursor-pointer">
//                     <input 
//                       type="file" 
//                       accept=".pdf" 
//                       onChange={handleFileUpload}
//                       className="hidden"
//                       disabled={isLoading}
//                     />
//                     <div className={`inline-flex px-4 py-2 rounded-lg font-medium transition-all ${isLoading ? 'bg-indigo-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 cursor-pointer'} text-white`}>
//                       <Upload size={18} className="mr-2" />
//                       Télécharger un CV
//                     </div>
//                   </label>
//                 )}
//               </div>
//             )}
//           </div>
//         </Card>

//         {/* PDF Viewer Modal */}
//         {showPDFViewer && (
//           <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-75 p-4">
//             <div className="relative w-full max-w-6xl h-[90vh] bg-white rounded-xl shadow-2xl overflow-hidden">
//               {/* Header */}
//               <div className="flex items-center justify-between px-6 py-4 bg-slate-800 text-white">
//                 <div className="flex items-center gap-3">
//                   <div className="w-8 h-8 bg-red-500 rounded-lg flex items-center justify-center">
//                     <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
//                     </svg>
//                   </div>
//                   <div>
//                     <h3 className="font-semibold">{getFileNameFromPath(student.cv)}</h3>
//                     <p className="text-sm text-slate-300">Curriculum Vitae de {student.prenom} {student.nom}</p>
//                   </div>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <Button
//                     onClick={handleDownloadCV}
//                     variant="secondary"
//                     size="sm"
//                     className="text-white border-white hover:bg-white hover:text-slate-800"
//                     disabled={isLoading}
//                   >
//                     <Download size={16} className="mr-1" />
//                     Télécharger
//                   </Button>
//                   <button
//                     onClick={closePDFViewer}
//                     className="p-2 hover:bg-slate-700 rounded-lg transition-colors"
//                     aria-label="Fermer"
//                     disabled={isLoading}
//                   >
//                     <XCircle size={24} />
//                   </button>
//                 </div>
//               </div>

//               {/* PDF Container */}
//               <div className="h-[calc(90vh-80px)]">
//                 {pdfLoading ? (
//                   <div className="flex items-center justify-center h-full">
//                     <div className="text-center">
//                       <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
//                       <p className="mt-4 text-slate-600">Chargement du PDF...</p>
//                     </div>
//                   </div>
//                 ) : pdfUrl ? (
//                   <iframe
//                     src={pdfUrl}
//                     className="w-full h-full border-0"
//                     title="CV PDF Viewer"
//                     type="application/pdf"
//                   />
//                 ) : (
//                   <div className="flex items-center justify-center h-full">
//                     <p className="text-slate-500">PDF non disponible</p>
//                   </div>
//                 )}
//               </div>

//               {/* Footer avec contrôles */}
//               <div className="px-6 py-3 bg-slate-100 border-t flex justify-between items-center">
//                 <div className="text-sm text-slate-600">
//                   {pdfUrl && (
//                     <span>Document PDF • {getFileNameFromPath(student.cv)}</span>
//                   )}
//                 </div>
//                 <div className="flex gap-2">
//                   <Button
//                     onClick={() => window.open(pdfUrl || '', '_blank')}
//                     variant="outline"
//                     disabled={isLoading}
//                   >
//                     Ouvrir dans un nouvel onglet
//                   </Button>
//                   <Button
//                     onClick={closePDFViewer}
//                     variant="primary"
                    
//                     disabled={isLoading}
//                   >
//                     Fermer
//                   </Button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         )}

//         {/* Statistiques */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//           <Card>
//             <div className="text-center">
//               <div className="text-3xl font-bold text-indigo-600 mb-1">
//                 {student.competences.length}
//               </div>
//               <p className="text-sm text-slate-600">Compétences</p>
//             </div>
//           </Card>
//           <Card>
//             <div className="text-center">
//               <div className="text-3xl font-bold text-emerald-600 mb-1">3</div>
//               <p className="text-sm text-slate-600">Candidatures</p>
//             </div>
//           </Card>
//           <Card>
//             <div className="text-center">
//               <div className="text-3xl font-bold text-purple-600 mb-1">1</div>
//               <p className="text-sm text-slate-600">Stage en cours</p>
//             </div>
//           </Card>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default EtudiantProfil;



// import React, { useEffect, useState } from 'react';
// import { Upload, Edit2, Save, X, Plus, Eye, Download, Badge, XCircle } from 'lucide-react';
// import { Button, Card } from './SharedUI';
// import { Input } from '@/EntrepriseComponnents/SharedUI';
// import { Etudiant } from './types';
// import apiService from './apiServices';

// const EtudiantProfil: React.FC = () => {
//   const [student, setStudent] = useState<Etudiant | null>(null);
//   const [editedStudent, setEditedStudent] = useState<Etudiant | null>(null);
//   const [isEditing, setIsEditing] = useState(false);
//   const [newCompetence, setNewCompetence] = useState('');
//   const [cvFile, setCvFile] = useState<File | null>(null);
//   const [isLoading, setIsLoading] = useState(false);
  
//   // États pour le PDF viewer
//   const [showPDFViewer, setShowPDFViewer] = useState(false);
//   const [pdfLoading, setPdfLoading] = useState(false);

//   // Base URL de votre API

//   // Fonction pour obtenir l'URL complète du CV
//   const getCVUrl = (cvPath: string): string => {
//     if (!cvPath) return '';
//     // Si le chemin commence déjà par http://, le retourner tel quel
//     if (cvPath.startsWith('http://') || cvPath.startsWith('https://')) {
//       return cvPath;
//     }
//     // Sinon, ajouter le base URL
//     return cvPath;
//   };

//   // Fonction pour extraire le nom de fichier du chemin
//   const getFileNameFromPath = (path: string): string => {
//     if (!path) return '';
//     const parts = path.split('/');
//     return parts[parts.length - 1];
//   };

//   const handleCancel = () => {
//     setEditedStudent(student);
//     setCvFile(null);
//     setIsEditing(false);
//   };

//   const handleAddCompetence = () => {
//     if (!editedStudent) return;
    
//     if (newCompetence.trim() && !editedStudent.competences.includes(newCompetence.trim())) {
//       setEditedStudent({
//         ...editedStudent,
//         competences: [...editedStudent.competences, newCompetence.trim()]
//       });
//       setNewCompetence('');
//     }
//   };

//   const handleRemoveCompetence = (comp: string) => {
//     if (!editedStudent) return;
    
//     setEditedStudent({
//       ...editedStudent,
//       competences: editedStudent.competences.filter(c => c !== comp)
//     });
//   };

//   const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const file = e.target.files?.[0];
//     if (file && file.type === 'application/pdf') {
//       if (file.size > 10 * 1024 * 1024) {
//         alert('Le fichier est trop volumineux. Maximum 10MB autorisé.');
//         return;
//       }
      
//       setCvFile(file);
//       setEditedStudent({
//         ...editedStudent!,
//         cv: file.name
//       });
//     } else {
//       alert('Veuillez sélectionner un fichier PDF');
//     }
//   };

//   const handleViewCV = () => {
//     if (!student?.cv) {
//       alert('Aucun CV disponible');
//       return;
//     }

//     try {
//       setPdfLoading(true);
//       // Ouvrir le PDF dans le viewer modal
//       setShowPDFViewer(true);
//     } catch (error) {
//       console.error('Erreur lors de la visualisation du CV:', error);
//       alert('Impossible de visualiser le CV');
//     } finally {
//       setPdfLoading(false);
//     }
//   };

//   const handleDownloadCV = async () => {
//     if (!student?.cv) {
//       alert('Aucun CV disponible');
//       return;
//     }

//     try {
//       setIsLoading(true);
//       const cvUrl = getCVUrl(student.cv);
//       const fileName = getFileNameFromPath(student.cv);
      
//       // Méthode 1: Téléchargement direct via anchor tag
//       const link = document.createElement('a');
//       link.href = cvUrl;
//       link.download = fileName || 'cv_etudiant.pdf';
//       document.body.appendChild(link);
//       link.click();
//       document.body.removeChild(link);
      
//       alert('CV téléchargé avec succès !');
//     } catch (error) {
//       console.error('Erreur lors du téléchargement du CV:', error);
//       alert('Erreur lors du téléchargement du CV');
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const closePDFViewer = () => {
//     setShowPDFViewer(false);
//   };

//   const handelUpdateProfile = async () => {
//     if (!editedStudent) return;
//     try {
//       setIsLoading(true);
//       const formData = new FormData();
//       formData.append('nom', editedStudent.nom);
//       formData.append('prenom', editedStudent.prenom);
//       formData.append('email', editedStudent.email);
//       formData.append('niveau', editedStudent.niveau);
//       formData.append('competences', JSON.stringify(editedStudent.competences));
      
//       if (cvFile) {
//         formData.append('cv', cvFile);
//       }

//       const res = await apiService.handelUpdte(formData);
//       setStudent(res);
//       setEditedStudent(res);
//       setCvFile(null);
//       setIsEditing(false);
      
//       alert('Profil mis à jour avec succès !');
//     } catch (err) {
//       console.error(err);
//       alert('Erreur lors de la mise à jour du profil');
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handelProfil = async () => {
//     try {
//       setIsLoading(true);
//       const res = await apiService.handelProfil();
//       setStudent(res);
//       console.log(res);
//       setEditedStudent(res);
//     } catch (err) {
//       console.error(err);
//       alert('Erreur lors du chargement du profil');
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   useEffect(() => {
//     handelProfil();
//   }, []);

//   if (!student || !editedStudent) {
//     return (
//       <div className="min-h-screen flex items-center justify-center">
//         <p className="text-slate-600 text-lg">Chargement du profil...</p>
//       </div>
//     );
//   }

//   const cvUrl = getCVUrl(student.cv);
//   const fileName = getFileNameFromPath(student.cv);

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4 md:p-8">
//       <div className="max-w-5xl mx-auto space-y-6">
//         {/* Header */}
//         <div className="flex items-center justify-between">
//           <div>
//             <h1 className="text-3xl font-bold text-slate-800">Mon Profil</h1>
//             <p className="text-slate-600 mt-1">Gérez vos informations personnelles et académiques</p>
//           </div>
//           {!isEditing ? (
//             <Button 
//               onClick={() => setIsEditing(true)} 
//               variant="primary"
//               disabled={isLoading}
//             >
//               <Edit2 size={18} />
//               Modifier
//             </Button>
//           ) : (
//             <div className="flex gap-2">
//               <Button 
//                 onClick={handelUpdateProfile} 
//                 variant="secondary"
//                 disabled={isLoading}
//               >
//                 <Save size={18} />
//                 {isLoading ? 'Enregistrement...' : 'Enregistrer'}
//               </Button>
//               <Button 
//                 onClick={handleCancel} 
//                 variant="outline"
//                 disabled={isLoading}
//               >
//                 <X size={18} />
//                 Annuler
//               </Button>
//             </div>
//           )}
//         </div>

//         {/* Informations Personnelles */}
//         <Card title="Informations Personnelles">
//           <div className="space-y-6">
//             <div className="flex items-start gap-6">
//               <div className="flex-1">
//                 <div className="flex items-center gap-3 mb-2">
//                   <h3 className="text-2xl font-bold text-slate-800">
//                     {student.prenom} {student.nom}
//                   </h3>
//                   <Badge>{student.niveau}</Badge>
//                 </div>
//                 <p className="text-slate-600">{student.email}</p>
//               </div>
//             </div>

//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               <Input 
//                 label="Nom" 
//                 value={isEditing ? editedStudent.nom : student.nom}
//                 onChange={(e) => setEditedStudent({...editedStudent, nom: e.target.value})}
//                 className={!isEditing ? 'opacity-50 cursor-not-allowed' : ''}
//                 disabled={!isEditing || isLoading}
//               />
//               <Input 
//                 label="Prénom" 
//                 value={isEditing ? editedStudent.prenom : student.prenom}
//                 onChange={(e) => setEditedStudent({...editedStudent, prenom: e.target.value})}
//                 className={!isEditing ? 'opacity-50 cursor-not-allowed' : ''}
//                 disabled={!isEditing || isLoading}
//               />
//               <Input 
//                 label="Email Universitaire" 
//                 type="email"
//                 value={isEditing ? editedStudent.email : student.email}
//                 onChange={(e) => setEditedStudent({...editedStudent, email: e.target.value})}
//                 className={!isEditing ? 'opacity-50 cursor-not-allowed' : ''}
//                 disabled={!isEditing || isLoading}
//               />
//               <div className="flex flex-col gap-1.5">
//                 <label className="text-sm font-medium text-slate-700">Niveau d'études</label>
//                 <Input 
//                   label="Niveau" 
//                   type="text"
//                   value={isEditing ? (editedStudent.niveau || '') : (student.niveau || '')}
//                   onChange={(e) => setEditedStudent({...editedStudent, niveau: e.target.value})}
//                   className={!isEditing ? 'opacity-50 cursor-not-allowed' : ''}
//                   disabled={!isEditing || isLoading}
//                 />
//               </div>
//             </div>
//           </div>
//         </Card>

//         {/* Compétences */}
//         <Card title="Mes Compétences">
//           <div className="space-y-4">
//             <div className="flex flex-wrap gap-2">
//               {(isEditing ? editedStudent : student).competences.map((comp, idx) => (
//                 <div key={idx} className="flex items-center gap-2 bg-indigo-50 border border-indigo-200 px-3 py-1.5 rounded-full">
//                   <span className="text-indigo-700 font-medium text-sm">{comp}</span>
//                   {isEditing && (
//                     <button 
//                       onClick={() => handleRemoveCompetence(comp)}
//                       className="text-indigo-500 hover:text-indigo-700 transition-colors"
//                       disabled={isLoading}
//                     >
//                       <X size={14} />
//                     </button>
//                   )}
//                 </div>
//               ))}
//             </div>

//             {isEditing && (
//               <div className="flex gap-2 pt-4 border-t">
//                 <Input 
//                   placeholder="Ajouter une compétence..."
//                   value={newCompetence}
//                   onChange={(e) => setNewCompetence(e.target.value)}
//                 //   onKeyPress={(e) => {
//                 //     if (e.key === 'Enter') {
//                 //       e.preventDefault();
//                 //       handleAddCompetence();
//                 //     }
//                 //   }}
//                   className="flex-1"
//                   disabled={isLoading}
//                 />
//                 <Button 
//                   onClick={handleAddCompetence} 
//                   variant="secondary"
//                   disabled={isLoading}
//                 >
//                   <Plus size={18} />
//                   Ajouter
//                 </Button>
//               </div>
//             )}
//           </div>
//         </Card>

//         {/* CV */}
//         <Card title="Curriculum Vitae">
//           <div className="space-y-4">
//             {student.cv ? (
//               <div className="flex items-center justify-between p-4 border-2 border-slate-200 rounded-xl bg-slate-50">
//                 <div className="flex items-center gap-4">
//                   <div className="w-12 h-12 bg-red-500 rounded-lg flex items-center justify-center text-white">
//                     <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
//                     </svg>
//                   </div>
//                   <div>
//                     <p className="font-semibold text-slate-800">
//                       {fileName}
//                     </p>
//                     <p className="text-sm text-slate-500">
//                       Dernière mise à jour: {new Date().toLocaleDateString('fr-FR')}
//                     </p>
//                     <p className="text-xs text-slate-400 mt-1">
//                       URL: {cvUrl}
//                     </p>
//                   </div>
//                 </div>
//                 <div className="flex gap-2">
//                   <Button 
//                     onClick={handleViewCV} 
//                     variant="outline" 
//                     className="text-sm"
//                     disabled={isLoading || pdfLoading}
//                   >
//                     <Eye size={16} className="mr-1" />
//                     {pdfLoading ? 'Chargement...' : 'Voir'}
//                   </Button>
//                   <Button 
//                     onClick={handleDownloadCV} 
//                     variant="outline" 
//                     className="text-sm"
//                     disabled={isLoading}
//                   >
//                     <Download size={16} className="mr-1" />
//                     Télécharger
//                   </Button>
//                   {isEditing && (
//                     <label className="cursor-pointer">
//                       <input 
//                         type="file" 
//                         accept=".pdf" 
//                         onChange={handleFileUpload}
//                         className="hidden"
//                         disabled={isLoading}
//                       />
//                       <div className={`px-4 py-2 rounded-lg font-medium transition-all flex items-center justify-center gap-2 border border-slate-300 text-slate-700 text-sm ${isLoading ? 'opacity-50 cursor-not-allowed' : 'hover:bg-slate-50 cursor-pointer'}`}>
//                         <Upload size={16} />
//                         Changer
//                       </div>
//                     </label>
//                   )}
//                 </div>
//               </div>
//             ) : (
//               <div className="text-center py-12 border-2 border-dashed border-slate-300 rounded-xl">
//                 <Upload className="w-12 h-12 mx-auto text-slate-400 mb-3" />
//                 <p className="text-slate-600 mb-4">Aucun CV téléchargé</p>
//                 {isEditing && (
//                   <label className="cursor-pointer">
//                     <input 
//                       type="file" 
//                       accept=".pdf" 
//                       onChange={handleFileUpload}
//                       className="hidden"
//                       disabled={isLoading}
//                     />
//                     <div className={`inline-flex px-4 py-2 rounded-lg font-medium transition-all ${isLoading ? 'bg-indigo-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 cursor-pointer'} text-white`}>
//                       <Upload size={18} className="mr-2" />
//                       Télécharger un CV
//                     </div>
//                   </label>
//                 )}
//               </div>
//             )}
//           </div>
//         </Card>

//         {/* PDF Viewer Modal */}
//         {showPDFViewer && (
//           <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-75 p-4">
//             <div className="relative w-full max-w-6xl h-[90vh] bg-white rounded-xl shadow-2xl overflow-hidden">
//               {/* Header */}
//               <div className="flex items-center justify-between px-6 py-4 bg-slate-800 text-white">
//                 <div className="flex items-center gap-3">
//                   <div className="w-8 h-8 bg-red-500 rounded-lg flex items-center justify-center">
//                     <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
//                     </svg>
//                   </div>
//                   <div>
//                     <h3 className="font-semibold">{fileName}</h3>
//                     <p className="text-sm text-slate-300">Curriculum Vitae de {student.prenom} {student.nom}</p>
//                   </div>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <Button
//                     onClick={handleDownloadCV}
//                     variant="secondary"
//                     className="text-white border-white hover:bg-white hover:text-slate-800"
//                     disabled={isLoading}
//                   >
//                     <Download size={16} className="mr-1" />
//                     Télécharger
//                   </Button>
//                   <button
//                     onClick={closePDFViewer}
//                     className="p-2 hover:bg-slate-700 rounded-lg transition-colors"
//                     aria-label="Fermer"
//                     disabled={isLoading}
//                   >
//                     <XCircle size={24} />
//                   </button>
//                 </div>
//               </div>

//               {/* PDF Container */}
//               <div className="h-[calc(90vh-80px)]">
//                 {pdfLoading ? (
//                   <div className="flex items-center justify-center h-full">
//                     <div className="text-center">
//                       <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
//                       <p className="mt-4 text-slate-600">Chargement du PDF...</p>
//                     </div>
//                   </div>
//                 ) : student.cv ? (
//                   <iframe
//                     src={getCVUrl(student.cv)}   // <-- URL complète
//                     className="w-full h-full border-0"
//                     title="CV PDF Viewer"
//                     />
//                 ) : (
//                   <div className="flex items-center justify-center h-full">
//                     <p className="text-slate-500">PDF non disponible</p>
//                   </div>
//                 )}
//               </div>

//               {/* Footer avec contrôles */}
//               <div className="px-6 py-3 bg-slate-100 border-t flex justify-between items-center">
//                 <div className="text-sm text-slate-600">
//                   {cvUrl && (
//                     <span>Document PDF • {fileName}</span>
//                   )}
//                 </div>
//                 <div className="flex gap-2">
//                   <Button
//                     onClick={() => window.open(cvUrl, '_blank')}
//                     variant="outline"
//                     disabled={isLoading}
//                   >
//                     Ouvrir dans un nouvel onglet
//                   </Button>
//                   <Button
//                     onClick={closePDFViewer}
//                     variant="primary"
//                     disabled={isLoading}
//                   >
//                     Fermer
//                   </Button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         )}

//         {/* Statistiques */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//           <Card>
//             <div className="text-center">
//               <div className="text-3xl font-bold text-indigo-600 mb-1">
//                 {student.competences.length}
//               </div>
//               <p className="text-sm text-slate-600">Compétences</p>
//             </div>
//           </Card>
//           <Card>
//             <div className="text-center">
//               <div className="text-3xl font-bold text-emerald-600 mb-1">3</div>
//               <p className="text-sm text-slate-600">Candidatures</p>
//             </div>
//           </Card>
//           <Card>
//             <div className="text-center">
//               <div className="text-3xl font-bold text-purple-600 mb-1">1</div>
//               <p className="text-sm text-slate-600">Stage en cours</p>
//             </div>
//           </Card>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default EtudiantProfil;


import React, { useEffect, useState, useCallback } from 'react';
import { 
  Upload, Edit2, Save, X, Plus, Eye, Download, 
  XCircle, Sparkles, BrainCircuit, Quote 
} from 'lucide-react';
import { Button, Card, Input, Badge } from './SharedUI';
import { Etudiant } from './types';
import apiService from './apiServices';
// import { suggestSkills, generateBio } from '../services/geminiService';

const EtudiantProfil: React.FC = () => {
  const [student, setStudent] = useState<Etudiant | null>(null);
  const [editedStudent, setEditedStudent] = useState<Etudiant | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [newCompetence, setNewCompetence] = useState('');
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isAiProcessing, setIsAiProcessing] = useState(false);
  
  const [showPDFViewer, setShowPDFViewer] = useState(false);
  const [pdfLoading, setPdfLoading] = useState(false);

  const getCVUrl = (cvPath: string): string => {
    if (!cvPath) return '';
    return cvPath;
  };

  const getFileNameFromPath = (path: string): string => {
    if (!path) return '';
    const parts = path.split('/');
    return parts[parts.length - 1];
  };

  const handleCancel = () => {
    setEditedStudent(student);
    setCvFile(null);
    setIsEditing(false);
  };

  const handleAddCompetence = (compToAdd?: string) => {
    const val = compToAdd || newCompetence.trim();
    if (!editedStudent || !val) return;
    
    if (!editedStudent.competences.includes(val)) {
      setEditedStudent({
        ...editedStudent,
        competences: [...editedStudent.competences, val]
      });
      if (!compToAdd) setNewCompetence('');
    }
  };

  const handleRemoveCompetence = (comp: string) => {
    if (!editedStudent) return;
    setEditedStudent({
      ...editedStudent,
      competences: editedStudent.competences.filter(c => c !== comp)
    });
  };

 

 

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type === 'application/pdf') {
      if (file.size > 10 * 1024 * 1024) {
        alert('Le fichier est trop volumineux. Maximum 10MB autorisé.');
        return;
      }
      setCvFile(file);
      setEditedStudent(prev => prev ? { ...prev, cv: file.name } : null);
    } else {
      alert('Veuillez sélectionner un fichier PDF');
    }
  };

  const handleViewCV = () => {
    if (!student?.cv) {
      alert('Aucun CV disponible');
      return;
    }
    getCVUrl(student.cv);
    setPdfLoading(true);
    setShowPDFViewer(true);
    setTimeout(() => setPdfLoading(false), 500);
  };

  const handleDownloadCV = async () => {
    if (!student?.cv) return;
    setIsLoading(true);
    try {
      const cvUrl = getCVUrl(student.cv);
      const link = document.createElement('a');
      link.href = cvUrl;
      link.download = getFileNameFromPath(student.cv) || 'cv.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdateProfile = async () => {
    if (!editedStudent) return;
    try {
      setIsLoading(true);
      const formData = new FormData();
      formData.append('nom', editedStudent.nom);
      formData.append('prenom', editedStudent.prenom);
      formData.append('email', editedStudent.email);
      formData.append('niveau', editedStudent.niveau);
      formData.append('competences', JSON.stringify(editedStudent.competences));
      
      if (cvFile) formData.append('cv', cvFile);

      const res = await apiService.handelUpdte(formData);
      setStudent(res);
      setEditedStudent(res);
      setCvFile(null);
      setIsEditing(false);
      alert('Profil mis à jour avec succès !');
    } catch (err) {
      alert('Erreur lors de la mise à jour');
    } finally {
      setIsLoading(false);
    }
  };

  const loadProfile = useCallback(async () => {
    try {
      setIsLoading(true);
      const res = await apiService.handelProfil();
      setStudent(res);
      setEditedStudent(res);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProfile();
  }, [loadProfile]);

  if (!student || !editedStudent) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center animate-pulse">
          <div className="w-16 h-16 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-600 text-lg">Préparation de votre espace...</p>
        </div>
      </div>
    );
  }

  const cvUrl = getCVUrl(student.cv || '');
  const fileName = getFileNameFromPath(student.cv || '');

  return (
    <div className="min-h-screen bg-slate-50 pb-12 pt-6 px-4 md:px-8">
      <div className="max-w-5xl mx-auto space-y-6">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 bg-indigo-100 rounded-2xl flex items-center justify-center text-indigo-600">
               <span className="text-3xl font-bold">{student.prenom[0]}{student.nom[0]}</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-800">Bonjour, {student.prenom} !</h1>
              <p className="text-slate-500">Prêt à booster votre carrière aujourd'hui ?</p>
            </div>
          </div>
          <div className="flex gap-2">
            {!isEditing ? (
              <Button onClick={() => setIsEditing(true)} variant="primary">
                <Edit2 size={18} /> Modifier le profil
              </Button>
            ) : (
              <>
                <Button onClick={handleUpdateProfile} variant="secondary" disabled={isLoading}>
                  <Save size={18} /> {isLoading ? 'Sauvegarde...' : 'Sauvegarder'}
                </Button>
                <Button onClick={handleCancel} variant="outline">
                  <X size={18} /> Annuler
                </Button>
              </>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Main Info Columns */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Biography & Personal Info */}
            <Card title="Présentation ">
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input 
                    label="Prénom" 
                    value={isEditing ? editedStudent.prenom : student.prenom}
                    onChange={(e) => setEditedStudent({...editedStudent, prenom: e.target.value})}
                    disabled={!isEditing || isLoading}
                  />
                  <Input 
                    label="Nom" 
                    value={isEditing ? editedStudent.nom : student.nom}
                    onChange={(e) => setEditedStudent({...editedStudent, nom: e.target.value})}
                    disabled={!isEditing || isLoading}
                  />
                  <Input 
                    label="Email" 
                    type="email"
                    value={isEditing ? editedStudent.email : student.email}
                    onChange={(e) => setEditedStudent({...editedStudent, email: e.target.value})}
                    disabled={!isEditing || isLoading}
                  />
                  <Input 
                    label="Niveau d'études" 
                    value={isEditing ? editedStudent.niveau : student.niveau}
                    onChange={(e) => setEditedStudent({...editedStudent, niveau: e.target.value})}
                    disabled={!isEditing || isLoading}
                  />
                </div>
              
              </div>
            </Card>

            {/* Skills Section */}
            <Card title="Compétences Techniques">
              <div className="space-y-4">
                <div className="flex flex-wrap gap-2 min-h-[40px]">
                  {(isEditing ? editedStudent : student).competences.map((comp, idx) => (
                    <div key={idx} className="group flex items-center gap-2 bg-indigo-50 border border-indigo-100 px-3 py-1.5 rounded-full transition-all hover:border-indigo-300">
                      <span className="text-indigo-700 font-medium text-sm">{comp}</span>
                      {isEditing && (
                        <button onClick={() => handleRemoveCompetence(comp)} className="text-indigo-400 hover:text-red-500 transition-colors">
                          <X size={14} />
                        </button>
                      )}
                    </div>
                  ))}
                 
                </div>

                {isEditing && (
                  <div className="flex gap-2 pt-4 border-t border-slate-100">
                    <input 
                      type="text"
                      placeholder="Ex: Docker, Marketing Digital..."
                      className="flex-1 px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                      value={newCompetence}
                      onChange={(e) => setNewCompetence(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleAddCompetence()}
                    />
                    <Button onClick={() => handleAddCompetence()} variant="outline">
                      <Plus size={18} />
                    </Button>
                  </div>
                )}
              </div>
            </Card>
          </div>

          {/* Sidebar Area */}
          <div className="space-y-6">
            
            {/* CV Management */}
            <Card title="Mon CV (PDF)">
              <div className="space-y-4">
                {student.cv ? (
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 bg-red-100 text-red-600 rounded-lg flex items-center justify-center">
                        <i className="fas fa-file-pdf text-xl"></i>
                      </div>
                      <div className="overflow-hidden">
                        <p className="font-semibold text-slate-800 text-sm truncate">{fileName}</p>
                        <p className="text-[10px] text-slate-400">PDF Document</p>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <Button onClick={handleViewCV} variant="outline" className="w-full text-xs">
                        <Eye size={14} /> Visualiser
                      </Button>
                      <Button onClick={handleDownloadCV} variant="outline" className="w-full text-xs">
                        <Download size={14} /> Télécharger
                      </Button>
                      {isEditing && (
                        <label className="w-full">
                          <input type="file" accept=".pdf" className="hidden" onChange={handleFileUpload} />
                          <div className="w-full py-2 bg-white border border-dashed border-slate-400 rounded-lg text-slate-600 text-xs font-medium text-center cursor-pointer hover:bg-slate-100 transition-colors">
                            Remplacer le fichier
                          </div>
                        </label>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8 border-2 border-dashed border-slate-300 rounded-2xl bg-slate-50">
                    <Upload className="w-8 h-8 mx-auto text-slate-400 mb-2" />
                    <p className="text-xs text-slate-500 px-4">Importez votre CV pour augmenter vos chances de recrutement</p>
                    {isEditing && (
                      <label className="mt-4 inline-block">
                        <input type="file" accept=".pdf" className="hidden" onChange={handleFileUpload} />
                        <span className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-xs font-medium cursor-pointer">Choisir un fichier</span>
                      </label>
                    )}
                  </div>
                )}
              </div>
            </Card>


            {/* Quick Stats */}
           

          </div>
        </div>
      </div>

      {/* PDF Viewer Modal */}
      {showPDFViewer && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in duration-300">
          <div className="relative w-full max-w-5xl h-[90vh] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in zoom-in duration-300">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 bg-slate-900 text-white">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-red-500 rounded flex items-center justify-center">
                  <i className="fas fa-file-pdf"></i>
                </div>
                <div>
                  <h3 className="font-semibold text-sm">{fileName}</h3>
                  <p className="text-[10px] text-slate-400">Visionneuse sécurisée</p>
                </div>
              </div>
              <button onClick={() => setShowPDFViewer(false)} className="p-2 hover:bg-slate-700 rounded-lg transition-colors">
                <X size={20} />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 bg-slate-100 flex items-center justify-center relative">
              {pdfLoading ? (
                <div className="text-center">
                  <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                  <p className="text-slate-500 text-sm">Chargement du document...</p>
                </div>
              ) : (
                <iframe src={cvUrl} className="w-full h-full border-none" title="CV PDF Viewer" />
              )}
            </div>

            {/* Footer */}
            <div className="p-4 bg-slate-50 border-t flex justify-end gap-3">
               <Button onClick={() => window.open(cvUrl, '_blank')} variant="outline" className="text-xs">
                  <Quote size={14} /> Ouvrir plein écran
               </Button>
               <Button onClick={() => setShowPDFViewer(false)} variant="primary" className="text-xs">
                  Fermer
               </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EtudiantProfil;