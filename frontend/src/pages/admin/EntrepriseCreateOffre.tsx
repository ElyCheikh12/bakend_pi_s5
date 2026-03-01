import React, { useState, useEffect } from 'react';
import { Plus, Save, FileText, CheckSquare, Mail, CheckCircle, XCircle, Edit } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Button,
  TextField,
  Checkbox,
  FormControlLabel,
  Paper,
  Chip,
  Stack,
  MenuItem,
  Select,
  InputLabel,
  FormControl,
  OutlinedInput,
  Box,
} from '@mui/material';
import apiService from './apiserver';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

interface EntrepriseCreateOffreProps {
  offerId?: number;
  onClose?: () => void;
  isEmbedded?: boolean;
  onSuccess?: (offer: any) => void;
  readOnly?: boolean; // Nouvelle prop pour mode lecture seule
}

export const EntrepriseCreateOffre: React.FC<EntrepriseCreateOffreProps> = ({
  offerId,
  onClose,
  isEmbedded = false,
  onSuccess,
  readOnly = false // Par défaut en mode édition
}) => {
  const navigate = useNavigate();
  const params = useParams<{ idEntreprise: string }>();
  const idEntreprise = params.idEntreprise;

  const [technologieInput, setTechnologieInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const [formData, setFormData] = useState({
    sujet_Stage: '',
    description: '',
    duree: '',
    technologie: [] as string[],
    confirmation_stage: true,
    delivrables_attendus: '',
    nbre_stagaire: 1,
    remunerer: 'non_remunere',
    comment_Postuler: '',
    commentaires: '',
    domaine: [] as string[],
    niveauDemande: '',
    status: 'Prive' as 'Prive' | 'Public',
  });

  useEffect(() => {
    if (offerId) {
      setIsEditing(true);
      const fetchOfferDetails = async () => {
        try {
          setLoading(true);
          const data: any = await apiService.getOffer(offerId);
          setFormData({
            sujet_Stage: data.sujet_Stage || '',
            description: data.description || '',
            duree: data.duree || '',
            technologie: Array.isArray(data.technologie) ? data.technologie : (data.technologie ? [data.technologie] : []),
            confirmation_stage: data.confirmation_stage ?? true,
            delivrables_attendus: data.delivrables_attendus || '',
            nbre_stagaire: data.nbre_stagaire || 1,
            remunerer: data.remunerer || 'non_remunere',
            comment_Postuler: data.comment_Postuler || '',
            commentaires: data.commentaires || '',
            domaine: Array.isArray(data.domaine) ? data.domaine : (data.domaine ? [data.domaine] : []),
            niveauDemande: data.niveauDemande || '',
            status: (data.status === 'public' || data.status === 'Public') ? 'Public' : 'Prive',
          });
        } catch (err) {
          console.error("Failed to fetch offer", err);
          showErrorToast("Erreur lors du chargement de l'offre");
        } finally {
          setLoading(false);
        }
      };
      fetchOfferDetails();
    }
  }, [offerId]);

  const domainesOptions = [
    { value: 'DSI', label: 'DSI' },
    { value: 'RSS', label: 'RSS' },
    { value: 'DWM', label: 'DWM' },
  ];

  const niveauxOptions = [
    { value: '1', label: 'L1' },
    { value: '2', label: 'L2' },
    { value: '3', label: 'L3' },
  ];

  const remunerationOptions = [
    { value: 'remunere', label: 'Rémunéré (Avec gratification)' },
    { value: 'non_remunere', label: 'Non rémunéré (Sans gratification)' },
    { value: 'a_negocier', label: 'À négocier (À discuter avec l\'entreprise)' },
  ];

  // ---------------- FONCTIONS TOAST ----------------
  const showSuccessToast = (message: string) => {
    toast.success(message, {
      icon: () => <CheckCircle className="w-5 h-5" />,
    });
  };

  const showErrorToast = (message: string) => {
    toast.error(message, {
      icon: () => <XCircle className="w-5 h-5" />,
    });
  };

  const showInfoToast = (message: string) => {
    toast.info(message);
  };

  const showLoadingToast = (message: string) => {
    return toast.loading(message);
  };

  // ---------------- TECHNOLOGIES ----------------
  const addTechnologie = () => {
    const trimmedInput = technologieInput.trim();
    if (trimmedInput && !formData.technologie.includes(trimmedInput)) {
      setFormData(prev => ({
        ...prev,
        technologie: [...prev.technologie, trimmedInput]
      }));
      setTechnologieInput('');
      showInfoToast(`Technologie "${trimmedInput}" ajoutée`);
    }
  };

  const removeTechnologie = (tech: string) => {
    setFormData(prev => ({
      ...prev,
      technologie: prev.technologie.filter(t => t !== tech)
    }));
    showInfoToast(`Technologie "${tech}" supprimée`);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addTechnologie();
    }
  };

  // ---------------- DOMAINES ----------------
  const handleDomaineChange = (event: any) => {
    const value = event.target.value;
    setFormData(prev => ({
      ...prev,
      domaine: typeof value === 'string' ? value.split(',') : value,
    }));
  };

  // ---------------- VALIDATION ----------------
  const validateForm = () => {
    if (!formData.sujet_Stage.trim()) {
      showErrorToast('Le sujet du stage est requis');
      return false;
    }

    if (!formData.description.trim()) {
      showErrorToast('La description est requise');
      return false;
    }

    if (!formData.duree.trim()) {
      showErrorToast('La durée du stage est requise');
      return false;
    }

    if (formData.technologie.length === 0) {
      showErrorToast('Veuillez ajouter au moins une technologie');
      return false;
    }

    if (formData.domaine.length === 0) {
      showErrorToast('Veuillez sélectionner au moins un domaine');
      return false;
    }

    return true;
  };

  // ---------------- SUBMIT ----------------
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Si mode lecture seule, ne rien faire
    if (readOnly) return;

    // Validation du formulaire
    if (!validateForm()) {
      return;
    }

    try {
      setLoading(true);

      if (isEditing && offerId) {
        // MISE À JOUR d'une offre existante
        const loadingToast = showLoadingToast('Mise à jour de l\'offre en cours...');

        await apiService.updateOffer(offerId, formData);
        toast.dismiss(loadingToast);
        showSuccessToast('Offre mise à jour avec succès !');

        if (onSuccess) {
          onSuccess({ ...formData, id: offerId });
        }
      } else {
        // CRÉATION d'une nouvelle offre
        if (!idEntreprise) {
          showErrorToast("ID entreprise manquant !");
          return;
        }

        const loadingToast = showLoadingToast('Création de l\'offre en cours...');

        await apiService.createOffer({
          ...formData,
          entreprise: idEntreprise,
        });

        toast.dismiss(loadingToast);
        showSuccessToast('Offre créée avec succès !');
      }

      setTimeout(() => {
        if (onClose) {
          onClose();
        } else if (!isEmbedded) {
          navigate('/admin/companies');
        }
      }, 2000);

    } catch (err: any) {
      console.error('Erreur lors de la création/mise à jour:', err);

      let errorMessage = isEditing
        ? 'Erreur lors de la mise à jour de l\'offre'
        : 'Erreur lors de la création de l\'offre';

      if (err.response) {
        if (err.response.status === 400) {
          errorMessage = 'Données invalides. Veuillez vérifier les informations saisies.';
        } else if (err.response.status === 401) {
          errorMessage = 'Vous devez être connecté pour effectuer cette action.';
        } else if (err.response.status === 403) {
          errorMessage = 'Vous n\'avez pas les permissions nécessaires.';
        } else if (err.response.status === 404) {
          errorMessage = 'Offre non trouvée.';
        } else if (err.response.status === 500) {
          errorMessage = 'Erreur serveur. Veuillez réessayer plus tard.';
        }
      } else if (err.request) {
        errorMessage = 'Problème de connexion. Vérifiez votre réseau.';
      }

      showErrorToast(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // Rendu différent pour le mode lecture seule
  if (readOnly) {
    return (
      <div className="space-y-4 p-4">
        {/* HEADER Mode lecture seule */}
        <div className="flex items-center justify-between border-b pb-2">
          <h2 className="text-lg font-bold text-gray-800">Détails de l'offre</h2>
          <Chip
            label={formData.status === 'Public' ? 'Public' : 'Privé'}
            color={formData.status === 'Public' ? 'success' : 'default'}
            size="small"
          />
        </div>

        {/* SECTION 1: Infos Stage */}
        <Paper className="p-4 rounded-lg border border-gray-100" elevation={0} sx={{ backgroundColor: '#f9fafb' }}>
          <div className="grid grid-cols-1 gap-3">
            <div>
              <label className="text-xs font-bold text-gray-500 uppercase">Sujet</label>
              <div className="text-sm font-semibold">{formData.sujet_Stage}</div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase">Domaine(s)</label>
                <div className="flex flex-wrap gap-1 mt-1">
                  {formData.domaine.map((d, i) => <Chip key={i} label={d} size="small" variant="outlined" />)}
                </div>
              </div>
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase">Durée</label>
                <div className="text-sm">{formData.duree}</div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase">Niveau</label>
                <div className="text-sm">{formData.niveauDemande}</div>
              </div>
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase">Places</label>
                <div className="text-sm">{formData.nbre_stagaire}</div>
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-gray-500 uppercase">Description</label>
              <div className="text-sm text-gray-700 whitespace-pre-line">{formData.description}</div>
            </div>

            <div>
              <label className="text-xs font-bold text-gray-500 uppercase">Rémunération</label>
              <div className="text-sm font-medium text-blue-700">
                {remunerationOptions.find(o => o.value === formData.remunerer)?.label || formData.remunerer}
              </div>
            </div>
          </div>
        </Paper>

        {/* SECTION 2: Technologies */}
        <div className="p-4 rounded-lg border border-gray-100 bg-white">
          <label className="text-xs font-bold text-gray-500 uppercase block mb-2">Technologies</label>
          <div className="flex flex-wrap gap-1">
            {formData.technologie.map((tech, i) => (
              <Chip key={i} label={tech} size="small" color="primary" variant="outlined" />
            ))}
          </div>
        </div>

        {/* SECTION 3: Confirmation */}
        <div className="flex items-center gap-2 p-2 px-4 bg-gray-50 rounded-lg text-sm text-gray-600">
          <CheckCircle size={16} className={formData.confirmation_stage ? "text-green-500" : "text-gray-300"} />
          <span>Stage déjà confirmé : <strong>{formData.confirmation_stage ? 'OUI' : 'NON'}</strong></span>
        </div>
      </div>
    );
  }

  // Rendu normal (mode édition)
  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar
        theme="colored"
      />

      <div className={`${isEmbedded ? 'p-4' : 'max-w-4xl mx-auto px-4 py-6'} space-y-4`}>
        {/* HEADER */}
        {!isEmbedded && (
          <div className="border-b pb-2">
            <h1 className="text-xl font-bold text-gray-800">
              {isEditing ? 'Modifier l\'offre' : 'Nouvelle offre'}
            </h1>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* SECTION 1: Infos Stage */}
          <Paper className="p-4 rounded-xl border border-gray-200 shadow-sm" elevation={0}>
            <div className="grid md:grid-cols-2 gap-4">
              <TextField
                label="Sujet du stage"
                variant="outlined"
                size="small"
                fullWidth
                required
                value={formData.sujet_Stage}
                onChange={(e) => setFormData({ ...formData, sujet_Stage: e.target.value })}
              />

              <FormControl fullWidth size="small">
                <InputLabel id="domaine-label">Domaine(s)</InputLabel>
                <Select
                  labelId="domaine-label"
                  multiple
                  value={formData.domaine}
                  onChange={handleDomaineChange}
                  input={<OutlinedInput label="Domaine(s)" size="small" />}
                  renderValue={(selected) => (
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                      {(selected as string[]).map((value) => (
                        <Chip key={value} label={value} size="small" />
                      ))}
                    </Box>
                  )}
                  error={formData.domaine.length === 0}
                >
                  {domainesOptions.map((option) => (
                    <MenuItem key={option.value} value={option.value}>
                      {option.label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              <TextField
                label="Durée du stage"
                placeholder="Ex: 3 mois"
                variant="outlined"
                size="small"
                fullWidth
                required
                value={formData.duree}
                onChange={(e) => setFormData({ ...formData, duree: e.target.value })}
              />

              <FormControl fullWidth size="small">
                <InputLabel id="niveau-label">Niveau demandé</InputLabel>
                <Select
                  labelId="niveau-label"
                  value={formData.niveauDemande}
                  label="Niveau demandé"
                  onChange={(e) => setFormData({ ...formData, niveauDemande: e.target.value as string })}
                >
                  {niveauxOptions.map((option) => (
                    <MenuItem key={option.value} value={option.value}>
                      {option.label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              <TextField
                label="Description"
                variant="outlined"
                size="small"
                fullWidth
                multiline
                rows={3}
                className="md:col-span-2"
                required
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />

              <TextField
                label="Délivrables"
                variant="outlined"
                size="small"
                fullWidth
                multiline
                rows={2}
                value={formData.delivrables_attendus}
                onChange={(e) => setFormData({ ...formData, delivrables_attendus: e.target.value })}
              />

              <div className="grid grid-cols-2 gap-4">
                <TextField
                  label="Nombre de places"
                  type="number"
                  variant="outlined"
                  size="small"
                  fullWidth
                  inputProps={{ min: 1 }}
                  value={formData.nbre_stagaire}
                  onChange={(e) => setFormData({ ...formData, nbre_stagaire: Number(e.target.value) })}
                />

                <FormControl fullWidth size="small">
                  <InputLabel id="status-label">Statut</InputLabel>
                  <Select
                    labelId="status-label"
                    value={formData.status}
                    label="Statut"
                    onChange={(e) => setFormData({ ...formData, status: e.target.value as 'Prive' | 'Public' })}
                  >
                    <MenuItem value="Prive">Privé</MenuItem>
                    <MenuItem value="Public">Public</MenuItem>
                  </Select>
                </FormControl>
              </div>
            </div>
          </Paper>

          {/* SECTION 2: Technologies */}
          <Paper className="p-4 rounded-xl border border-gray-200 shadow-sm" elevation={0}>
            <div className="flex gap-2 mb-3">
              <TextField
                label="Technologie"
                variant="outlined"
                size="small"
                fullWidth
                value={technologieInput}
                onChange={(e) => setTechnologieInput(e.target.value)}
                onKeyPress={handleKeyPress}
              />
              <Button
                variant="outlined"
                size="small"
                onClick={addTechnologie}
                disabled={!technologieInput.trim()}
              >
                Ajouter
              </Button>
            </div>

            <div className="flex flex-wrap gap-1">
              {formData.technologie.map((tech) => (
                <Chip
                  key={tech}
                  label={tech}
                  size="small"
                  onDelete={() => removeTechnologie(tech)}
                  color="primary"
                />
              ))}
              {formData.technologie.length === 0 && (
                <span className="text-gray-400 text-xs italic">Ajoutez au moins une technologie</span>
              )}
            </div>
          </Paper>

          {/* SECTION 3: Conditions */}
          <Paper className="p-4 rounded-xl border border-gray-200 shadow-sm" elevation={0}>
            <h3 className="text-sm font-bold text-gray-700 uppercase mb-3">Conditions du stage</h3>
            <div className="space-y-4">
              <FormControl fullWidth size="small" required>
                <InputLabel id="remuneration-label">Type de rémunération</InputLabel>
                <Select
                  labelId="remuneration-label"
                  value={formData.remunerer}
                  label="Type de rémunération"
                  onChange={(e) => setFormData({ ...formData, remunerer: e.target.value })}
                >
                  {remunerationOptions.map(opt => (
                    <MenuItem key={opt.value} value={opt.value}>{opt.label}</MenuItem>
                  ))}
                </Select>
              </FormControl>

              <div className="p-1 px-3 bg-gray-50 rounded-lg flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">Stage déjà confirmé ?</span>
                <Checkbox
                  checked={formData.confirmation_stage}
                  onChange={(e) => setFormData({ ...formData, confirmation_stage: e.target.checked })}
                  size="small"
                />
              </div>
            </div>
          </Paper>

          {/* SECTION 4: Autres */}
          <Paper className="p-4 rounded-xl border border-gray-200 shadow-sm" elevation={0}>
            <div className="space-y-3">
              <TextField
                label="Comment postuler ?"
                variant="outlined"
                size="small"
                fullWidth
                multiline
                rows={2}
                value={formData.comment_Postuler}
                onChange={(e) => setFormData({ ...formData, comment_Postuler: e.target.value })}
              />
              <TextField
                label="Commentaires internes"
                variant="outlined"
                size="small"
                fullWidth
                multiline
                rows={1}
                placeholder="Notes privées..."
                value={formData.commentaires}
                onChange={(e) => setFormData({ ...formData, commentaires: e.target.value })}
              />
            </div>
          </Paper>

          {/* ACTIONS */}
          <div className="flex justify-end items-center gap-3 pt-4 border-t">
            <Button
              size="small"
              onClick={() => {
                if (onClose) onClose();
                else if (!isEmbedded) navigate('/admin/companies');
              }}
              disabled={loading}
              variant="text"
              sx={{ color: 'gray' }}
            >
              Annuler
            </Button>
            <Button
              type="submit"
              variant="contained"
              size="small"
              disabled={loading}
              sx={{ px: 4, py: 1, fontWeight: 'bold', boxShadow: 'none' }}
              startIcon={<Save size={16} />}
            >
              {loading ? 'Enregistrement...' : 'Enregistrer'}
            </Button>
          </div>
        </form>
      </div>
    </>
  );
};
