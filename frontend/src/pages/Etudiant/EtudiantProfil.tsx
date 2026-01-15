import React, { useEffect, useState, useCallback } from 'react';
import { 
  Upload, Edit2, Save, X, Plus, Eye, Download, 
  XCircle, Sparkles, BrainCircuit, Quote, Calendar,
  Briefcase, Trash2, FileText, Check, ArrowUp, ArrowDown,
  User, Mail, GraduationCap, FileEdit, ExternalLink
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
    <div className="p-6 border border-slate-100 rounded-xl bg-white shadow-sm hover:shadow-md transition-shadow duration-300 space-y-4">
      
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-xl flex items-center justify-center">
            <span className="text-blue-700 font-bold text-lg">{index + 1}</span>
          </div>
          <div>
            <h4 className="font-bold text-slate-800">Expérience {index + 1}</h4>
            <p className="text-xs text-slate-500">Remplissez les informations détaillées</p>
          </div>
        </div>
        
        <div className="flex items-center gap-1">
          {onMoveUp && canMoveUp && (
            <button
              type="button"
              onClick={() => onMoveUp(index)}
              className="p-2 hover:bg-slate-50 rounded-lg transition-colors"
              disabled={isSubmitting}
            >
              <ArrowUp size={18} className="text-slate-500 hover:text-blue-600" />
            </button>
          )}
          
          {onMoveDown && canMoveDown && (
            <button
              type="button"
              onClick={() => onMoveDown(index)}
              className="p-2 hover:bg-slate-50 rounded-lg transition-colors"
              disabled={isSubmitting}
            >
              <ArrowDown size={18} className="text-slate-500 hover:text-blue-600" />
            </button>
          )}
          
          <button
            type="button"
            onClick={() => onRemove(index)}
            className="p-2 hover:bg-red-50 rounded-lg transition-colors ml-1"
            disabled={isSubmitting}
          >
            <Trash2 size={18} className="text-slate-500 hover:text-red-600" />
          </button>
        </div>
      </div>

      <div className="space-y-5">
        {/* Titre */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2">
            <FileEdit size={14} />
            Titre du poste *
          </label>
          <input
            type="text"
            value={data.titre}
            onChange={(e) => onChange(index, 'titre', e.target.value)}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 outline-none transition-all duration-200 ${
              rowErrors.titre ? 'border-red-400' : 'border-slate-200'
            }`}
            placeholder="Ex: Développeur Full Stack"
            maxLength={200}
            disabled={isSubmitting}
          />
          {rowErrors.titre && (
            <p className="text-red-500 text-sm mt-2 flex items-center gap-1">
              <XCircle size={14} />
              {rowErrors.titre}
            </p>
          )}
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            Description *
          </label>
          <textarea
            value={data.description}
            onChange={(e) => onChange(index, 'description', e.target.value)}
            rows={3}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 outline-none transition-all duration-200 ${
              rowErrors.description ? 'border-red-400' : 'border-slate-200'
            }`}
            placeholder="Décrivez vos responsabilités et réalisations..."
            disabled={isSubmitting}
          />
          {rowErrors.description && (
            <p className="text-red-500 text-sm mt-2 flex items-center gap-1">
              <XCircle size={14} />
              {rowErrors.description}
            </p>
          )}
        </div>

        {/* Dates */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2">
              <Calendar size={14} />
              Date de début *
            </label>
            <div className="relative">
              <input
                type="date"
                value={data.date_debut}
                onChange={(e) => onChange(index, 'date_debut', e.target.value)}
                max={new Date().toISOString().split('T')[0]}
                className={`w-full px-4 py-3 pl-11 border rounded-lg focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 outline-none transition-all duration-200 ${
                  rowErrors.date_debut ? 'border-red-400' : 'border-slate-200'
                }`}
                disabled={isSubmitting}
              />
              <Calendar size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
            </div>
            {rowErrors.date_debut && (
              <p className="text-red-500 text-sm mt-2 flex items-center gap-1">
                <XCircle size={14} />
                {rowErrors.date_debut}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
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
                className={`w-full px-4 py-3 pl-11 border rounded-lg focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 outline-none transition-all duration-200 ${
                  rowErrors.date_fin ? 'border-red-400' : 'border-slate-200'
                } ${data.current ? 'bg-slate-50 text-slate-400 cursor-not-allowed' : ''}`}
              />
              <Calendar size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
            </div>
            {rowErrors.date_fin && (
              <p className="text-red-500 text-sm mt-2 flex items-center gap-1">
                <XCircle size={14} />
                {rowErrors.date_fin}
              </p>
            )}
          </div>
        </div>

        {/* Checkbox "Je travaille toujours ici" */}
        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            id={`current_${index}`}
            checked={data.current}
            onChange={handleCurrentChange}
            className="w-5 h-5 text-blue-600 border-slate-300 rounded focus:ring-blue-500/50"
            disabled={isSubmitting}
          />
          <label htmlFor={`current_${index}`} className="text-sm text-slate-700 font-medium">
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

  // États pour la déclaration de stage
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
  
  // États séparés pour la photo
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string>('');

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
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="text-center animate-pulse">
          <div className="w-20 h-20 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
          <p className="text-slate-600 text-lg font-medium">Préparation de votre espace...</p>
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
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white pb-16 pt-4 px-4 md:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500">
        {/* Stage Declaration Card */}
        {!student.has_stage && (
          <Card title="📋 Déclarer un stage trouvé" className="border-l-4 border-l-blue-500 shadow-lg">
            <div className="space-y-4">
              {!showStageForm ? (
                <div className="flex items-center justify-center text-center py-8">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Briefcase className="w-8 h-8 text-blue-600" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-slate-800 mb-2">Vous avez trouvé un stage ?</h3>
                  <p className="text-slate-600 mb-6 max-w-md mx-auto">
                    Déclarez-le ici pour informer l'administration et faciliter votre suivi.
                  </p>
                  <Button
                    onClick={() => setShowStageForm(true)}
                    variant="primary"
                    className="px-8 py-3 text-lg"
                  >
                    <Plus size={20} className="mr-2" /> Déclarer mon stage
                  </Button>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <h3 className="text-lg font-bold text-slate-800">Informations du stage</h3>
                      <p className="text-sm text-slate-500">Remplissez tous les champs obligatoires *</p>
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
                      className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
                    >
                      <X size={20} className="text-slate-500" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <Input
                        label="Nom de l'entreprise *"
                        value={stageFormData.entreprise_nom}
                        onChange={(e) => {
                          setStageFormData({...stageFormData, entreprise_nom: e.target.value});
                          if (stageFormErrors.entreprise_nom) {
                            setStageFormErrors({...stageFormErrors, entreprise_nom: ''});
                          }
                        }}
                        placeholder="Ex: SUPNUM, Orange..."
                        disabled={isLoading}
                      />
                      {stageFormErrors.entreprise_nom && (
                        <p className="text-red-500 text-sm mt-2">{stageFormErrors.entreprise_nom}</p>
                      )}
                    </div>

                    <div>
                      <Input
                        label="Nom du responsable *"
                        value={stageFormData.responsable_nom}
                        onChange={(e) => {
                          setStageFormData({...stageFormData, responsable_nom: e.target.value});
                          if (stageFormErrors.responsable_nom) {
                            setStageFormErrors({...stageFormErrors, responsable_nom: ''});
                          }
                        }}
                        placeholder="Ex: M. Dupont"
                        disabled={isLoading}
                      />
                      {stageFormErrors.responsable_nom && (
                        <p className="text-red-500 text-sm mt-2">{stageFormErrors.responsable_nom}</p>
                      )}
                    </div>

                    <div>
                      <Input
                        label="Contact (Email ou Téléphone) *"
                        value={stageFormData.contact}
                        onChange={(e) => {
                          setStageFormData({...stageFormData, contact: e.target.value});
                          if (stageFormErrors.contact) {
                            setStageFormErrors({...stageFormErrors, contact: ''});
                          }
                        }}
                        placeholder="contact@entreprise.com ou +222 XX XX XX XX"
                        disabled={isLoading}
                      />
                      {stageFormErrors.contact && (
                        <p className="text-red-500 text-sm mt-2">{stageFormErrors.contact}</p>
                      )}
                    </div>

                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        id="remunere"
                        checked={stageFormData.remunere}
                        onChange={(e) => setStageFormData({...stageFormData, remunere: e.target.checked})}
                        className="w-5 h-5 text-blue-600 border-slate-300 rounded focus:ring-blue-500/50"
                        disabled={isLoading}
                      />
                      <label htmlFor="remunere" className="text-sm text-slate-700 font-medium">
                        Stage rémunéré
                      </label>
                    </div>
                  </div>

                  <div>
                    <Input
                      label="Sujet du stage *"
                      value={stageFormData.sujet_stage}
                      onChange={(e) => {
                        setStageFormData({...stageFormData, sujet_stage: e.target.value});
                        if (stageFormErrors.sujet_stage) {
                          setStageFormErrors({...stageFormErrors, sujet_stage: ''});
                        }
                      }}
                      placeholder="Ex: Développement d'une application web..."
                      multiline
                      disabled={isLoading}
                    />
                    {stageFormErrors.sujet_stage && (
                      <p className="text-red-500 text-sm mt-2">{stageFormErrors.sujet_stage}</p>
                    )}
                  </div>

                  <div>
                    <Input
                      label="Commentaire (optionnel)"
                      value={stageFormData.commentaire}
                      onChange={(e) => setStageFormData({...stageFormData, commentaire: e.target.value})}
                      placeholder="Informations complémentaires..."
                      multiline
                      disabled={isLoading}
                    />
                  </div>

                  <div className="flex gap-3 pt-6 border-t border-slate-200 ">
                    <Button
                      onClick={handleInformAdminStage}
                      variant="primary"
                      disabled={isLoading}
                      className="flex-1 py-3"
                    >
                      {isLoading ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                          Envoi en cours...
                        </>
                      ) : (
                        <>
                          <Check size={20} className="mr-2" /> Déclarer le stage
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
                      className="py-3"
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
        <div className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-indigo-600 to-blue-700 p-8 md:p-10 rounded-3xl shadow-2xl shadow-blue-500/20">
          <div className="absolute inset-0 opacity-10" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }}></div>
          
          <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
              <div className="relative group">
                <div className="absolute inset-0 bg-white/20 rounded-full blur-xl group-hover:blur-2xl transition-all duration-300"></div>
                <div className="relative w-28 h-28 rounded-2xl ring-4 ring-white/20 overflow-hidden shadow-2xl group-hover:ring-white/30 transition-all duration-300">
                  <img
                    src={getPhotoSrc()}
                    alt="Avatar"
                    className="w-full h-full object-cover"
                  />
                </div>
                
                {isEditing && (
                  <label className="absolute -bottom-2 -right-2 bg-white p-3 rounded-full shadow-xl cursor-pointer hover:bg-blue-50 hover:scale-110 transition-all duration-200 ring-2 ring-white">
                    <Upload size={20} className="text-blue-600" />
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
                <h1 className="text-3xl md:text-4xl font-black text-white mb-3">
                  Bonjour, <span className="text-yellow-300">{student.prenom}</span> ! 👋
                </h1>
                <p className="text-white/90 text-lg md:text-xl mb-4 max-w-2xl">
                  Prêt à booster votre carrière aujourd'hui ?
                </p>
                <div className="mt-4 flex flex-wrap gap-3 justify-center sm:justify-start">
                  <button
                    onClick={() => handelVoirProfileDetails(student.share_token)}
                    className="inline-flex items-center gap-3 px-5 py-3 bg-white/20 backdrop-blur-sm text-white rounded-xl hover:bg-white/30 transition-all duration-200 text-sm font-semibold border border-white/30 hover:border-white/50"
                  >
                    <Eye size={18} /> Voir profil partagé
                  </button>
                  {
                    student.has_stage &&(
                       <button
                    onClick={() => navigate('/etudiant/stages')}
                    className="inline-flex items-center gap-3 px-5 py-3 bg-yellow-500 text-slate-900 rounded-xl hover:bg-yellow-400 transition-all duration-200 text-sm font-semibold"
                  >
                    <Briefcase size={18} /> Voir le stage
                  </button>
                    )
                  }
                 
                </div>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              {!isEditing ? (
                <Button 
                  onClick={() => setIsEditing(true)} 
                  variant="primary" 
                  className="bg-blue-600  hover:bg-blue/120 shadow-lg px-6 py-3 text-lg font-semibold"
                >
                  <Edit2 size={20} className="mr-2" /> Modifier le profil
                </Button>
              ) : (
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button 
                    onClick={handleUpdateProfile} 
                    variant="secondary" 
                    disabled={isLoading} 
                    className="bg-blue-600  hover:bg-blue/120 shadow-lg px-6 py-3 text-lg font-semibold"
                  >
                    <Save size={20} className="mr-2" /> 
                    {isLoading ? 'Sauvegarde...' : 'Sauvegarder'}
                  </Button>
                  <Button 
                    onClick={handleCancel} 
                    variant="outline" 
                    className="bg-white/20 backdrop-blur-sm border-white/30 text-white hover:bg-white/30 px-6 py-3 text-lg font-semibold"
                  >
                    <X size={20} className="mr-2" /> Annuler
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
              title="👤 Informations personnelles" 
              className="hover:scale-[1.01] transition-transform duration-300 border-t-4 border-t-blue-500"
            >
              <div className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <label className="block text-sm font-bold text-slate-700 flex items-center gap-2">
                      <User size={16} />
                      Prénom
                    </label>
                    <Input 
                      value={isEditing ? editedStudent.prenom : student.prenom}
                      onChange={(e) => setEditedStudent({...editedStudent, prenom: e.target.value})}
                      disabled={!isEditing || isLoading}
                      placeholder="Votre prénom"
                      className="py-3"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="block text-sm font-bold text-slate-700 flex items-center gap-2">
                      <User size={16} />
                      Nom
                    </label>
                    <Input 
                      value={isEditing ? editedStudent.nom : student.nom}
                      onChange={(e) => setEditedStudent({...editedStudent, nom: e.target.value})}
                      disabled={!isEditing || isLoading}
                      placeholder="Votre nom"
                      className="py-3"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="block text-sm font-bold text-slate-700 flex items-center gap-2">
                      <Mail size={16} />
                      Email
                    </label>
                    <Input 
                      type="email"
                      value={isEditing ? editedStudent.email : student.email}
                      onChange={(e) => setEditedStudent({...editedStudent, email: e.target.value})}
                      disabled={!isEditing || isLoading}
                      placeholder="votre.email@exemple.com"
                      className="py-3"
                    />
                  </div>
                  {/* <div className="space-y-3">
                    <label className="block text-sm font-bold text-slate-700 flex items-center gap-2">
                      <GraduationCap size={16} />
                      Niveau d'études
                    </label>
                    <Input 
                      value={isEditing ? editedStudent.niveau : student.niveau}
                      onChange={(e) => setEditedStudent({...editedStudent, niveau: e.target.value})}
                      disabled={!isEditing || isLoading}
                      placeholder="L1, L2 ou L3"
                      className="py-3"
                    />
                  </div> */}
                </div>
              </div>
            </Card>

            {/* Skills Section */}
            <Card 
              title="💼 Compétences Techniques" 
              className="hover:scale-[1.01] transition-transform duration-300 border-t-4 border-t-purple-500"
            >
              <div className="space-y-6">
                <div className="flex flex-wrap gap-3 min-h-[60px] p-1">
                  {(isEditing ? editedStudent : student).competences.length > 0 ? (
                    (isEditing ? editedStudent : student).competences.map((comp, idx) => (
                      <div 
                        key={idx} 
                        className="group flex items-center gap-2 bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-100 px-4 py-2.5 rounded-full transition-all duration-200 hover:border-blue-300 hover:shadow-lg hover:scale-105"
                      >
                        <Sparkles size={14} className="text-blue-600" />
                        <span className="text-blue-800 font-bold text-sm">{comp}</span>
                        {isEditing && (
                          <button 
                            onClick={() => handleRemoveCompetence(comp)} 
                            className="ml-1 text-blue-400 hover:text-red-500 transition-colors rounded-full hover:bg-red-50 p-1"
                          >
                            <X size={14} />
                          </button>
                        )}
                      </div>
                    ))
                  ) : (
                    <div className="w-full text-center py-4">
                      <Sparkles className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                      <p className="text-slate-400 italic">Aucune compétence ajoutée</p>
                    </div>
                  )}
                </div>

                {isEditing && (
                  <div className="flex gap-3 pt-6 border-t border-slate-200/50">
                    <input 
                      type="text"
                      placeholder="Ex: React, Python, Docker, Marketing Digital..."
                      className="flex-1 px-4 py-3 border-2 border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 outline-none transition-all duration-200 placeholder:text-slate-400"
                      value={newCompetence}
                      onChange={(e) => setNewCompetence(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleAddCompetence()}
                    />
                    <Button 
                      onClick={() => handleAddCompetence()} 
                      variant="primary" 
                      className="px-6 py-3"
                    >
                      <Plus size={20} />
                    </Button>
                  </div>
                )}
              </div>
            </Card>

            {/* Personal Description Section */}
            <Card 
              title="📝 Description personnelle" 
              className="hover:scale-[1.01] transition-transform duration-300 border-t-4 border-t-green-500"
            >
              <div className="space-y-4">
                <textarea
                  rows={5}
                  placeholder="Parlez-nous de vous, de vos passions, de vos objectifs professionnels..."
                  className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 outline-none transition-all duration-200 placeholder:text-slate-400 resize-none"
                  value={isEditing ? editedStudent.description_generale || '' : student.description_generale || ''}
                  onChange={(e) => setEditedStudent({...editedStudent, description_generale: e.target.value})}
                  disabled={!isEditing}
                />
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
              title="📄 Mon CV" 
              className="border-t-4 border-t-red-500"
            >
              <div className="space-y-5">
                {student.cv ? (
                  <div className="p-5 rounded-xl bg-gradient-to-br from-slate-50 to-white border-2 border-slate-100 shadow-sm">
                    <div className="flex items-center gap-4 mb-5">
                      <div className="w-12 h-12 bg-gradient-to-br from-red-100 to-red-50 text-red-600 rounded-xl flex items-center justify-center shadow-sm">
                        <FileText size={24} />
                      </div>
                      <div className="overflow-hidden flex-1">
                        <p className="font-bold text-slate-800 text-sm truncate">{fileName}</p>
                        <p className="text-xs text-slate-500">Document PDF • {(cvFile?.size || 0) > 0 ? `${(cvFile!.size / 1024 / 1024).toFixed(1)} MB` : 'Taille inconnue'}</p>
                      </div>
                    </div>
                    <div className="flex flex-col gap-3">
                      <Button 
                        onClick={handleDownloadCV} 
                        variant="primary"
                        className="w-full py-3"
                      >
                        <Download size={18} className="mr-2" /> Télécharger le CV
                      </Button>
                      {isEditing && (
                        <label className="w-full">
                          <input type="file" accept=".pdf" className="hidden" onChange={handleFileUpload} />
                          <div className="w-full py-3 bg-white border-2 border-dashed border-slate-300 rounded-lg text-slate-600 text-sm font-semibold text-center cursor-pointer hover:bg-slate-50 hover:border-blue-400 transition-all duration-200">
                            📤 Remplacer le CV
                          </div>
                        </label>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-10 border-2 border-dashed border-slate-300 rounded-2xl bg-gradient-to-b from-slate-50 to-white">
                    <FileText className="w-12 h-12 mx-auto text-slate-400 mb-4" />
                    <h4 className="font-bold text-slate-700 mb-2">Aucun CV téléchargé</h4>
                    <p className="text-sm text-slate-500 px-4 mb-6">
                      Importez votre CV pour augmenter vos chances de recrutement
                    </p>
                    {isEditing && (
                      <label className="inline-block">
                        <input type="file" accept=".pdf" className="hidden" onChange={handleFileUpload} />
                        <span className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-lg text-sm font-semibold cursor-pointer shadow-md hover:shadow-lg transition-shadow">
                          📁 Choisir un fichier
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
          title="💼 Expériences Professionnelles" 
          className="border-t-4 border-t-orange-500"
        >
          <div className="space-y-8">
            {/* Liste des expériences existantes */}
            <div className="space-y-6">
              {student.experiences.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 border-2 border-dashed border-slate-300 rounded-2xl bg-gradient-to-b from-slate-50 to-white text-center">
                  <Briefcase className="w-16 h-16 mx-auto text-slate-400 mb-4" />
                  <h3 className="text-xl font-bold text-slate-700 mb-2">Aucune expérience ajoutée</h3>
                  <p className="text-sm text-slate-500 mb-6 max-w-md">
                    Commencez par ajouter vos expériences professionnelles pour enrichir votre profil
                  </p>
                  <Button 
                    onClick={() => setShowExperienceForm(true)} 
                    variant="primary"
                    className="px-8 py-3"
                  >
                    <Plus size={20} className="mr-2" /> Ajouter des expériences
                  </Button>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {student.experiences.map((experience) => (
                      <div 
                        key={experience.id} 
                        className="p-6 border-2 border-slate-100 rounded-xl hover:border-blue-200 hover:shadow-lg transition-all duration-300 bg-white group"
                      >
                        <div className="flex justify-between items-start mb-4">
                          <div className="flex-1">
                            <div className="flex items-start gap-3 mb-3">
                              <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-xl flex items-center justify-center flex-shrink-0">
                                <Briefcase size={20} className="text-blue-600" />
                              </div>
                              <div>
                                <h4 className="font-bold text-slate-800 text-lg">{experience.titre}</h4>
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
                            <div className="flex gap-1 ml-2">
                              <button
                                onClick={() => handleEditExperience(experience)}
                                className="p-2 hover:bg-slate-100 rounded-lg text-slate-600 transition-colors"
                                title="Modifier"
                              >
                                <Edit2 size={18} />
                              </button>
                              <button
                                onClick={() => handleDeleteExperience(experience.id)}
                                className="p-2 hover:bg-red-50 rounded-lg text-red-600 transition-colors"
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
                </>
              )}
            </div>

            {/* Bouton pour ajouter des expériences */}
            {student.experiences.length > 0 && (
              <div className="pt-6 border-t border-slate-100">
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button 
                    onClick={() => setShowExperienceForm(true)} 
                    variant="primary"
                    className="flex-1 py-3"
                  >
                    <Plus size={20} className="mr-2" /> Ajouter plus d'expériences
                  </Button>
                  <Button 
                    onClick={() => navigate('/experiences')} 
                    variant="outline"
                    className="py-3"
                  >
                    <ExternalLink size={20} className="mr-2" /> Voir toutes
                  </Button>
                </div>
              </div>
            )}

            {/* Formulaire pour ajouter plusieurs expériences à la fois */}
            {showExperienceForm && (
              <div className="bg-gradient-to-b from-white to-slate-50 border-2 border-slate-200 rounded-2xl p-6 md:p-8 space-y-8">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-bold text-slate-800 mb-2">Ajouter des expériences</h3>
                    <p className="text-slate-600">Remplissez un ou plusieurs formulaires ci-dessous</p>
                  </div>
                  <div className="flex gap-3">
                    <Button 
                      onClick={handleAddExperienceRow} 
                      variant="outline"
                      className="px-4 py-2"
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
                    >
                      <X size={18} />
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
                    className="flex-1 py-4 text-lg"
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
                    className="py-4"
                  >
                    <X size={20} className="mr-2" />
                    Annuler
                  </Button>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                  <p className="text-sm text-blue-800 flex items-center gap-2">
                    <Sparkles size={16} />
                    💡 Astuce : Vous pouvez ajouter plusieurs expériences à la fois en cliquant sur "Ajouter une ligne"
                  </p>
                </div>
              </div>
            )}
          </div>
        </Card>
      </div>

      {/* PDF Viewer Modal */}
      {showPDFViewer && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in duration-300">
          <div className="relative w-full max-w-6xl h-[90vh] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in zoom-in duration-300">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 bg-gradient-to-r from-slate-900 to-slate-800 text-white">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-red-600 rounded-xl flex items-center justify-center shadow-md">
                  <FileText size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-sm">{fileName}</h3>
                  <p className="text-xs text-slate-300">Visionneuse sécurisée • PDF Document</p>
                </div>
              </div>
              <button 
                onClick={() => setShowPDFViewer(false)} 
                className="p-2 hover:bg-slate-700 rounded-lg transition-colors"
              >
                <X size={22} />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 bg-gradient-to-b from-slate-100 to-slate-50 flex items-center justify-center relative">
              {pdfLoading ? (
                <div className="text-center">
                  <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                  <p className="text-slate-600 text-lg font-medium">Chargement du document...</p>
                  <p className="text-slate-400 text-sm mt-2">Préparation de l'affichage</p>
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

            {/* Footer */}
            <div className="p-4 bg-slate-50 border-t flex flex-wrap gap-3 justify-between items-center">
              <div className="text-xs text-slate-500">
                Document sécurisé • Lecture seule
              </div>
              <div className="flex gap-3">
                <Button 
                  onClick={() => window.open(cvUrl, '_blank')} 
                  variant="outline" 
                  className="text-sm py-2"
                >
                  <ExternalLink size={16} className="mr-2" /> Ouvrir plein écran
                </Button>
                <Button 
                  onClick={handleDownloadCV} 
                  variant="primary" 
                  className="text-sm py-2"
                >
                  <Download size={16} className="mr-2" /> Télécharger
                </Button>
                <Button 
                  onClick={() => setShowPDFViewer(false)} 
                  variant="outline" 
                  className="text-sm py-2"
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