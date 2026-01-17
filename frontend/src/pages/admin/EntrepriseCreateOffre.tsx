import React, { useState } from 'react';
import { Plus, X, Save, FileText, CheckSquare, Mail } from 'lucide-react';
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
} from '@mui/material';
import apiService from './apiserver';

const EntrepriseCreateOffre: React.FC = () => {
  const navigate = useNavigate();
  const { idEntreprise } = useParams<{ idEntreprise: string }>(); // récupération ID entreprise

  const [technologieInput, setTechnologieInput] = useState('');
  const [technologiesList, setTechnologiesList] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    sujet_Stage: '',
    description: '',
    duree: '',
    technologie: [] as string[],
    confirmation_stage: true,
    delivrables_attendus: '',
    nbre_stagaire: 1,
    remunerer: false,
    comment_Postuler: '',
    commentaires: '',
    domaine: '',
    niveauDemande: '',
    status: 'Prive' as 'Prive' | 'Public',
  });

  // ---------------- TECHNOLOGIES ----------------
  const addTechnologie = () => {
    if (technologieInput.trim() && !technologiesList.includes(technologieInput.trim())) {
      setTechnologiesList([...technologiesList, technologieInput.trim()]);
      setTechnologieInput('');
    }
  };

  const removeTechnologie = (tech: string) => {
    setTechnologiesList(technologiesList.filter(t => t !== tech));
  };

  // ---------------- SUBMIT ----------------
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!idEntreprise) {
      alert("ID entreprise manquant !");
      return;
    }

    try {
      setLoading(true);
      await apiService.createOffer({
        ...formData,
        technologie: technologiesList,
        entreprise: idEntreprise, // envoi de l'entreprise
      });
      navigate('/entreprise/offres');
    } catch (err) {
      console.error(err);
      alert('Erreur lors de la création de l’offre');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">

      {/* HEADER */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-gray-900">Créer une offre de stage</h1>
        <p className="text-gray-600">Remplissez les informations pour publier une nouvelle offre</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">

        {/* SECTION 1: Infos Stage */}
        <Paper className="p-6" elevation={3}>
          <div className="flex items-center gap-2 mb-4">
            <FileText className="text-blue-600 w-5 h-5" />
            <h2 className="text-lg font-semibold">Informations du stage</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <TextField
              label="Sujet du stage"
              variant="outlined"
              fullWidth
              required
              value={formData.sujet_Stage}
              onChange={(e) => setFormData({ ...formData, sujet_Stage: e.target.value })}
            />
            <TextField
              label="Domaine"
              variant="outlined"
              fullWidth
              required
              value={formData.domaine}
              onChange={(e) => setFormData({ ...formData, domaine: e.target.value })}
            />
            <TextField
              label="Durée (ex: 3 mois)"
              variant="outlined"
              fullWidth
              required
              value={formData.duree}
              onChange={(e) => setFormData({ ...formData, duree: e.target.value })}
            />
            <TextField
              select
              label="Niveau demandé"
              variant="outlined"
              fullWidth
              value={formData.niveauDemande}
              onChange={(e) =>
                setFormData({ ...formData, niveauDemande: e.target.value as any })
              }
            >
              <MenuItem value="1">L1</MenuItem>
              <MenuItem value="2">L2</MenuItem>
              <MenuItem value="3">L3</MenuItem>
            </TextField>
            <TextField
              label="Description détaillée"
              variant="outlined"
              fullWidth
              multiline
              rows={4}
              className="md:col-span-2"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            />
            <TextField
              label="Délivrables attendus"
              variant="outlined"
              fullWidth
              multiline
              rows={2}
              value={formData.delivrables_attendus}
              onChange={(e) =>
                setFormData({ ...formData, delivrables_attendus: e.target.value })
              }
            />
            <TextField
              label="Nombre de stagiaires"
              type="number"
              variant="outlined"
              fullWidth
              value={formData.nbre_stagaire}
              onChange={(e) =>
                setFormData({ ...formData, nbre_stagaire: Number(e.target.value) })
              }
            />
            <TextField
              select
              label="Statut"
              variant="outlined"
              fullWidth
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
            >
              <MenuItem value="Prive">Privé</MenuItem>
              <MenuItem value="Public">Public</MenuItem>
            </TextField>
          </div>
        </Paper>

        {/* SECTION 2: Technologies */}
        <Paper className="p-6" elevation={3}>
          <div className="flex items-center gap-2 mb-4">
            <Plus className="w-5 h-5 text-green-600" />
            <h2 className="text-lg font-semibold">Technologies</h2>
          </div>
          <div className="flex gap-2 mb-3">
            <TextField
              label="Ajouter une technologie"
              variant="outlined"
              fullWidth
              value={technologieInput}
              onChange={(e) => setTechnologieInput(e.target.value)}
            />
            <Button variant="contained" color="primary" onClick={addTechnologie}>
              Ajouter
            </Button>
          </div>
          <Stack direction="row" spacing={1} flexWrap="wrap">
            {technologiesList.map((tech) => (
              <Chip
                key={tech}
                label={tech}
                onDelete={() => removeTechnologie(tech)}
                color="primary"
                className="mb-2"
              />
            ))}
          </Stack>
        </Paper>

        {/* SECTION 3: Conditions */}
        <Paper className="p-6" elevation={3}>
          <div className="flex items-center gap-2 mb-4">
            <CheckSquare className="text-green-600 w-5 h-5" />
            <h2 className="text-lg font-semibold">Conditions</h2>
          </div>
          <FormControlLabel
            control={
              <Checkbox
                checked={formData.remunerer}
                onChange={(e) => setFormData({ ...formData, remunerer: e.target.checked })}
              />
            }
            label="Stage rémunéré"
          />
          <FormControlLabel
            control={
              <Checkbox
                checked={formData.confirmation_stage}
                onChange={(e) =>
                  setFormData({ ...formData, confirmation_stage: e.target.checked })
                }
              />
            }
            label="Stage déjà confirmé"
          />
        </Paper>

        {/* SECTION 4: Commentaires */}
        <Paper className="p-6" elevation={3}>
          <div className="flex items-center gap-2 mb-4">
            <Mail className="text-purple-600 w-5 h-5" />
            <h2 className="text-lg font-semibold">Informations complémentaires</h2>
          </div>
          <TextField
            label="Comment postuler ?"
            variant="outlined"
            fullWidth
            multiline
            rows={3}
            value={formData.comment_Postuler}
            onChange={(e) => setFormData({ ...formData, comment_Postuler: e.target.value })}
          />
          <TextField
            label="Commentaires internes"
            variant="outlined"
            fullWidth
            multiline
            rows={2}
            value={formData.commentaires}
            onChange={(e) => setFormData({ ...formData, commentaires: e.target.value })}
            className="mt-3"
          />
        </Paper>

        {/* ACTIONS */}
        <div className="flex justify-end gap-4">
          <Button
            variant="outlined"
            color="secondary"
            onClick={() => navigate('/entreprise/offres')}
          >
            Annuler
          </Button>
          <Button
            type="submit"
            variant="contained"
            color="primary"
            startIcon={<Save />}
            disabled={loading}
          >
            Publier l’offre
          </Button>
        </div>
      </form>
    </div>
  );
};

export default EntrepriseCreateOffre;
