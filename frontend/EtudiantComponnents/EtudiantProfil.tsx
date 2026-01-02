// import React, { useEffect, useState, useCallback } from 'react';
// import { 
//   Upload, Edit2, Save, X, Plus, Eye, Download, 
//   XCircle, Sparkles, BrainCircuit, Quote 
// } from 'lucide-react';
// import { Button, Card, Input, Badge } from './SharedUI';
// import { Etudiant } from './types';
// import apiService from './apiServices';
// // import { suggestSkills, generateBio } from '../services/geminiService';

// const EtudiantProfil: React.FC = () => {
//   const [student, setStudent] = useState<Etudiant | null>(null);
//   const [editedStudent, setEditedStudent] = useState<Etudiant | null>(null);
//   const [isEditing, setIsEditing] = useState(false);
//   const [newCompetence, setNewCompetence] = useState('');
//   const [cvFile, setCvFile] = useState<File | null>(null);
//   const [isLoading, setIsLoading] = useState(false);
//   const [isAiProcessing, setIsAiProcessing] = useState(false);
  
//   const [showPDFViewer, setShowPDFViewer] = useState(false);
//   const [pdfLoading, setPdfLoading] = useState(false);

//   const getCVUrl = (cvPath: string): string => {
//     if (!cvPath) return '';
//     return cvPath;
//   };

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

//   const handleAddCompetence = (compToAdd?: string) => {
//     const val = compToAdd || newCompetence.trim();
//     if (!editedStudent || !val) return;
    
//     if (!editedStudent.competences.includes(val)) {
//       setEditedStudent({
//         ...editedStudent,
//         competences: [...editedStudent.competences, val]
//       });
//       if (!compToAdd) setNewCompetence('');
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
//       setEditedStudent(prev => prev ? { ...prev, cv: file.name } : null);
//     } else {
//       alert('Veuillez sélectionner un fichier PDF');
//     }
//   };

//   const handleViewCV = () => {
//     if (!student?.cv) {
//       alert('Aucun CV disponible');
//       return;
//     }
//     getCVUrl(student.cv);
//     setPdfLoading(true);
//     setShowPDFViewer(true);
//     setTimeout(() => setPdfLoading(false), 500);
//   };

//   const handleDownloadCV = async () => {
//     if (!student?.cv) return;
//     setIsLoading(true);
//     try {
//       const cvUrl = getCVUrl(student.cv);
//       const link = document.createElement('a');
//       link.href = cvUrl;
//       link.download = getFileNameFromPath(student.cv) || 'cv.pdf';
//       document.body.appendChild(link);
//       link.click();
//       document.body.removeChild(link);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleUpdateProfile = async () => {
//     if (!editedStudent) return;
//     try {
//       setIsLoading(true);
//       const formData = new FormData();
//       formData.append('nom', editedStudent.nom);
//       formData.append('prenom', editedStudent.prenom);
//       formData.append('email', editedStudent.email);
//       formData.append('niveau', editedStudent.niveau);
//       formData.append('competences', JSON.stringify(editedStudent.competences));
      
//       if (cvFile) formData.append('cv', cvFile);

