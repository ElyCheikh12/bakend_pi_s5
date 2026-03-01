
import React, { useEffect, useState, useCallback } from 'react';
import {
  Upload, Edit2, Save, X, Plus, Eye, Download,
  XCircle, Sparkles, Briefcase, FileText, Check,
  ExternalLink, User, Building, Phone, GraduationCap, Award, Trash2
} from 'lucide-react';
import { Button, Card, Input, Badge, Modal } from './SharedUI';
import { Etudiant, Experience } from './types';
import apiService from './apiServices';
import { useNavigate } from 'react-router-dom';

/* ================= COMPONENTS ================= */

// Composant d'une ligne d'expérience dans le formulaire
const ExperienceFormRow = ({
  index,
  data,
  onChange,
  onRemove,
  errors,
  isSubmitting = false
}: {
  index: number;
  data: any;
  onChange: any;
  onRemove: any;
  errors: any;
  isSubmitting?: boolean;
}) => {
  return (
    <div className="p-5 border border-slate-200 rounded-xl bg-white space-y-4 shadow-sm relative group transition-all hover:border-blue-300">
      <div className="flex justify-between items-center mb-2">
        <h4 className="font-bold text-slate-700 flex items-center gap-2">
          <span className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-xs">{index + 1}</span>
          Expérience professionnelle
        </h4>
        <button
          onClick={() => onRemove(index)}
          className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
          disabled={isSubmitting}
        >
          <X size={18} />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="md:col-span-2">
          <Input
            label="Intitulé du poste / Titre *"
            value={data.titre}
            onChange={(e) => onChange(index, 'titre', e.target.value)}
            placeholder="Ex: Développeur Web Junior, Stagiaire Marketing..."
            disabled={isSubmitting}
          />
          {errors.titre && <p className="text-red-500 text-xs mt-1">{errors.titre}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">Date de début *</label>
          <input
            type="date"
            value={data.date_debut}
            onChange={(e) => onChange(index, 'date_debut', e.target.value)}
            disabled={isSubmitting}
            className="w-full px-4 py-2.5 border border-slate-200 rounded-lg focus:ring-1 focus:ring-blue-500 outline-none"
          />
          {errors.date_debut && <p className="text-red-500 text-xs mt-1">{errors.date_debut}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">Date de fin</label>
          <input
            type="date"
            value={data.date_fin}
            onChange={(e) => onChange(index, 'date_fin', e.target.value)}
            disabled={isSubmitting || data.current}
            className="w-full px-4 py-2.5 border border-slate-200 rounded-lg focus:ring-1 focus:ring-blue-500 outline-none disabled:bg-slate-50"
          />
          {errors.date_fin && <p className="text-red-500 text-xs mt-1">{errors.date_fin}</p>}
          <label className="flex items-center gap-2 mt-2 cursor-pointer">
            <input
              type="checkbox"
              checked={data.current}
              onChange={(e) => onChange(index, 'current', e.target.checked)}
              disabled={isSubmitting}
              className="rounded text-blue-600 focus:ring-blue-500"
            />
            <span className="text-sm text-slate-600">Poste actuel</span>
          </label>
        </div>

        <div className="md:col-span-2">
          <Input
            label="Description & Réalisations *"
            multiline
            value={data.description}
            onChange={(e) => onChange(index, 'description', e.target.value)}
            placeholder="Décrivez vos missions, les technologies utilisées..."
            disabled={isSubmitting}
          />
          {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description}</p>}
        </div>
      </div>
    </div>
  );
};

/* ================= MAIN COMPONENT ================= */
export default function EtudiantProfil() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [student, setStudent] = useState<Etudiant | null>(null);
  const [editedStudent, setEditedStudent] = useState<Etudiant | null>(null);

  // États pour la photo
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);

  // États pour les compétences
  const [newCompetence, setNewCompetence] = useState('');
  const [isEditingSkills, setIsEditingSkills] = useState(false);

  // États pour le formulaire de stage
  const [showStageForm, setShowStageForm] = useState(false);
  const [stageFormData, setStageFormData] = useState({
    entreprise_nom: '',
    responsable_nom: '',
    contact: '',
    sujet_stage: '',
    remunere: false,
    commentaire: ''
  });

  // États pour les expériences
  const [showExperienceForm, setShowExperienceForm] = useState(false);
  const [experiences, setExperiences] = useState<any[]>([{
    titre: '',
    description: '',
    date_debut: '',
    date_fin: '',
    current: false
  }]);
  const [isSubmittingExperiences, setIsSubmittingExperiences] = useState(false);
  const [formErrors, setFormErrors] = useState<Record<string, any>>({});
  const [editingExperienceId, setEditingExperienceId] = useState<number | null>(null);

  // États CV
  const [showPDFViewer, setShowPDFViewer] = useState(false);

  // État pour la biographie (description générale)
  const [isEditingBio, setIsEditingBio] = useState(false);
  const [tempBio, setTempBio] = useState('');

  /* ================= FETCH DATA ================= */
  const loadProfile = useCallback(async () => {
    try {
      setIsLoading(true);
      const res = await apiService.handelProfil();
      setStudent(res);
      setEditedStudent(res);
      if (res.photo && typeof res.photo === 'string') {
        setPhotoPreview(res.photo);
      }
    } catch (err) {
      console.error('Erreur profil:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProfile();
  }, [loadProfile]);

  /* ================= ACTIONS ================= */
  const handleCancel = () => {
    setIsEditing(false);
    setEditedStudent(student);
    if (student?.photo && typeof student.photo === 'string') {
      setPhotoPreview(student.photo);
    } else {
      setPhotoPreview(null);
    }
    setPhotoFile(null);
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
      formData.append('description_generale', editedStudent.description_generale || '');

      if (photoFile) formData.append('photo', photoFile);

      await apiService.handelUpdte(formData);
      await loadProfile();
      setIsEditing(false);
      alert('Informations personnelles mises à jour');
    } catch (err) {
      console.error(err);
      alert('Erreur lors de la mise à jour');
    } finally {
      setIsLoading(false);
    }
  };


  const handleAddCompetence = async () => {
    const term = newCompetence.trim();
    if (!term || !editedStudent || !student) return;
    if (editedStudent.competences.includes(term)) return;

    const newList = [...editedStudent.competences, term];
    try {
      setIsLoading(true);
      await apiService.updateSkills(newList);
      setStudent({ ...student, competences: newList });
      setEditedStudent({ ...editedStudent, competences: newList });
      setNewCompetence('');
    } catch (err) {
      alert("Erreur lors de l'ajout de la compétence");
    } finally {
      setIsLoading(false);
    }
  };

  const handleRemoveCompetence = async (comp: string) => {
    if (!editedStudent || !student) return;
    const newList = editedStudent.competences.filter(c => c !== comp);
    try {
      setIsLoading(true);
      await apiService.updateSkills(newList);
      setStudent({ ...student, competences: newList });
      setEditedStudent({ ...editedStudent, competences: newList });
    } catch (err) {
      alert("Erreur lors de la suppression de la compétence");
    } finally {
      setIsLoading(false);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      setIsLoading(true);
      const formData = new FormData();
      formData.append('cv', file);
      await apiService.handelUpdte(formData);
      await loadProfile();
      alert('CV mis à jour !');
    } catch (err) {
      alert('Erreur upload CV');
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdateBio = async () => {
    try {
      setIsLoading(true);
      const formData = new FormData();
      formData.append('description_generale', tempBio);
      await apiService.handelUpdte(formData);
      await loadProfile();
      setIsEditingBio(false);
      alert('Description mise à jour !');
    } catch (err) {
      alert('Erreur lors de la mise à jour de la description');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteCV = async () => {
    if (!student?.cv || !confirm('Voulez-vous supprimer votre CV ?')) return;
    try {
      setIsLoading(true);
      const formData = new FormData();
      formData.append('cv', ''); // On vide le champ
      await apiService.handelUpdte(formData);
      await loadProfile();
      alert('CV supprimé !');
    } catch (err) {
      alert('Erreur lors de la suppression du CV');
    } finally {
      setIsLoading(false);
    }
  };

  /* ================= EXPERIENCE HELPERS ================= */
  const validateExperiences = () => {
    let isValid = true;
    const errors: Record<string, any> = {};
    const today = new Date();

    experiences.forEach((exp, index) => {
      const expErrors: any = {};
      if (!exp.titre.trim()) expErrors.titre = 'Requis';
      if (!exp.description.trim()) expErrors.description = 'Requis';
      if (!exp.date_debut) expErrors.date_debut = 'Requis';

      if (Object.keys(expErrors).length > 0) {
        errors[`experience_${index}`] = expErrors;
        isValid = false;
      }
    });

    setFormErrors(errors);
    return isValid;
  };

  const handleSubmitExperiences = async () => {
    if (!validateExperiences()) return;
    try {
      setIsSubmittingExperiences(true);
      const payload = experiences.map(exp => ({
        titre: exp.titre.trim(),
        description: exp.description.trim(),
        date_debut: exp.date_debut,
        date_fin: exp.current ? null : exp.date_fin,
        current: exp.current
      }));

      if (editingExperienceId) {
        await apiService.updateExperience(editingExperienceId, payload[0]);
        alert('Expérience mise à jour');
      } else {
        await apiService.addExperiences(payload);
        alert('Expériences ajoutées');
      }
      setExperiences([{ titre: '', description: '', date_debut: '', date_fin: '', current: false }]);
      setShowExperienceForm(false);
      setEditingExperienceId(null);
      await loadProfile();
    } catch (err) {
      alert('Erreur');
    } finally {
      setIsSubmittingExperiences(false);
    }
  };

  const handleEditExperience = (experience: Experience) => {
    if (!experience.id) return;
    setEditingExperienceId(experience.id);
    setExperiences([{
      titre: experience.titre,
      description: experience.description,
      date_debut: experience.date_debut,
      date_fin: experience.date_fin || '',
      current: experience.current
    }]);
    setShowExperienceForm(true);
    // Scroll to form
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
  };

  const handleDeleteExperience = async (id: number) => {
    if (!confirm('Confirmer ?')) return;
    try {
      await apiService.deleteExperience(id);
      await loadProfile();
    } catch (err) { alert('Erreur'); }
  };

  const handleInformAdminStage = async () => {
    if (!stageFormData.entreprise_nom.trim() || !stageFormData.sujet_stage.trim()) {
      alert('Veuillez remplir les champs obligatoires');
      return;
    }
    try {
      setIsLoading(true);
      await apiService.addStudentsToSatge({
        etudiantId: student?.id || 0,
        entreprise: stageFormData.entreprise_nom,
        nom_responsable_entrprise: stageFormData.responsable_nom,
        contact: stageFormData.contact,
        sujet_stage: stageFormData.sujet_stage,
        commentaire: stageFormData.commentaire || '',
        remunere: stageFormData.remunere
      });
      alert('Stage déclaré !');
      setShowStageForm(false);
      await loadProfile();
    } catch (err) { alert('Erreur'); }
    finally { setIsLoading(false); }
  };

  /* ================= UTILS ================= */
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR', { month: 'short', year: 'numeric' });
  };

  if (!student || !editedStudent) return <div className="p-10 text-center font-medium">Chargement...</div>;

  return (
    <div className="min-h-screen bg-slate-50 pb-20 pt-8 px-4 md:px-8">
      <div className="max-w-6xl mx-auto space-y-8">

        {/* Header simple & moderne */}
        <div className="bg-white rounded-2xl p-6 md:p-10 border border-slate-200 shadow-sm flex flex-col md:flex-row items-center gap-8">
          <div className="relative group">
            <div className="w-32 h-32 rounded-2xl overflow-hidden border-2 border-slate-100 shadow-md">
              <img
                src={photoPreview || "/avatar_etudiant.png"}
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </div>
            {isEditing && (
              <label className="absolute -bottom-2 -right-2 bg-blue-600 p-2 rounded-lg shadow-lg cursor-pointer text-white hover:bg-blue-700">
                <Upload size={18} />
                <input type="file" className="hidden" accept="image/*" onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) { setPhotoFile(file); setPhotoPreview(URL.createObjectURL(file)); }
                }} />
              </label>
            )}
          </div>

          <div className="flex-1 text-center md:text-left">
            <Badge color="blue">PROFIL ÉTUDIANT</Badge>
            <h1 className="text-3xl md:text-4xl font-black text-slate-900 mt-2">
              Bonjour, <span className="text-blue-600">{student.prenom}</span> 👋
            </h1>
            <p className="text-slate-500 mt-2 font-medium">Gérez votre profil et déclarez vos stages en toute simplicité.</p>

            <div className="flex flex-wrap gap-2 mt-6 justify-center md:justify-start">
              <Button size="small" variant="outline" onClick={() => navigate(`/partage-profil/${student.share_token}`)}>
                <Eye size={16} /> Voir profil public
              </Button>
              {student.has_stage && (
                <Button size="small" onClick={() => navigate('/etudiant/stages')}>
                  <Briefcase size={16} /> Mon Stage
                </Button>
              )}
            </div>
          </div>

          <div className="flex gap-2">
            {!isEditing ? (
              <Button onClick={() => setIsEditing(true)}>
                <Edit2 size={18} /> Modifier
              </Button>
            ) : (
              <div className="flex gap-2">
                <Button onClick={handleUpdateProfile} variant="secondary" disabled={isLoading}>
                  <Save size={18} /> Sauver
                </Button>
                <Button onClick={handleCancel} variant="outline">
                  Annuler
                </Button>
              </div>
            )}
          </div>
        </div>

        {/* Stage Declaration */}
        {!student.has_stage && (
          <Card
            title={
              <div className="flex items-center gap-2">
                <Award size={20} className="text-blue-600" />
                <span>Déclarer un stage trouvé</span>
              </div>
            }
          >
            {!showStageForm ? (
              <div className="text-center py-4">
                <p className="text-slate-600 mb-4">Félicitations ! Vous avez trouvé un stage ?</p>
                <Button onClick={() => setShowStageForm(true)} variant="primary">
                  <Plus size={18} /> Déclarer mon stage
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input label="Entreprise *" value={stageFormData.entreprise_nom} onChange={(e) => setStageFormData({ ...stageFormData, entreprise_nom: e.target.value })} />
                <Input label="Responsable" value={stageFormData.responsable_nom} onChange={(e) => setStageFormData({ ...stageFormData, responsable_nom: e.target.value })} />
                <Input label="Contact" value={stageFormData.contact} onChange={(e) => setStageFormData({ ...stageFormData, contact: e.target.value })} />
                <Input label="Sujet *" value={stageFormData.sujet_stage} onChange={(e) => setStageFormData({ ...stageFormData, sujet_stage: e.target.value })} />
                <div className="md:col-span-2 flex gap-2 pt-4">
                  <Button onClick={handleInformAdminStage}>Confirmer</Button>
                  <Button variant="outline" onClick={() => setShowStageForm(false)}>Annuler</Button>
                </div>
              </div>
            )}
          </Card>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {/* Infos Personnelles */}
            <Card title="Information de base">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input label="Prénom" value={isEditing ? editedStudent.prenom : student.prenom} onChange={(e) => setEditedStudent({ ...editedStudent, prenom: e.target.value })} disabled={!isEditing} />
                <Input label="Nom" value={isEditing ? editedStudent.nom : student.nom} onChange={(e) => setEditedStudent({ ...editedStudent, nom: e.target.value })} disabled={!isEditing} />
                <Input label="Email" value={isEditing ? editedStudent.email : student.email} onChange={(e) => setEditedStudent({ ...editedStudent, email: e.target.value })} disabled={!isEditing} />
                <Input label="Niveau" value={isEditing ? editedStudent.niveau : student.niveau} onChange={(e) => setEditedStudent({ ...editedStudent, niveau: e.target.value })} disabled={!isEditing} />
              </div>
            </Card>

            {/* Description Générale (Bio) */}
            <Card
              title={
                <div className="flex justify-between items-center w-full">
                  <div className="flex items-center gap-2">
                    <FileText size={18} className="text-blue-600" />
                    <span>Description générale</span>
                  </div>
                  {!isEditingBio ? (
                    <button
                      onClick={() => {
                        setTempBio(student.description_generale || '');
                        setIsEditingBio(true);
                      }}
                      className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      title="Modifier"
                    >
                      <Edit2 size={18} />
                    </button>
                  ) : (
                    <div className="flex gap-2">
                      <button
                        onClick={handleUpdateBio}
                        className="p-1.5 text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors"
                        title="Sauvegarder"
                        disabled={isLoading}
                      >
                        <Save size={18} />
                      </button>
                      <button
                        onClick={() => setIsEditingBio(false)}
                        className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                        title="Annuler"
                      >
                        <X size={18} />
                      </button>
                    </div>
                  )}
                </div>
              }
            >
              {!isEditingBio ? (
                <p className={`text-slate-600 leading-relaxed whitespace-pre-wrap ${!student.description_generale && 'italic text-slate-400'}`}>
                  {student.description_generale || "Parlez-nous de vous..."}
                </p>
              ) : (
                <div className="space-y-4">
                  <textarea
                    className="w-full p-4 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all min-h-[300px] text-slate-700 leading-relaxed scrollbar-thin"
                    placeholder="Décrivez votre parcours, vos aspirations et vos points forts..."
                    value={tempBio}
                    onChange={(e) => setTempBio(e.target.value)}
                    autoFocus
                  />
                  <div className="flex justify-end gap-2">
                    <Button
                      size="small"
                      variant="outline"
                      onClick={() => setIsEditingBio(false)}
                      disabled={isLoading}
                    >
                      Annuler
                    </Button>
                    <Button
                      size="small"
                      onClick={handleUpdateBio}
                      disabled={isLoading}
                    >
                      Enregistrer
                    </Button>
                  </div>
                </div>
              )}
            </Card>

            {/* Expériences */}
            <Card
              title="Mon Parcours"
              className="relative"
            >
              <div className="space-y-6">
                {student.experiences.length === 0 ? (
                  <p className="text-slate-400 italic py-4">Aucune expérience renseignée.</p>
                ) : (
                  student.experiences.map((exp) => (
                    <div key={exp.id} className="p-4 border border-slate-100 rounded-xl relative hover:border-slate-200 transition-colors">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-bold text-slate-800 text-lg">{exp.titre}</h4>
                          <p className="text-sm text-blue-600 font-medium">{formatDate(exp.date_debut)} - {exp.current ? 'Présent' : formatDate(exp.date_fin!)}</p>
                          <p className="text-slate-600 mt-2">{exp.description}</p>
                        </div>
                        {/* Les actions sont maintenant indépendantes de isEditing */}
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleEditExperience(exp)}
                            className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                            title="Modifier"
                          >
                            <Edit2 size={18} />
                          </button>
                          <button
                            onClick={() => handleDeleteExperience(exp.id!)}
                            className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                            title="Supprimer"
                          >
                            <X size={18} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}

                <div className="pt-4 border-t border-slate-100">
                  {!showExperienceForm ? (
                    <Button variant="outline" onClick={() => {
                      setEditingExperienceId(null);
                      setExperiences([{ titre: '', description: '', date_debut: '', date_fin: '', current: false }]);
                      setShowExperienceForm(true);
                    }}>
                      <Plus size={18} /> Ajouter une expérience
                    </Button>
                  ) : (
                    <div className="space-y-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
                      <div className="flex justify-between items-center mb-2 px-1">
                        <h4 className="font-bold text-slate-800">
                          {editingExperienceId ? "Modifier l'expérience" : "Ajouter une expérience"}
                        </h4>
                      </div>
                      {experiences.map((exp, idx) => (
                        <ExperienceFormRow
                          key={idx}
                          index={idx}
                          data={exp}
                          onChange={(i: number, f: string, v: any) => {
                            const newExps = [...experiences];
                            newExps[i][f] = v;
                            setExperiences(newExps);
                          }}
                          onRemove={() => {
                            if (editingExperienceId) {
                              setShowExperienceForm(false);
                              setEditingExperienceId(null);
                            } else {
                              setExperiences(experiences.filter((_, i) => i !== idx));
                              if (experiences.length <= 1) setShowExperienceForm(false);
                            }
                          }}
                          errors={formErrors[`experience_${idx}`] || {}}
                          isSubmitting={isSubmittingExperiences}
                        />
                      ))}
                      <div className="flex gap-2 pt-2 px-1">
                        <Button onClick={handleSubmitExperiences} variant="secondary" disabled={isSubmittingExperiences} size="small">
                          {editingExperienceId ? "Enregistrer les modifications" : "Enregistrer l'expérience"}
                        </Button>
                        <Button variant="outline" onClick={() => {
                          setShowExperienceForm(false);
                          setEditingExperienceId(null);
                        }} disabled={isSubmittingExperiences} size="small">
                          Annuler
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </Card>
          </div>

          <div className="space-y-8">
            {/* Compétences */}
            <Card
              title={
                <div className="flex justify-between items-center w-full">
                  <span>Compétences</span>
                  {!isEditingSkills ? (
                    <button
                      onClick={() => setIsEditingSkills(true)}
                      className="text-xs text-blue-600 font-bold hover:underline underline-offset-4"
                    >
                      Modifier
                    </button>
                  ) : (
                    <button
                      onClick={() => setIsEditingSkills(false)}
                      className="text-xs text-slate-400 font-bold hover:underline underline-offset-4"
                    >
                      Terminer
                    </button>
                  )}
                </div>
              }
            >
              <div className="flex flex-wrap gap-2 mb-6">
                {(isEditingSkills ? editedStudent : student).competences.map((c, i) => (
                  <div key={i} className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 text-slate-700 rounded-lg text-sm font-bold">
                    {c}
                    {isEditingSkills && (
                      <X
                        size={14}
                        className="cursor-pointer hover:text-red-500"
                        onClick={() => handleRemoveCompetence(c)}
                      />
                    )}
                  </div>
                ))}
              </div>
              {isEditingSkills && (
                <div className="flex gap-2">
                  <input
                    type="text"
                    className="flex-1 p-2 border border-slate-200 rounded-lg text-sm outline-none focus:border-blue-500"
                    placeholder="Ajouter une compétence..."
                    value={newCompetence}
                    onChange={(e) => setNewCompetence(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleAddCompetence()}
                  />
                  <Button onClick={handleAddCompetence} variant="outline" size="small">OK</Button>
                </div>
              )}
            </Card>

            {/* CV */}
            <Card title="Curriculum Vitae">
              {student.cv ? (
                <div className="space-y-4 mb-4">
                  <div className="p-4 bg-blue-50 rounded-xl flex items-center justify-between border border-blue-100 group transition-all hover:bg-white hover:border-blue-300">
                    <div className="flex items-center gap-3 overflow-hidden">
                      <FileText className="text-blue-600 flex-shrink-0" size={24} />
                      <div className="overflow-hidden">
                        <p className="text-sm font-bold text-blue-900 truncate">Votre CV actuel</p>
                        <p className="text-xs text-blue-500">Format PDF</p>
                      </div>
                    </div>
                    <div className="flex gap-1 opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => setShowPDFViewer(true)}
                        className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors"
                        title="Visualiser"
                      >
                        <Eye size={18} />
                      </button>
                      <button
                        onClick={() => window.open(student.cv, '_blank')}
                        className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
                        title="Télécharger"
                      >
                        <Download size={18} />
                      </button>
                      <button
                        onClick={handleDeleteCV}
                        className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                        title="Supprimer"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <p className="text-sm text-slate-400 italic mb-4 text-center py-4 bg-slate-50 rounded-xl border border-dashed border-slate-200">Aucun CV trouvé.</p>
              )}

              <label className="block border-2 border-dashed border-slate-200 rounded-xl p-6 text-center cursor-pointer hover:border-blue-400 hover:bg-slate-50 transition-all group">
                <div className="bg-slate-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:bg-blue-100 group-hover:text-blue-600 transition-colors">
                  <Upload size={20} />
                </div>
                <span className="text-sm font-bold text-slate-600">{student.cv ? "Modifier le CV" : "Uploader mon CV (PDF)"}</span>
                <p className="text-xs text-slate-400 mt-1">Cliquez ou glissez-déposez</p>
                <input type="file" className="hidden" accept=".pdf" onChange={handleFileUpload} />
              </label>
            </Card>
          </div>
        </div>
      </div>

      {/* Modal PDF Viewer */}
      <Modal
        isOpen={showPDFViewer}
        onClose={() => setShowPDFViewer(false)}
        title="Visualisation du CV"
      >
        <div className="w-full h-[75vh] rounded-lg overflow-hidden border border-slate-200 bg-slate-50">
          {student.cv ? (
            <iframe
              src={`${student.cv}#toolbar=0&navpanes=0`}
              className="w-full h-full border-none"
              title="PDF Viewer"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 gap-4">
              <FileText size={48} className="opacity-20" />
              <p className="font-medium">Document introuvable</p>
            </div>
          )}
        </div>
        <div className="flex justify-between items-center mt-6">
          <p className="text-xs text-slate-400 italic">Visualisation intégrée • Aucun téléchargement requis</p>
          <Button variant="outline" onClick={() => setShowPDFViewer(false)}>Fermer</Button>
        </div>
      </Modal>
    </div>
  );
}
