import React, { useEffect, useState, useCallback } from 'react';
import { 
  Upload, Edit2, Save, X, Plus, Eye, Download, 
  XCircle, Sparkles, BrainCircuit, Quote, Calendar,
  Briefcase, Trash2, FileText, Check, ArrowUp, ArrowDown,
  User, Mail, GraduationCap, FileEdit, ExternalLink,
  Award, Globe, Building, Phone, Star, Clock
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
    <div className="group relative p-6 border border-gray-100 rounded-2xl bg-white shadow-sm hover:shadow-lg transition-all duration-300 space-y-5">
      <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-blue-500 to-purple-500 rounded-l-2xl"></div>
      
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl flex items-center justify-center ring-2 ring-blue-100">
              <span className="text-blue-600 font-bold text-lg">{index + 1}</span>
            </div>
          </div>
          <div>
            <h4 className="font-bold text-gray-900 text-lg">Expérience {index + 1}</h4>
            <p className="text-sm text-gray-500">Remplissez les informations détaillées</p>
          </div>
        </div>
        
        <div className="flex items-center gap-1 bg-gray-50 rounded-lg p-1">
          {onMoveUp && canMoveUp && (
            <button
              type="button"
              onClick={() => onMoveUp(index)}
              className="p-2 hover:bg-white rounded-md transition-all duration-200 hover:shadow-sm"
              disabled={isSubmitting}
            >
              <ArrowUp size={18} className="text-gray-500 hover:text-blue-600" />
            </button>
          )}
          
          {onMoveDown && canMoveDown && (
            <button
              type="button"
              onClick={() => onMoveDown(index)}
              className="p-2 hover:bg-white rounded-md transition-all duration-200 hover:shadow-sm"
              disabled={isSubmitting}
            >
              <ArrowDown size={18} className="text-gray-500 hover:text-blue-600" />
            </button>
          )}
          
          <button
            type="button"
            onClick={() => onRemove(index)}
            className="p-2 hover:bg-red-50 rounded-md transition-all duration-200 hover:shadow-sm ml-1"
            disabled={isSubmitting}
          >
            <Trash2 size={18} className="text-gray-500 hover:text-red-600" />
          </button>
        </div>
      </div>

      <div className="space-y-6">
        {/* Titre */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
            <div className="w-5 h-5 bg-blue-100 rounded flex items-center justify-center">
              <FileEdit size={12} className="text-blue-600" />
            </div>
            Titre du poste *
          </label>
          <div className="relative">
            <input
              type="text"
              value={data.titre}
              onChange={(e) => onChange(index, 'titre', e.target.value)}
              className={`w-full px-4 py-3 pl-11 border rounded-xl focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 outline-none transition-all duration-200 ${
                rowErrors.titre ? 'border-red-300' : 'border-gray-200'
              }`}
              placeholder="Ex: Développeur Full Stack"
              maxLength={200}
              disabled={isSubmitting}
            />
            <Briefcase size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          </div>
          {rowErrors.titre && (
            <p className="text-red-500 text-sm mt-2 flex items-center gap-2">
              <XCircle size={14} />
              {rowErrors.titre}
            </p>
          )}
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
            <div className="w-5 h-5 bg-green-100 rounded flex items-center justify-center">
              <FileText size={12} className="text-green-600" />
            </div>
            Description *
          </label>
          <textarea
            value={data.description}
            onChange={(e) => onChange(index, 'description', e.target.value)}
            rows={3}
            className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 outline-none transition-all duration-200 ${
              rowErrors.description ? 'border-red-300' : 'border-gray-200'
            }`}
            placeholder="Décrivez vos responsabilités et réalisations..."
            disabled={isSubmitting}
          />
          {rowErrors.description && (
            <p className="text-red-500 text-sm mt-2 flex items-center gap-2">
              <XCircle size={14} />
              {rowErrors.description}
            </p>
          )}
        </div>

        {/* Dates */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
              <div className="w-5 h-5 bg-purple-100 rounded flex items-center justify-center">
                <Calendar size={12} className="text-purple-600" />
              </div>
              Date de début *
            </label>
            <div className="relative">
              <input
                type="date"
                value={data.date_debut}
                onChange={(e) => onChange(index, 'date_debut', e.target.value)}
                max={new Date().toISOString().split('T')[0]}
                className={`w-full px-4 py-3 pl-11 border rounded-xl focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 outline-none transition-all duration-200 ${
                  rowErrors.date_debut ? 'border-red-300' : 'border-gray-200'
                }`}
                disabled={isSubmitting}
              />
              <Calendar size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            </div>
            {rowErrors.date_debut && (
              <p className="text-red-500 text-sm mt-2 flex items-center gap-2">
                <XCircle size={14} />
                {rowErrors.date_debut}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
              <div className="w-5 h-5 bg-orange-100 rounded flex items-center justify-center">
                <Clock size={12} className="text-orange-600" />
              </div>
              Date de fin {!data.current && '*'}
            </label>
            <div className="relative">
              <input
                type="date"
                value={data.date_fin}
                onChange={(e) => onChange(index, 'date_fin', e.target.value)}
                min={data.date_debut || undefined}
                max={new Date().toISOString().split('T')[0]}
                disabled={data.current || isSubmitting}
                className={`w-full px-4 py-3 pl-11 border rounded-xl focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 outline-none transition-all duration-200 ${
                  rowErrors.date_fin ? 'border-red-300' : 'border-gray-200'
                } ${data.current ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : ''}`}
              />
              <Calendar size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            </div>
            {rowErrors.date_fin && (
              <p className="text-red-500 text-sm mt-2 flex items-center gap-2">
                <XCircle size={14} />
                {rowErrors.date_fin}
              </p>
            )}
          </div>
        </div>

        {/* Checkbox "Je travaille toujours ici" */}
        <div className="flex items-center gap-3 p-3 bg-blue-50/50 rounded-xl">
          <div className="relative flex items-center">
            <input
              type="checkbox"
              id={`current_${index}`}
              checked={data.current}
              onChange={handleCurrentChange}
              className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-indigo-500/50"
              disabled={isSubmitting}
            />
          </div>
          <label htmlFor={`current_${index}`} className="text-sm text-gray-700 font-medium cursor-pointer">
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
  const navigate = useNavigate();
  const [showPDFViewer, setShowPDFViewer] = useState(false);
  const [pdfLoading, setPdfLoading] = useState(false);

  const [showStageForm, setShowStageForm] = useState(false);
  const [stageFormData, setStageFormData] = useState({
    entreprise_nom: '',
    responsable_nom: '',
    contact: '',
    sujet_stage: '',
    remunere: false,
    commentaire: ''
  });
  const [stageFormErrors, setStageFormErrors] = useState<Record<string, string>>({});
  
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string>('');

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
    setPhotoFile(null);
    setPhotoPreview('');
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
      formData.append('description_generale', editedStudent.description_generale);
      
      if (photoFile) {
        formData.append('photo', photoFile);
      } else if (editedStudent.photo && typeof editedStudent.photo === 'string') {
        formData.append('photo_url', editedStudent.photo);
      }
      
      if (cvFile) {
        formData.append('cv', cvFile);
      }
      
      const res = await apiService.handelUpdte(formData);
      
      setStudent(res);
      setEditedStudent(res);
      setCvFile(null);
      setPhotoFile(null);
      setPhotoPreview('');
      setIsEditing(false);
      alert('Profil mis à jour avec succès !');
    } catch (err) {
      console.error('Erreur lors de la mise à jour:', err);
      alert('Erreur lors de la mise à jour du profil');
    } finally {
      setIsLoading(false);
    }
  };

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
      
      const experiencesToSubmit = experiences.map(exp => ({
        titre: exp.titre.trim(),
        description: exp.description.trim(),
        date_debut: exp.date_debut,
        date_fin: exp.current ? null : exp.date_fin,
        current: exp.current
      }));

      const response = await apiService.addExperiences(experiencesToSubmit);
      
      await new Promise(resolve => setTimeout(resolve, 1000));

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
      await apiService.deleteExperience(id);
      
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

  const loadProfile = async () => {
    try {
      setIsLoading(true);
      const res = await apiService.handelProfil();
      console.log('Données du profil chargé :', res);
      
      setStudent(res);
      setEditedStudent(res);
      
      if (res.photo && typeof res.photo === 'string') {
        setPhotoPreview(res.photo);
      }
    } catch (err) {
      console.error('Erreur lors du chargement du profil:', err);
    } 
    finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadProfile();
  }, []);

  const handelVoirProfileDetails = (share_token:string): void => {
    navigate(`/partage-profil/${share_token}`)
  };

  if (!student || !editedStudent) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-indigo-50/30">
        <div className="text-center">
          <div className="relative">
            <div className="w-24 h-24 border-4 border-indigo-100 rounded-full"></div>
            <div className="w-24 h-24 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin absolute top-0 left-0"></div>
          </div>
          <p className="text-slate-700 text-lg font-semibold mt-6">Préparation de votre espace...</p>
          <p className="text-slate-400 text-sm mt-2">Chargement de votre profil</p>
        </div>
      </div>
    );
  }

  const cvUrl = getCVUrl(student.cv || '');
  const fileName = getFileNameFromPath(student.cv || '');
  
  const getPhotoSrc = () => {
    if (isEditing && photoPreview) {
      return photoPreview;
    }
    if (isEditing && photoFile) {
      return URL.createObjectURL(photoFile);
    }
    if (editedStudent.photo && typeof editedStudent.photo === 'string') {
      return editedStudent.photo;
    }
    return "/avatar_etudiant.png";
  };

  const validateStageForm = (): boolean => {
    const errors: Record<string, string> = {};
    
    if (!stageFormData.entreprise_nom.trim()) {
      errors.entreprise_nom = 'Le nom de l\'entreprise est requis';
    }
    
    if (!stageFormData.responsable_nom.trim()) {
      errors.responsable_nom = 'Le nom du responsable est requis';
    }
    
    if (!stageFormData.contact.trim()) {
      errors.contact = 'Le contact est requis';
    }
    
    if (!stageFormData.sujet_stage.trim()) {
      errors.sujet_stage = 'Le sujet du stage est requis';
    }
    
    setStageFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleInformAdminStage = async () => {
    if (!validateStageForm()) {
      return;
    }

    try {
      setIsLoading(true);
      const payload = {
        etudiantId: student.idEtdData,
        entreprise: stageFormData.entreprise_nom,
        nom_responsable_entrprise:stageFormData.responsable_nom,
        contact: stageFormData.contact,
        sujet_stage: stageFormData.sujet_stage,
        commentaire: stageFormData.commentaire || '',
        remunerer:stageFormData.remunere
      };

      await apiService.addStudentsToSatge(payload);
      
      alert('Votre stage a été déclaré avec succès. L\'administration sera informée.');
      
      setStageFormData({
        entreprise_nom: '',
        responsable_nom: '',
        contact: '',
        sujet_stage: '',
        remunere: false,
        commentaire: ''
      });
      setStageFormErrors({});
      setShowStageForm(false);
      
      await loadProfile();

    } catch (error: any) {
      console.error(error);
      alert(
        error?.response?.data?.error ||
        "Une erreur est survenue lors de la déclaration du stage."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white pb-20 pt-6 px-4 md:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500">
        {/* Stage Declaration Card */}
        {!student.has_stage && (
          <Card 
            className="relative overflow-hidden border-0 shadow-xl bg-gradient-to-r from-indigo-600/10 to-purple-600/10 backdrop-blur-sm"
            title={
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-xl flex items-center justify-center">
                  <Briefcase className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-900">📋 Déclarer un stage trouvé</h2>
                  <p className="text-sm text-slate-600">Informez l'administration de votre stage</p>
                </div>
              </div>
            }
          >
            <div className="space-y-6">
              {!showStageForm ? (
           <div className="text-center py-8">
  {/* Icône dans un carré lumineux */}
  <div className="w-20 h-20 bg-gradient-to-br from-indigo-100 to-indigo-50 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
    <Award className="w-10 h-10 text-indigo-600" />
  </div>

  {/* Titre */}
  <h3 className="text-2xl font-bold text-gray-900 mb-6">
    Vous avez trouvé un stage ?
  </h3>

  {/* Bouton centré */}
  <Button
    onClick={() => setShowStageForm(true)}
    variant="primary"
    className="px-10 py-4 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-shadow bg-gradient-to-r from-indigo-500 to-indigo-600 text-white mx-auto block"
  >
    <Plus size={22} className="mr-3" /> Déclarer mon stage
  </Button>
</div>


              ) : (
                <div className="space-y-8">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-xl font-bold text-slate-900">Informations du stage</h3>
                      <p className="text-sm text-slate-500 mt-1">Remplissez tous les champs obligatoires *</p>
                    </div>
                    <button
                      onClick={() => {
                        setShowStageForm(false);
                        setStageFormData({
                          entreprise_nom: '',
                          responsable_nom: '',
                          contact: '',
                          sujet_stage: '',
                          remunere: false,
                          commentaire: ''
                        });
                        setStageFormErrors({});
                      }}
                      className="p-2 hover:bg-slate-100 rounded-xl transition-colors"
                    >
                      <X size={22} className="text-slate-500" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2">
                        <Building size={16} className="text-indigo-600" />
                        Nom de l'entreprise *
                      </label>
                      <input
                        type="text"
                        value={stageFormData.entreprise_nom}
                        onChange={(e) => {
                          setStageFormData({...stageFormData, entreprise_nom: e.target.value});
                          if (stageFormErrors.entreprise_nom) {
                            setStageFormErrors({...stageFormErrors, entreprise_nom: ''});
                          }
                        }}
                        placeholder="Ex: SUPNUM, Orange..."
                        className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 outline-none transition-all duration-200"
                        disabled={isLoading}
                      />
                      {stageFormErrors.entreprise_nom && (
                        <p className="text-red-500 text-sm mt-2 flex items-center gap-2">
                          <XCircle size={14} />
                          {stageFormErrors.entreprise_nom}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2">
                        <User size={16} className="text-emerald-600" />
                        Nom du responsable *
                      </label>
                      <input
                        type="text"
                        value={stageFormData.responsable_nom}
                        onChange={(e) => {
                          setStageFormData({...stageFormData, responsable_nom: e.target.value});
                          if (stageFormErrors.responsable_nom) {
                            setStageFormErrors({...stageFormErrors, responsable_nom: ''});
                          }
                        }}
                        placeholder="Ex: M. Dupont"
                        className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 outline-none transition-all duration-200"
                        disabled={isLoading}
                      />
                      {stageFormErrors.responsable_nom && (
                        <p className="text-red-500 text-sm mt-2 flex items-center gap-2">
                          <XCircle size={14} />
                          {stageFormErrors.responsable_nom}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2">
                        <Phone size={16} className="text-purple-600" />
                        Contact (Email ou Téléphone) *
                      </label>
                      <input
                        type="text"
                        value={stageFormData.contact}
                        onChange={(e) => {
                          setStageFormData({...stageFormData, contact: e.target.value});
                          if (stageFormErrors.contact) {
                            setStageFormErrors({...stageFormErrors, contact: ''});
                          }
                        }}
                        placeholder="contact@entreprise.com ou +222 XX XX XX XX"
                        className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 outline-none transition-all duration-200"
                        disabled={isLoading}
                      />
                      {stageFormErrors.contact && (
                        <p className="text-red-500 text-sm mt-2 flex items-center gap-2">
                          <XCircle size={14} />
                          {stageFormErrors.contact}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center gap-3 p-3 bg-indigo-50/50 rounded-xl">
                      <input
                        type="checkbox"
                        id="remunere"
                        checked={stageFormData.remunere}
                        onChange={(e) => setStageFormData({...stageFormData, remunere: e.target.checked})}
                        className="w-5 h-5 text-indigo-600 border-slate-300 rounded focus:ring-2 focus:ring-indigo-500/50"
                        disabled={isLoading}
                      />
                      <label htmlFor="remunere" className="text-sm text-slate-700 font-medium cursor-pointer">
                        Stage rémunéré
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2">
                      <FileText size={16} className="text-orange-600" />
                      Sujet du stage *
                    </label>
                    <textarea
                      value={stageFormData.sujet_stage}
                      onChange={(e) => {
                        setStageFormData({...stageFormData, sujet_stage: e.target.value});
                        if (stageFormErrors.sujet_stage) {
                          setStageFormErrors({...stageFormErrors, sujet_stage: ''});
                        }
                      }}
                      placeholder="Ex: Développement d'une application web..."
                      rows={3}
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 outline-none transition-all duration-200"
                      disabled={isLoading}
                    />
                    {stageFormErrors.sujet_stage && (
                      <p className="text-red-500 text-sm mt-2 flex items-center gap-2">
                        <XCircle size={14} />
                        {stageFormErrors.sujet_stage}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2">
                      <span className="w-5 h-5 bg-slate-100 rounded flex items-center justify-center">
                        <Edit2 size={12} className="text-slate-600" />
                      </span>
                      Commentaire (optionnel)
                    </label>
                    <textarea
                      value={stageFormData.commentaire}
                      onChange={(e) => setStageFormData({...stageFormData, commentaire: e.target.value})}
                      placeholder="Informations complémentaires..."
                      rows={2}
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 outline-none transition-all duration-200"
                      disabled={isLoading}
                    />
                  </div>

                  <div className="flex gap-4 pt-6 border-t border-slate-200">
                    <Button
                      onClick={handleInformAdminStage}
                      variant="primary"
                      disabled={isLoading}
                      className="flex-1 py-4 text-lg font-semibold rounded-xl"
                    >
                      {isLoading ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-3"></div>
                          Envoi en cours...
                        </>
                      ) : (
                        <>
                          <Check size={22} className="mr-3" /> Déclarer le stage
                        </>
                      )}
                    </Button>
                    <Button
                      onClick={() => {
                        setShowStageForm(false);
                        setStageFormData({
                          entreprise_nom: '',
                          responsable_nom: '',
                          contact: '',
                          sujet_stage: '',
                          remunere: false,
                          commentaire: ''
                        });
                        setStageFormErrors({});
                      }}
                      variant="outline"
                      disabled={isLoading}
                      className="py-4 rounded-xl"
                    >
                      <X size={20} className="mr-2" /> Annuler
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </Card>
        )}

        {/* Header Section */}
{/* <div className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-800 to-slate-900 p-8 md:p-10 rounded-3xl shadow-2xl">

          <div className="absolute inset-0 opacity-5" style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }}></div>
          
          <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-8">
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500"></div>
                <div className="relative w-32 h-32 rounded-2xl ring-4 ring-white/10 overflow-hidden shadow-2xl group-hover:ring-white/20 transition-all duration-300">
                  <img
                    src={getPhotoSrc()}
                    alt="Avatar"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 to-transparent"></div>
                </div>
                
                {isEditing && (
                  <label className="absolute -bottom-3 -right-3 bg-gradient-to-r from-indigo-500 to-indigo-600 p-3 rounded-full shadow-2xl cursor-pointer hover:scale-110 transition-all duration-200 ring-2 ring-white">
                    <Upload size={22} className="text-white" />
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        setPhotoFile(file);
                        const reader = new FileReader();
                        reader.onload = () => {
                          setPhotoPreview(reader.result as string);
                        };
                        reader.readAsDataURL(file);
                      }}
                    />
                  </label>
                )}
              </div>

              <div className="text-center sm:text-left">
                <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-4">
                  <Star size={16} className="text-yellow-400" />
                  <span className="text-sm font-medium text-white">Profil étudiant</span>
                </div>
                <h1 className="text-4xl md:text-5xl font-black text-white mb-3 leading-tight">
                  Bonjour, <span className="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">{student.prenom}</span> 👋
                </h1>
                <p className="text-white/80 text-lg md:text-xl mb-6 max-w-2xl">
                  Votre carrière commence ici. Prêt à impressionner les recruteurs ?
                </p>
                <div className="flex flex-wrap gap-3 justify-center sm:justify-start">
                  <button
                    onClick={() => handelVoirProfileDetails(student.share_token)}
                    className="inline-flex items-center gap-3 px-6 py-3 bg-white/10 backdrop-blur-sm text-white rounded-xl hover:bg-white/20 transition-all duration-200 text-sm font-semibold border border-white/20 hover:border-white/40"
                  >
                    <Eye size={18} /> Voir profil partagé
                  </button>
                  {student.has_stage && (
                    <button
                      onClick={() => navigate('/etudiant/stages')}
                      className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-yellow-500 to-orange-500 text-slate-900 rounded-xl hover:from-yellow-400 hover:to-orange-400 transition-all duration-200 text-sm font-semibold shadow-lg"
                    >
                      <Briefcase size={18} /> Voir le stage
                    </button>
                  )}
                </div>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              {!isEditing ? (
                <Button 
                  onClick={() => setIsEditing(true)} 
                  variant="primary" 
                  className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 shadow-xl px-8 py-4 text-lg font-semibold rounded-xl"
                >
                  <Edit2 size={22} className="mr-3" /> Modifier le profil
                </Button>
              ) : (
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button 
                    onClick={handleUpdateProfile} 
                    variant="secondary" 
                    disabled={isLoading} 
                    className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 shadow-xl px-8 py-4 text-lg font-semibold rounded-xl"
                  >
                    {isLoading ? (
                      <>
                        <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin mr-3"></div>
                        Sauvegarde...
                      </>
                    ) : (
                      <>
                        <Save size={22} className="mr-3" /> Sauvegarder
                      </>
                    )}
                  </Button>
                  <Button 
                    onClick={handleCancel} 
                    variant="outline" 
                    className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20 px-8 py-4 text-lg font-semibold rounded-xl"
                  >
                    <X size={22} className="mr-3" /> Annuler
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div> */}

<div className="relative overflow-hidden bg-white p-8 md:p-10 rounded-3xl shadow-2xl">

  {/* Pattern subtil gris clair */}
  <div className="absolute inset-0 opacity-10" style={{
    backgroundImage: `radial-gradient(circle at 1px 1px, rgba(0,0,0,0.05) 1px, transparent 0)`,
    backgroundSize: '40px 40px'
  }}></div>

  <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-8">
    <div className="flex flex-col sm:flex-row items-center sm:items-start gap-8">

      {/* Avatar avec glow subtil gris */}
      <div className="relative group">
        <div className="absolute inset-0 bg-gradient-to-r from-gray-200/50 to-gray-300/50 rounded-2xl blur-lg group-hover:blur-xl transition-all duration-500"></div>
        <div className="relative w-32 h-32 rounded-2xl ring-2 ring-gray-200 overflow-hidden shadow-2xl group-hover:ring-gray-300 transition-all duration-300">
          <img
            src={getPhotoSrc()}
            alt="Avatar"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-white/20 to-transparent"></div>
        </div>

        {isEditing && (
          <label className="absolute -bottom-3 -right-3 bg-gradient-to-r from-blue-400 to-blue-500 p-3 rounded-full shadow-2xl cursor-pointer hover:scale-110 transition-all duration-200 ring-2 ring-white">
            <Upload size={22} className="text-white" />
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                setPhotoFile(file);
                const reader = new FileReader();
                reader.onload = () => {
                  setPhotoPreview(reader.result as string);
                };
                reader.readAsDataURL(file);
              }}
            />
          </label>
        )}
      </div>

      {/* Texte */}
      <div className="text-center sm:text-left">
        <div className="inline-flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-full mb-4">
          <Star size={16} className="text-yellow-400" />
          <span className="text-sm font-medium text-gray-900">Profil étudiant</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-3 leading-tight">
          Bonjour, <span className="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">{student.prenom}</span> 👋
        </h1>
        <p className="text-gray-700 text-lg md:text-xl mb-6 max-w-2xl">
          Votre carrière commence ici. Prêt à impressionner les recruteurs ?
        </p>
        <div className="flex flex-wrap gap-3 justify-center sm:justify-start">
          <button
            onClick={() => handelVoirProfileDetails(student.share_token)}
            className="inline-flex items-center gap-3 px-6 py-3 bg-gray-100 text-gray-900 rounded-xl hover:bg-gray-200 transition-all duration-200 text-sm font-semibold border border-gray-200 hover:border-gray-300"
          >
            <Eye size={18} /> Voir profil partagé
          </button>
          {student.has_stage && (
            <button
              onClick={() => navigate('/etudiant/stages')}
              className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-yellow-400 to-orange-400 text-gray-900 rounded-xl hover:from-yellow-300 hover:to-orange-300 transition-all duration-200 text-sm font-semibold shadow-lg"
            >
              <Briefcase size={18} /> Voir le stage
            </button>
          )}
        </div>
      </div>
    </div>

    {/* Boutons édition */}
    <div className="flex flex-col sm:flex-row gap-3 justify-center">
      {!isEditing ? (
        <Button 
          onClick={() => setIsEditing(true)} 
          variant="primary" 
          className="bg-gradient-to-r from-blue-400 to-indigo-500 hover:from-blue-500 hover:to-indigo-600 shadow-xl px-8 py-4 text-lg font-semibold rounded-xl text-white"
        >
          <Edit2 size={22} className="mr-3" /> Modifier le profil
        </Button>
      ) : (
        <div className="flex flex-col sm:flex-row gap-3">
          <Button 
            onClick={handleUpdateProfile} 
            variant="secondary" 
            disabled={isLoading} 
            className="bg-gradient-to-r from-green-400 to-teal-500 hover:from-green-500 hover:to-teal-600 shadow-xl px-8 py-4 text-lg font-semibold rounded-xl text-white"
          >
            {isLoading ? (
              <>
                <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin mr-3"></div>
                Sauvegarde...
              </>
            ) : (
              <>
                <Save size={22} className="mr-3" /> Sauvegarder
              </>
            )}
          </Button>
          <Button 
            onClick={handleCancel} 
            variant="outline" 
            className="bg-gray-100 border-gray-200 text-gray-900 hover:bg-gray-200 px-8 py-4 text-lg font-semibold rounded-xl"
          >
            <X size={22} className="mr-3" /> Annuler
          </Button>
        </div>
      )}
    </div>
  </div>
</div>



        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Info Columns */}
          <div className="lg:col-span-2 space-y-8">
            {/* Biography & Personal Info */}
            <Card 
              title={
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-indigo-100 to-indigo-50 rounded-xl flex items-center justify-center">
                    <User className="w-5 h-5 text-indigo-600" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-slate-900">Informations personnelles</h2>
                    <p className="text-sm text-slate-500">Vos coordonnées et informations de base</p>
                  </div>
                </div>
              }
              className="hover:shadow-lg transition-all duration-300"
            >
              <div className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <label className="block text-sm font-semibold text-slate-700 flex items-center gap-2">
                      <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center">
                        <User size={16} className="text-indigo-600" />
                      </div>
                      Prénom
                    </label>
                    <input
                      value={isEditing ? editedStudent.prenom : student.prenom}
                      onChange={(e) => setEditedStudent({...editedStudent, prenom: e.target.value})}
                      disabled={!isEditing || isLoading}
                      placeholder="Votre prénom"
                      className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 outline-none transition-all duration-200"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="block text-sm font-semibold text-slate-700 flex items-center gap-2">
                      <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center">
                        <User size={16} className="text-indigo-600" />
                      </div>
                      Nom
                    </label>
                    <input
                      value={isEditing ? editedStudent.nom : student.nom}
                      onChange={(e) => setEditedStudent({...editedStudent, nom: e.target.value})}
                      disabled={!isEditing || isLoading}
                      placeholder="Votre nom"
                      className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 outline-none transition-all duration-200"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="block text-sm font-semibold text-slate-700 flex items-center gap-2">
                      <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                        <Mail size={16} className="text-red-600" />
                      </div>
                      Email
                    </label>
                    <input
                      type="email"
                      value={isEditing ? editedStudent.email : student.email}
                      onChange={(e) => setEditedStudent({...editedStudent, email: e.target.value})}
                      disabled={!isEditing || isLoading}
                      placeholder="votre.email@exemple.com"
                      className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 outline-none transition-all duration-200"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="block text-sm font-semibold text-slate-700 flex items-center gap-2">
                      <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                        <GraduationCap size={16} className="text-purple-600" />
                      </div>
                      Niveau d'études
                    </label>
                    <input
                      value={isEditing ? editedStudent.niveau : student.niveau}
                      onChange={(e) => setEditedStudent({...editedStudent, niveau: e.target.value})}
                      disabled={!isEditing || isLoading}
                      placeholder="L1, L2 ou L3"
                      className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 outline-none transition-all duration-200"
                    />
                  </div>
                </div>
              </div>
            </Card>

            {/* Skills Section */}
            <Card 
              title={
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-100 to-purple-50 rounded-xl flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-slate-900">Compétences Techniques</h2>
                    <p className="text-sm text-slate-500">Vos compétences et expertises clés</p>
                  </div>
                </div>
              }
              className="hover:shadow-lg transition-all duration-300"
            >
              <div className="space-y-6">
                <div className="flex flex-wrap gap-3 min-h-[60px] p-1">
                  {(isEditing ? editedStudent : student).competences.length > 0 ? (
                    (isEditing ? editedStudent : student).competences.map((comp, idx) => (
                      <div 
                        key={idx} 
                        className="group relative flex items-center gap-2 bg-gradient-to-r from-purple-50 to-indigo-50 border border-purple-100 px-4 py-3 rounded-xl transition-all duration-200 hover:border-purple-300 hover:shadow-lg hover:-translate-y-0.5"
                      >
                        <div className="w-6 h-6 bg-gradient-to-br from-purple-500 to-indigo-500 rounded flex items-center justify-center">
                          <Sparkles size={12} className="text-white" />
                        </div>
                        <span className="text-purple-900 font-semibold text-sm">{comp}</span>
                        {isEditing && (
                          <button 
                            onClick={() => handleRemoveCompetence(comp)} 
                            className="ml-2 text-slate-400 hover:text-red-500 transition-colors hover:bg-red-50 p-1 rounded-lg"
                          >
                            <X size={16} />
                          </button>
                        )}
                      </div>
                    ))
                  ) : (
                    <div className="w-full text-center py-6 border-2 border-dashed border-slate-300 rounded-2xl bg-gradient-to-b from-slate-50 to-white">
                      <Sparkles className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                      <p className="text-slate-400 font-medium">Aucune compétence ajoutée</p>
                      <p className="text-slate-400 text-sm mt-1">Commencez par ajouter vos compétences</p>
                    </div>
                  )}
                </div>

                {isEditing && (
                  <div className="flex gap-3 pt-6 border-t border-slate-200">
                    <div className="flex-1 relative">
                      <input 
                        type="text"
                        placeholder="Ex: React, Python, Docker, Marketing Digital..."
                        className="w-full px-4 py-3 pl-11 border-2 border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 outline-none transition-all duration-200"
                        value={newCompetence}
                        onChange={(e) => setNewCompetence(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleAddCompetence()}
                      />
                      <Plus size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
                    </div>
                    <Button 
                      onClick={() => handleAddCompetence()} 
                      variant="primary" 
                      className="px-6 py-3 rounded-xl"
                    >
                      Ajouter
                    </Button>
                  </div>
                )}
              </div>
            </Card>

            {/* Personal Description Section */}
            <Card 
              title={
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-emerald-100 to-emerald-50 rounded-xl flex items-center justify-center">
                    <Quote className="w-5 h-5 text-emerald-600" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-slate-900">Description personnelle</h2>
                    <p className="text-sm text-slate-500">Parlez de vous et de vos objectifs</p>
                  </div>
                </div>
              }
              className="hover:shadow-lg transition-all duration-300"
            >
              <div className="space-y-4">
                <div className="relative">
                  <textarea
                    rows={5}
                    placeholder="Parlez-nous de vous, de vos passions, de vos objectifs professionnels..."
                    className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 outline-none transition-all duration-200 resize-none"
                    value={isEditing ? editedStudent.description_generale || '' : student.description_generale || ''}
                    onChange={(e) => setEditedStudent({...editedStudent, description_generale: e.target.value})}
                    disabled={!isEditing}
                  />
                  <div className="absolute bottom-3 right-3">
                    <Edit2 size={16} className="text-slate-400" />
                  </div>
                </div>
                <p className="text-xs text-slate-500">
                  Cette description sera visible par les recruteurs sur votre profil public.
                </p>
              </div>
            </Card>
          </div>

          {/* Sidebar Area */}
          <div className="space-y-8">
            {/* CV Management */}
            <Card 
              title={
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-red-100 to-red-50 rounded-xl flex items-center justify-center">
                    <FileText className="w-5 h-5 text-red-600" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-slate-900">Mon CV</h2>
                    <p className="text-sm text-slate-500">Gérez votre curriculum vitae</p>
                  </div>
                </div>
              }
              className="border border-slate-200"
            >
              <div className="space-y-5">
                {student.cv ? (
                  <div className="p-5 rounded-xl bg-gradient-to-br from-slate-50 to-white border-2 border-slate-100 shadow-sm">
                    <div className="flex items-center gap-4 mb-5">
                      <div className="w-14 h-14 bg-gradient-to-br from-red-100 to-red-50 text-red-600 rounded-xl flex items-center justify-center shadow-sm">
                        <FileText size={28} />
                      </div>
                      <div className="overflow-hidden flex-1">
                        <p className="font-bold text-slate-900 text-sm truncate">{fileName}</p>
                        <p className="text-xs text-slate-500 mt-1">Document PDF</p>
                      </div>
                    </div>
                    <div className="flex flex-col gap-3">
                      <Button 
                        onClick={handleDownloadCV} 
                        variant="primary"
                        className="w-full py-3 rounded-xl"
                      >
                        <Download size={20} className="mr-3" /> Télécharger le CV
                      </Button>
                      {isEditing && (
                        <label className="w-full">
                          <input type="file" accept=".pdf" className="hidden" onChange={handleFileUpload} />
                          <div className="w-full py-3 bg-white border-2 border-dashed border-slate-300 rounded-xl text-slate-600 text-sm font-semibold text-center cursor-pointer hover:bg-slate-50 hover:border-indigo-400 transition-all duration-200">
                            <Upload size={18} className="mr-2 inline" /> Remplacer le CV
                          </div>
                        </label>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-10 border-2 border-dashed border-slate-300 rounded-2xl bg-gradient-to-b from-slate-50 to-white">
                    <div className="w-16 h-16 bg-gradient-to-br from-slate-100 to-slate-50 rounded-xl flex items-center justify-center mx-auto mb-4">
                      <FileText className="w-8 h-8 text-slate-400" />
                    </div>
                    <h4 className="font-bold text-slate-700 mb-2">Aucun CV téléchargé</h4>
                    <p className="text-sm text-slate-500 px-4 mb-6">
                      Importez votre CV pour augmenter vos chances de recrutement
                    </p>
                    {isEditing && (
                      <label className="inline-block">
                        <input type="file" accept=".pdf" className="hidden" onChange={handleFileUpload} />
                        <span className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-600 to-indigo-500 text-white rounded-xl text-sm font-semibold cursor-pointer shadow-md hover:shadow-lg transition-shadow">
                          <Upload size={18} /> Choisir un fichier
                        </span>
                      </label>
                    )}
                  </div>
                )}
              </div>
            </Card>
          </div>
        </div>

        {/* Experiences Section */}
        <Card 
          title={
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-100 to-orange-50 rounded-xl flex items-center justify-center">
                <Briefcase className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-900">Expériences Professionnelles</h2>
                <p className="text-sm text-slate-500">Votre parcours professionnel</p>
              </div>
            </div>
          }
          className="border border-slate-200"
        >
          <div className="space-y-8">
            {/* Liste des expériences existantes */}
            <div className="space-y-6">
              {student.experiences.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 border-2 border-dashed border-slate-300 rounded-2xl bg-gradient-to-b from-slate-50 to-white text-center">
                  <div className="w-20 h-20 bg-gradient-to-br from-slate-100 to-slate-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Briefcase className="w-10 h-10 text-slate-400" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-700 mb-2">Aucune expérience ajoutée</h3>
                  <p className="text-sm text-slate-500 mb-6 max-w-md">
                    Commencez par ajouter vos expériences professionnelles pour enrichir votre profil
                  </p>
                  <Button 
                    onClick={() => setShowExperienceForm(true)} 
                    variant="primary"
                    className="px-8 py-3 rounded-xl"
                  >
                    <Plus size={20} className="mr-3" /> Ajouter des expériences
                  </Button>
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {student.experiences.map((experience) => (
                    <div 
                      key={experience.id} 
                      className="group relative p-6 border-2 border-slate-100 rounded-2xl hover:border-indigo-200 hover:shadow-xl transition-all duration-300 bg-white"
                    >
                      <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-indigo-500 to-purple-500 rounded-l-2xl"></div>
                      
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex-1">
                          <div className="flex items-start gap-4 mb-4">
                            <div className="w-12 h-12 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-xl flex items-center justify-center flex-shrink-0">
                              <Briefcase size={22} className="text-indigo-600" />
                            </div>
                            <div>
                              <h4 className="font-bold text-slate-900 text-lg">{experience.titre}</h4>
                              <div className="flex items-center gap-2 mt-2 flex-wrap">
                                <Badge >
                                  {formatDate(experience.date_debut)} - {experience.current ? 'Présent' : formatDate(experience.date_fin!)}
                                </Badge>
                                <span className="text-sm text-slate-500">
                                  • {getDuration(experience.date_debut, experience.date_fin)}
                                </span>
                                {experience.current && (
                                  <Badge >
                                    Actuel
                                  </Badge>
                                )}
                              </div>
                            </div>
                          </div>
                          <p className="text-slate-600 mt-4 leading-relaxed">{experience.description}</p>
                        </div>
                        
                        {isEditing && !showExperienceForm && (
                          <div className="flex gap-1 ml-2 bg-slate-50 rounded-lg p-1">
                            <button
                              onClick={() => handleEditExperience(experience)}
                              className="p-2 hover:bg-white rounded-md text-slate-600 hover:text-indigo-600 transition-colors"
                              title="Modifier"
                            >
                              <Edit2 size={18} />
                            </button>
                            <button
                              onClick={() => handleDeleteExperience(experience.id)}
                              className="p-2 hover:bg-white rounded-md text-slate-600 hover:text-red-600 transition-colors"
                              title="Supprimer"
                            >
                              <Trash2 size={18} />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Bouton pour ajouter des expériences */}
            {student.experiences.length > 0 && (
              <div className="pt-6 border-t border-slate-200">
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button 
                    onClick={() => setShowExperienceForm(true)} 
                    variant="primary"
                    className="flex-1 py-3 rounded-xl"
                  >
                    <Plus size={20} className="mr-3" /> Ajouter plus d'expériences
                  </Button>
                  <Button 
                    onClick={() => navigate('/experiences')} 
                    variant="outline"
                    className="py-3 rounded-xl"
                  >
                    <ExternalLink size={20} className="mr-3" /> Voir toutes
                  </Button>
                </div>
              </div>
            )}

            {/* Formulaire pour ajouter plusieurs expériences à la fois */}
            {showExperienceForm && (
              <div className="bg-gradient-to-b from-white to-slate-50 border-2 border-slate-200 rounded-2xl p-6 md:p-8 space-y-8">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-2">Ajouter des expériences</h3>
                    <p className="text-slate-600">Remplissez un ou plusieurs formulaires ci-dessous</p>
                  </div>
                  <div className="flex gap-3">
                    <Button 
                      onClick={handleAddExperienceRow} 
                      variant="outline"
                      className="px-4 py-2 rounded-xl"
                      disabled={isSubmittingExperiences}
                    >
                      <Plus size={18} className="mr-2" /> Ajouter une ligne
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
                      variant="ghost"
                      disabled={isSubmittingExperiences}
                      className="rounded-xl"
                    >
                      <X size={20} />
                    </Button>
                  </div>
                </div>

                <div className="space-y-6">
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

                <div className="flex flex-col sm:flex-row gap-4 pt-8 border-t border-slate-200">
                  <Button 
                    onClick={handleSubmitExperiences} 
                    variant="primary"
                    className="flex-1 py-4 text-lg rounded-xl"
                    disabled={isSubmittingExperiences}
                  >
                    {isSubmittingExperiences ? (
                      <>
                        <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin mr-3"></div>
                        Ajout en cours...
                      </>
                    ) : (
                      <>
                        <Check size={22} className="mr-3" />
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
                    className="py-4 rounded-xl"
                  >
                    <X size={20} className="mr-2" />
                    Annuler
                  </Button>
                </div>

                <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded-xl p-4">
                  <p className="text-sm text-indigo-800 flex items-center gap-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-indigo-100 to-indigo-200 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Sparkles size={16} className="text-indigo-600" />
                    </div>
                    <span>
                      💡 Astuce : Vous pouvez ajouter plusieurs expériences à la fois en cliquant sur "Ajouter une ligne"
                    </span>
                  </p>
                </div>
              </div>
            )}
          </div>
        </Card>
      </div>

      {/* PDF Viewer Modal */}
      {showPDFViewer && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="relative w-full max-w-6xl h-[90vh] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 bg-gradient-to-r from-slate-900 to-slate-800 text-white">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-red-600 rounded-xl flex items-center justify-center">
                  <FileText size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg">{fileName}</h3>
                  <p className="text-sm text-slate-300">Visionneuse sécurisée • PDF Document</p>
                </div>
              </div>
              <button 
                onClick={() => setShowPDFViewer(false)} 
                className="p-2 hover:bg-slate-700 rounded-xl transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 bg-gradient-to-b from-slate-100 to-slate-50 flex items-center justify-center">
              {pdfLoading ? (
                <div className="text-center">
                  <div className="w-20 h-20 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
                  <p className="text-slate-700 text-lg font-semibold">Chargement du document...</p>
                  <p className="text-slate-500 text-sm mt-2">Préparation de l'affichage</p>
                </div>
              ) : (
                <iframe 
                  src={cvUrl} 
                  className="w-full h-full border-none" 
                  title="CV PDF Viewer"
                  allowFullScreen
                />
              )}
            </div>

            <div className="p-4 bg-slate-50 border-t flex flex-wrap gap-3 justify-between items-center">
              <div className="text-xs text-slate-500 flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                Document sécurisé • Lecture seule
              </div>
              <div className="flex gap-3">
                <Button 
                  onClick={() => window.open(cvUrl, '_blank')} 
                  variant="outline" 
                  className="text-sm py-2 rounded-xl"
                >
                  <ExternalLink size={16} className="mr-2" /> Ouvrir plein écran
                </Button>
                <Button 
                  onClick={handleDownloadCV} 
                  variant="primary" 
                  className="text-sm py-2 rounded-xl"
                >
                  <Download size={16} className="mr-2" /> Télécharger
                </Button>
                <Button 
                  onClick={() => setShowPDFViewer(false)} 
                  variant="outline" 
                  className="text-sm py-2 rounded-xl"
                >
                  Fermer
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EtudiantProfil;