//       const res = await apiService.handelUpdte(formData);
//       setStudent(res);
//       setEditedStudent(res);
//       setCvFile(null);
//       setIsEditing(false);
//       alert('Profil mis à jour avec succès !');
//     } catch (err) {
//       alert('Erreur lors de la mise à jour');
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const loadProfile = useCallback(async () => {
//     try {
//       setIsLoading(true);
//       const res = await apiService.handelProfil();
//       setStudent(res);
//       setEditedStudent(res);
//     } finally {
//       setIsLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     loadProfile();
//   }, [loadProfile]);

//   if (!student || !editedStudent) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-slate-50">
//         <div className="text-center animate-pulse">
//           <div className="w-16 h-16 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
//           <p className="text-slate-600 text-lg">Préparation de votre espace...</p>
//         </div>
//       </div>
//     );
//   }

//   const cvUrl = getCVUrl(student.cv || '');
//   const fileName = getFileNameFromPath(student.cv || '');

//   return (
//     <div className="min-h-screen bg-slate-50 pb-12 pt-6 px-4 md:px-8">
//       <div className="max-w-5xl mx-auto space-y-6">
        
//         {/* Header Section */}
//         <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
//           <div className="flex items-center gap-4">
//             <div className="w-20 h-20 bg-indigo-100 rounded-2xl flex items-center justify-center text-indigo-600">
//                <span className="text-3xl font-bold">{student.prenom[0]}{student.nom[0]}</span>
//             </div>
//             <div>
//               <h1 className="text-2xl font-bold text-slate-800">Bonjour, {student.prenom} !</h1>
//               <p className="text-slate-500">Prêt à booster votre carrière aujourd'hui ?</p>
//             </div>
//           </div>
//           <div className="flex gap-2">
//             {!isEditing ? (
//               <Button onClick={() => setIsEditing(true)} variant="primary">
//                 <Edit2 size={18} /> Modifier le profil
//               </Button>
//             ) : (
//               <>
//                 <Button onClick={handleUpdateProfile} variant="secondary" disabled={isLoading}>
//                   <Save size={18} /> {isLoading ? 'Sauvegarde...' : 'Sauvegarder'}
//                 </Button>
//                 <Button onClick={handleCancel} variant="outline">
//                   <X size={18} /> Annuler
//                 </Button>
//               </>
//             )}
//           </div>
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
//           {/* Main Info Columns */}
//           <div className="lg:col-span-2 space-y-6">
            
//             {/* Biography & Personal Info */}
//             <Card title="Présentation ">
//               <div className="space-y-4">
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                   <Input 
//                     label="Prénom" 
//                     value={isEditing ? editedStudent.prenom : student.prenom}
//                     onChange={(e) => setEditedStudent({...editedStudent, prenom: e.target.value})}
//                     disabled={!isEditing || isLoading}
//                   />
//                   <Input 
//                     label="Nom" 
//                     value={isEditing ? editedStudent.nom : student.nom}
//                     onChange={(e) => setEditedStudent({...editedStudent, nom: e.target.value})}
//                     disabled={!isEditing || isLoading}
//                   />
//                   <Input 
//                     label="Email" 
//                     type="email"
//                     value={isEditing ? editedStudent.email : student.email}
//                     onChange={(e) => setEditedStudent({...editedStudent, email: e.target.value})}
//                     disabled={!isEditing || isLoading}
//                   />
//                   <Input 
//                     label="Niveau d'études" 
//                     value={isEditing ? editedStudent.niveau : student.niveau}
//                     onChange={(e) => setEditedStudent({...editedStudent, niveau: e.target.value})}
//                     disabled={!isEditing || isLoading}
//                   />
//                 </div>
              
//               </div>
//             </Card>

//             {/* Skills Section */}
//             <Card title="Compétences Techniques">
//               <div className="space-y-4">
//                 <div className="flex flex-wrap gap-2 min-h-[40px]">
//                   {(isEditing ? editedStudent : student).competences.map((comp, idx) => (
//                     <div key={idx} className="group flex items-center gap-2 bg-indigo-50 border border-indigo-100 px-3 py-1.5 rounded-full transition-all hover:border-indigo-300">
//                       <span className="text-indigo-700 font-medium text-sm">{comp}</span>
//                       {isEditing && (
//                         <button onClick={() => handleRemoveCompetence(comp)} className="text-indigo-400 hover:text-red-500 transition-colors">
//                           <X size={14} />
//                         </button>
//                       )}
//                     </div>
//                   ))}
                 
//                 </div>

//                 {isEditing && (
//                   <div className="flex gap-2 pt-4 border-t border-slate-100">
//                     <input 
//                       type="text"
//                       placeholder="Ex: Docker, Marketing Digital..."
//                       className="flex-1 px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
//                       value={newCompetence}
//                       onChange={(e) => setNewCompetence(e.target.value)}
//                       onKeyPress={(e) => e.key === 'Enter' && handleAddCompetence()}
//                     />
//                     <Button onClick={() => handleAddCompetence()} variant="outline">
//                       <Plus size={18} />
//                     </Button>
//                   </div>
//                 )}
//               </div>
//             </Card>
//           </div>

//           {/* Sidebar Area */}
//           <div className="space-y-6">
            
//             {/* CV Management */}
//             <Card title="Mon CV (PDF)">
//               <div className="space-y-4">
//                 {student.cv ? (
//                   <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
//                     <div className="flex items-center gap-3 mb-4">
//                       <div className="w-10 h-10 bg-red-100 text-red-600 rounded-lg flex items-center justify-center">
//                         <i className="fas fa-file-pdf text-xl"></i>
//                       </div>
//                       <div className="overflow-hidden">
//                         <p className="font-semibold text-slate-800 text-sm truncate">{fileName}</p>
//                         <p className="text-[10px] text-slate-400">PDF Document</p>
//                       </div>
//                     </div>
//                     <div className="flex flex-col gap-2">
//                       <Button onClick={handleViewCV} variant="outline" className="w-full text-xs">
//                         <Eye size={14} /> Visualiser
//                       </Button>
//                       <Button onClick={handleDownloadCV} variant="outline" className="w-full text-xs">
//                         <Download size={14} /> Télécharger
//                       </Button>
//                       {isEditing && (
//                         <label className="w-full">
//                           <input type="file" accept=".pdf" className="hidden" onChange={handleFileUpload} />
//                           <div className="w-full py-2 bg-white border border-dashed border-slate-400 rounded-lg text-slate-600 text-xs font-medium text-center cursor-pointer hover:bg-slate-100 transition-colors">
//                             Remplacer le fichier
//                           </div>
//                         </label>
//                       )}
//                     </div>
//                   </div>
//                 ) : (
//                   <div className="text-center py-8 border-2 border-dashed border-slate-300 rounded-2xl bg-slate-50">
//                     <Upload className="w-8 h-8 mx-auto text-slate-400 mb-2" />
//                     <p className="text-xs text-slate-500 px-4">Importez votre CV pour augmenter vos chances de recrutement</p>
//                     {isEditing && (
//                       <label className="mt-4 inline-block">
//                         <input type="file" accept=".pdf" className="hidden" onChange={handleFileUpload} />
//                         <span className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-xs font-medium cursor-pointer">Choisir un fichier</span>
//                       </label>
//                     )}
//                   </div>
//                 )}
//               </div>
//             </Card>


//             {/* Quick Stats */}
           

//           </div>
//         </div>
//       </div>

//       {/* PDF Viewer Modal */}
//       {showPDFViewer && (
//         <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in duration-300">
//           <div className="relative w-full max-w-5xl h-[90vh] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in zoom-in duration-300">
//             {/* Modal Header */}
//             <div className="flex items-center justify-between px-6 py-4 bg-slate-900 text-white">
//               <div className="flex items-center gap-3">
//                 <div className="w-8 h-8 bg-red-500 rounded flex items-center justify-center">
//                   <i className="fas fa-file-pdf"></i>
//                 </div>
//                 <div>
//                   <h3 className="font-semibold text-sm">{fileName}</h3>
//                   <p className="text-[10px] text-slate-400">Visionneuse sécurisée</p>
//                 </div>
//               </div>
//               <button onClick={() => setShowPDFViewer(false)} className="p-2 hover:bg-slate-700 rounded-lg transition-colors">
//                 <X size={20} />
//               </button>
//             </div>

//             {/* Content */}
//             <div className="flex-1 bg-slate-100 flex items-center justify-center relative">
//               {pdfLoading ? (
//                 <div className="text-center">
//                   <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
//                   <p className="text-slate-500 text-sm">Chargement du document...</p>
//                 </div>
//               ) : (
//                 <iframe src={cvUrl} className="w-full h-full border-none" title="CV PDF Viewer" />
//               )}
//             </div>

//             {/* Footer */}
//             <div className="p-4 bg-slate-50 border-t flex justify-end gap-3">
//                <Button onClick={() => window.open(cvUrl, '_blank')} variant="outline" className="text-xs">
//                   <Quote size={14} /> Ouvrir plein écran
//                </Button>
//                <Button onClick={() => setShowPDFViewer(false)} variant="primary" className="text-xs">
//                   Fermer
//                </Button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default EtudiantProfil;



import React, { useEffect, useState, useCallback, use } from 'react';
import { 
  Upload, Edit2, Save, X, Plus, Eye, Download, 
  XCircle, Sparkles, BrainCircuit, Quote, Calendar,
  Briefcase, Trash2, FileText, Check, ArrowUp, ArrowDown
} from 'lucide-react';
import { Button, Card, Input, Badge } from './SharedUI';
import { Etudiant, Experience } from './types';
import apiService from './apiServices';
import { useNavigate } from 'react-router-dom';

// Composant d'une ligne d'expérience dans le formulaire
const ExperienceFormRow: React.FC<{
  index: number;
  data: {
    titre: string;
    description: string;
    date_debut: string;
    date_fin: string;
    current: boolean;
  };
  onChange: (index: number, field: string, value: any) => void;
  onRemove: (index: number) => void;
  errors: Record<string, string>;
  isSubmitting?: boolean;
  onMoveUp?: (index: number) => void;
  onMoveDown?: (index: number) => void;
  canMoveUp: boolean;
  canMoveDown: boolean;
}> = ({ 
  index, 
  data, 
  onChange, 
  onRemove, 
  errors,
  isSubmitting = false,
  onMoveUp,
  onMoveDown,
  canMoveUp,
  canMoveDown
}) => {
  const rowErrors: Record<string, string> = (errors[`experience_${index}`] as unknown as Record<string, string>) || {};

  const handleCurrentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const isCurrent = e.target.checked;
    onChange(index, 'current', isCurrent);
    if (isCurrent) {
      onChange(index, 'date_fin', '');
    }
  };

  return (
    <div className="p-4 border border-slate-200 rounded-xl bg-white space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center">
            <span className="text-indigo-600 font-semibold">{index + 1}</span>
          </div>
          <h4 className="font-semibold text-slate-800">Expérience {index + 1}</h4>
        </div>
        
        <div className="flex items-center gap-2">
          {onMoveUp && canMoveUp && (
            <button
              type="button"
              onClick={() => onMoveUp(index)}
              className="p-1 hover:bg-slate-100 rounded"
              disabled={isSubmitting}
            >
              <ArrowUp size={16} className="text-slate-500" />
            </button>
          )}
          
          {onMoveDown && canMoveDown && (
            <button
              type="button"
              onClick={() => onMoveDown(index)}
              className="p-1 hover:bg-slate-100 rounded"
              disabled={isSubmitting}
            >
              <ArrowDown size={16} className="text-slate-500" />
            </button>
          )}
          
          <button
            type="button"
            onClick={() => onRemove(index)}
            className="p-1 hover:bg-red-50 text-red-500 rounded"
            disabled={isSubmitting}
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {/* Titre */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Titre du poste *
          </label>
          <input
            type="text"
            value={data.titre}
            onChange={(e) => onChange(index, 'titre', e.target.value)}
            className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none ${
              rowErrors.titre ? 'border-red-500' : 'border-slate-300'
            }`}
            placeholder="Ex: Développeur Full Stack"
            maxLength={200}
            disabled={isSubmitting}
          />
          {rowErrors.titre && (
            <p className="text-red-500 text-xs mt-1">{rowErrors.titre}</p>
          )}
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Description *
          </label>
          <textarea
            value={data.description}
            onChange={(e) => onChange(index, 'description', e.target.value)}
            rows={3}
            className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none ${
              rowErrors.description ? 'border-red-500' : 'border-slate-300'
            }`}
            placeholder="Décrivez vos responsabilités et réalisations..."
            disabled={isSubmitting}
          />
          {rowErrors.description && (
            <p className="text-red-500 text-xs mt-1">{rowErrors.description}</p>
          )}
        </div>

        {/* Dates */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Date de début *
            </label>
            <div className="relative">
              <Calendar size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
              <input
                type="date"
                value={data.date_debut}
                onChange={(e) => onChange(index, 'date_debut', e.target.value)}
                max={new Date().toISOString().split('T')[0]}
                className={`w-full pl-10 pr-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none ${
                  rowErrors.date_debut ? 'border-red-500' : 'border-slate-300'
                }`}
                disabled={isSubmitting}
              />
            </div>
            {rowErrors.date_debut && (
              <p className="text-red-500 text-xs mt-1">{rowErrors.date_debut}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Date de fin {!data.current && '*'}
            </label>
            <div className="relative">
              <Calendar size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
              <input
                type="date"
                value={data.date_fin}
                onChange={(e) => onChange(index, 'date_fin', e.target.value)}
                min={data.date_debut || undefined}
                max={new Date().toISOString().split('T')[0]}
                disabled={data.current || isSubmitting}
                className={`w-full pl-10 pr-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none ${
                  rowErrors.date_fin ? 'border-red-500' : 'border-slate-300'
                } ${data.current ? 'bg-slate-50 text-slate-400 cursor-not-allowed' : ''}`}
              />
            </div>
            {rowErrors.date_fin && (
              <p className="text-red-500 text-xs mt-1">{rowErrors.date_fin}</p>
            )}
          </div>
        </div>

        {/* Checkbox "Je travaille toujours ici" */}
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id={`current_${index}`}
            checked={data.current}
            onChange={handleCurrentChange}
            className="w-4 h-4 text-indigo-600 border-slate-300 rounded focus:ring-indigo-500"
            disabled={isSubmitting}
          />
          <label htmlFor={`current_${index}`} className="text-sm text-slate-700">
            Je travaille toujours ici
          </label>
        </div>
      </div>
    </div>
  );
};

// Composant principal
const EtudiantProfil: React.FC = () => {
  const [student, setStudent] = useState<Etudiant | null>(null);
  const [editedStudent, setEditedStudent] = useState<Etudiant | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [newCompetence, setNewCompetence] = useState('');
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  
  const [showPDFViewer, setShowPDFViewer] = useState(false);
  const [pdfLoading, setPdfLoading] = useState(false);

  // États pour le formulaire d'expériences multiples
  const [showExperienceForm, setShowExperienceForm] = useState(false);
  const [experiences, setExperiences] = useState<Array<{
    titre: string;
    description: string;
    date_debut: string;
    date_fin: string;
    current: boolean;
  }>>([
    {
      titre: '',
      description: '',
      date_debut: '',
      date_fin: '',
      current: false
    }
  ]);
  const [formErrors, setFormErrors] = useState<Record<string, Record<string, string>>>({});
  const [isSubmittingExperiences, setIsSubmittingExperiences] = useState(false);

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
    setShowExperienceForm(false);
    setExperiences([{
      titre: '',
      description: '',
      date_debut: '',
      date_fin: '',
      current: false
    }]);
    setFormErrors({});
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

  // Fonctions pour le formulaire d'expériences multiples
  const handleAddExperienceRow = () => {
    setExperiences([...experiences, {
      titre: '',
      description: '',
      date_debut: '',
      date_fin: '',
      current: false
    }]);
  };

  const handleRemoveExperienceRow = (index: number) => {
    if (experiences.length === 1) {
      // Garder au moins une ligne vide
      setExperiences([{
        titre: '',
        description: '',
        date_debut: '',
        date_fin: '',
        current: false
      }]);
    } else {
      const newExperiences = [...experiences];
      newExperiences.splice(index, 1);
      setExperiences(newExperiences);
    }
    
    // Supprimer les erreurs associées à cette ligne
    setFormErrors(prev => {
      const newErrors = { ...prev };
      delete newErrors[`experience_${index}`];
      return newErrors;
    });
  };

  const handleExperienceChange = (index: number, field: string, value: any) => {
    const newExperiences = [...experiences];
    newExperiences[index] = {
      ...newExperiences[index],
      [field]: value
    };
    setExperiences(newExperiences);
    
    // Clear error for this field
    setFormErrors(prev => {
      const newErrors = { ...prev };
      if (newErrors[`experience_${index}`]) {
        delete newErrors[`experience_${index}`][field];
      }
      return newErrors;
    });
  };

  const handleMoveExperienceUp = (index: number) => {
    if (index === 0) return;
    const newExperiences = [...experiences];
    [newExperiences[index], newExperiences[index - 1]] = [newExperiences[index - 1], newExperiences[index]];
    setExperiences(newExperiences);
  };

  const handleMoveExperienceDown = (index: number) => {
    if (index === experiences.length - 1) return;
    const newExperiences = [...experiences];
    [newExperiences[index], newExperiences[index + 1]] = [newExperiences[index + 1], newExperiences[index]];
    setExperiences(newExperiences);
  };

  const validateExperiences = (): boolean => {
    const errors: Record<string, any> = {};
    let isValid = true;
    const today = new Date();

    experiences.forEach((exp, index) => {
      const expErrors: Record<string, string> = {};

      if (!exp.titre.trim()) {
        expErrors.titre = 'Le titre est requis';
        isValid = false;
      } else if (exp.titre.length > 200) {
        expErrors.titre = 'Le titre ne doit pas dépasser 200 caractères';
        isValid = false;
      }

      if (!exp.description.trim()) {
        expErrors.description = 'La description est requise';
        isValid = false;
      }

      if (!exp.date_debut) {
        expErrors.date_debut = 'La date de début est requise';
        isValid = false;
      } else {
        const debutDate = new Date(exp.date_debut);
        if (debutDate > today) {
          expErrors.date_debut = 'La date de début ne peut pas être dans le futur';
          isValid = false;
        }
      }

      if (!exp.current && !exp.date_fin) {
        expErrors.date_fin = 'La date de fin est requise';
        isValid = false;
      }

      if (exp.date_debut && exp.date_fin && !exp.current) {
        const debutDate = new Date(exp.date_debut);
        const finDate = new Date(exp.date_fin);
        
        if (finDate < debutDate) {
          expErrors.date_fin = 'La date de fin doit être après la date de début';
          isValid = false;
        }
        
        if (finDate > today) {
          expErrors.date_fin = 'La date de fin ne peut pas être dans le futur';
          isValid = false;
        }
      }

      if (Object.keys(expErrors).length > 0) {
        errors[`experience_${index}`] = expErrors;
      }
    });

    setFormErrors(errors);
    return isValid;
  };

  const handleSubmitExperiences = async () => {
    if (!validateExperiences()) {
      alert('Veuillez corriger les erreurs dans le formulaire');
      return;
    }

    try {
      setIsSubmittingExperiences(true);
      
      // Préparer les données pour l'API
      const experiencesToSubmit = experiences.map(exp => ({
        titre: exp.titre.trim(),
        description: exp.description.trim(),
        date_debut: exp.date_debut,
        date_fin: exp.current ? null : exp.date_fin,
        current: exp.current
      }));

      console.log('Envoi des expériences:', experiencesToSubmit);
      
      const response = await apiService.addExperiences(experiencesToSubmit);
      // Dans la réalité, vous aurez une API qui accepte un tableau d'expériences
      console.log('Données à envoyer:', experiencesToSubmit);
      
      // Simuler l'envoi à l'API (à remplacer par votre vrai appel)
      await new Promise(resolve => setTimeout(resolve, 1000));
      

      // if (student) {
      //   setStudent({
      //     ...student,
      //     experiences: [...student.experiences, ...newExperiences]
      //   });
      //   setEditedStudent({
      //     ...editedStudent!,
      //     experiences: [...student.experiences, ...newExperiences]
      //   });
      // }

      // Réinitialiser le formulaire
      setExperiences([{
        titre: '',
        description: '',
        date_debut: '',
        date_fin: '',
        current: false
      }]);
      setFormErrors({});
      setShowExperienceForm(false);
      
      alert(`${experiencesToSubmit.length} expérience(s) ajoutée(s) avec succès !`);
    } catch (error) {
      alert('Erreur lors de l\'ajout des expériences');
      console.error(error);
    } finally {
      setIsSubmittingExperiences(false);
    }
  };

  const handleEditExperience = (experience: Experience) => {
    // Pour l'édition simple d'une expérience existante
    const updatedExperiences = student?.experiences.map(exp => 
      exp.id === experience.id ? experience : exp
    ) || [];
    
    if (student) {
      setStudent({...student, experiences: updatedExperiences});
      setEditedStudent({...editedStudent!, experiences: updatedExperiences});
    }
  };

  const handleDeleteExperience = async (id: number) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer cette expérience ?')) return;
    
    try {
      // Simuler l'appel API de suppression
      await apiService.deleteExperience(id);
      
      // Mettre à jour les états locaux
      if (student) {
        const updatedExperiences = student.experiences.filter(exp => exp.id !== id);
        setStudent({...student, experiences: updatedExperiences});
        setEditedStudent({...editedStudent!, experiences: updatedExperiences});
      }
      
      alert('Expérience supprimée avec succès !');
    } catch (error) {
      alert('Erreur lors de la suppression de l\'expérience');
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', { month: 'short', year: 'numeric' });
  };

  const getDuration = (start: string, end: string | null) => {
    const startDate = new Date(start);
    const endDate = end ? new Date(end) : new Date();
    
    const years = endDate.getFullYear() - startDate.getFullYear();
    const months = endDate.getMonth() - startDate.getMonth();
    
    let duration = '';
    if (years > 0) duration += `${years} an${years > 1 ? 's' : ''} `;
    if (months > 0 || years === 0) duration += `${months} mois`;
    
    return duration.trim();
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
  const navigate = useNavigate();

  const handelVoirProfileDetails = (id: number): void => {
    navigate('/etudiant/profil', {
      state: {
        idStudents: student.id,
      }
    });
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-12 pt-6 px-4 md:px-8">
      <div className="max-w-5xl mx-auto space-y-6">
        
        {/* Section Expériences Professionnelles */}

        <button
          onClick={() => handelVoirProfileDetails(student.id)}
          className="mb-4 px-4 py-2 bg-indigo-600 text-white rounded-lg flex items-center gap-2 hover:bg-indigo-700 transition-colors"
        >
          <Plus size={16} /> Voir profile en details
        </button>
       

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
          </div>
        </div>






         <Card title="Expériences Professionnelles">
          <div className="space-y-6">
            {/* Liste des expériences existantes */}
            <div className="space-y-4">
              {student.experiences.length === 0 ? (
                <div className="text-center py-8 border-2 border-dashed border-slate-300 rounded-2xl bg-slate-50">
                  <Briefcase className="w-12 h-12 mx-auto text-slate-400 mb-3" />
                  <h3 className="text-lg font-semibold text-slate-700 mb-2">Aucune expérience ajoutée</h3>
                  <p className="text-sm text-slate-500 mb-4">Commencez par ajouter vos expériences professionnelles</p>
                  {/* {isEditing && !showExperienceForm && ( */}
                    <Button onClick={() => setShowExperienceForm(true)} variant="primary">
                      <Plus size={18} /> Ajouter des expériences
                    </Button>
                  {/* )} */}
                </div>
              ) : (
                <>
                  {student.experiences.map((experience) => (
                    <div key={experience.id} className="p-4 border border-slate-200 rounded-xl hover:border-indigo-200 transition-colors bg-white group">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <h4 className="font-bold text-slate-800 text-lg">{experience.titre}</h4>
                          <div className="flex items-center gap-2 mt-2">
                            <Badge >
                              {formatDate(experience.date_debut)} - {experience.current ? 'Présent' : formatDate(experience.date_fin!)}
                            </Badge>
                            <span className="text-sm text-slate-500">
                              • {getDuration(experience.date_debut, experience.date_fin)}
                            </span>
                            {experience.current && (
                              <Badge  >
                                Actuel
                              </Badge>
                            )}
                          </div>
                          <p className="text-slate-600 mt-3 leading-relaxed">{experience.description}</p>
                        </div>
                        
                        {isEditing && !showExperienceForm && (
                          <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button
                              onClick={() => handleEditExperience(experience)}
                              className="p-2 hover:bg-slate-100 rounded-lg text-slate-600"
                              title="Modifier"
                            >
                              <Edit2 size={16} />
                            </button>
                            <button
                              onClick={() => handleDeleteExperience(experience.id)}
                              className="p-2 hover:bg-red-50 rounded-lg text-red-600"
                              title="Supprimer"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </>
              )}
            </div>

            {/* Bouton pour ajouter des expériences */}
            {student.experiences.length > 0 && (
              <div className="pt-4 border-t border-slate-100">
                <Button 
                  onClick={() => setShowExperienceForm(true)} 
                  variant="outline" 
                  className="w-full"
                >
                  <Plus size={18} /> Ajouter plus d'expériences
                </Button>
              </div>
            )}

            {/* Formulaire pour ajouter plusieurs expériences à la fois */}
            {showExperienceForm && (
              <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-800">Ajouter plusieurs expériences</h3>
                    <p className="text-sm text-slate-500">Remplissez un ou plusieurs formulaires ci-dessous</p>
                  </div>
                  <div className="flex gap-2">
                    <Button 
                      onClick={handleAddExperienceRow} 
                      variant="outline" 
                      
                      disabled={isSubmittingExperiences}
                    >
                      <Plus size={16} /> Ajouter une ligne
                    </Button>
                  </div>
                </div>

                <div className="space-y-4">
                  {experiences.map((exp, index) => (
                    <ExperienceFormRow
                      key={index}
                      index={index}
                      data={exp}
                      onChange={handleExperienceChange}
                      onRemove={handleRemoveExperienceRow}
                      errors={formErrors[`experience_${index}`] || {}}
                      isSubmitting={isSubmittingExperiences}
                      onMoveUp={index > 0 ? handleMoveExperienceUp : undefined}
                      onMoveDown={index < experiences.length - 1 ? handleMoveExperienceDown : undefined}
                      canMoveUp={index > 0}
                      canMoveDown={index < experiences.length - 1}
                    />
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t border-slate-200">
                  <Button 
                    onClick={handleSubmitExperiences} 
                    variant="primary"
                    className="flex-1"
                    disabled={isSubmittingExperiences}
                  >
                    {isSubmittingExperiences ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                        Ajout en cours...
                      </>
                    ) : (
                      <>
                        <Check size={18} className="mr-2" />
                        Ajouter {experiences.length} expérience(s)
                      </>
                    )}
                  </Button>
                  <Button 
                    onClick={() => {
                      setShowExperienceForm(false);
                      setExperiences([{
                        titre: '',
                        description: '',
                        date_debut: '',
                        date_fin: '',
                        current: false
                      }]);
                      setFormErrors({});
                    }} 
                    variant="outline"
                    disabled={isSubmittingExperiences}
                  >
                    <X size={18} className="mr-2" />
                    Annuler
                  </Button>
                </div>

                <div className="text-xs text-slate-500">
                  <p>💡 Astuce : Vous pouvez ajouter plusieurs expériences à la fois en cliquant sur "Ajouter une ligne"</p>
                </div>
              </div>
            )}
          </div>
        </Card>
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