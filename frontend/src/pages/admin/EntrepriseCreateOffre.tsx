// import React, { useState, useEffect } from 'react';
// import { Plus, Save, FileText, CheckSquare, Mail, CheckCircle, XCircle } from 'lucide-react';
// import { useNavigate, useParams } from 'react-router-dom';
// import {
//   Button,
//   TextField,
//   Checkbox,
//   FormControlLabel,
//   Paper,
//   Chip,
//   Stack,
//   MenuItem,
//   Select,
//   InputLabel,
//   FormControl,
//   OutlinedInput,
//   Box,
// } from '@mui/material';
// import apiService from './apiserver';

// const EntrepriseCreateOffre: React.FC = () => {
//   const navigate = useNavigate();
//   const { idEntreprise } = useParams<{ idEntreprise: string }>();

//   const [technologieInput, setTechnologieInput] = useState('');
//   const [toast, setToast] = useState<{ message: string, type: 'success' | 'error' } | null>(null);
//   const [loading, setLoading] = useState(false);

//   const [formData, setFormData] = useState({
//     sujet_Stage: '',
//     description: '',
//     duree: '',
//     technologie: [] as string[],
//     confirmation_stage: true,
//     delivrables_attendus: '',
//     nbre_stagaire: 1,
//     remunerer: false,
//     comment_Postuler: '',
//     commentaires: '',
//     domaine: [] as string[],
//     niveauDemande: '',
//     status: 'Prive' as 'Prive' | 'Public',
//   });

//   const domainesOptions = [
//     { value: 'Informatique', label: 'Informatique' },
//     { value: 'Réseaux', label: 'Réseaux' },
//     { value: 'Sécurité', label: 'Sécurité' },
//   ];

//   const niveauxOptions = [
//     { value: 'L1', label: 'L1' },
//     { value: 'L2', label: 'L2' },
//     { value: 'L3', label: 'L3' },
//   ];

//   // ---------------- TOAST ----------------
//   useEffect(() => {
//     if (toast) {
//       const timer = setTimeout(() => {
//         setToast(null);
//       }, 5000); // Le toast disparaît après 5 secondes

//       return () => clearTimeout(timer);
//     }
//   }, [toast]);

//   const showToast = (message: string, type: 'success' | 'error') => {
//     setToast({ message, type });
//   };

//   // ---------------- TECHNOLOGIES ----------------
//   const addTechnologie = () => {
//     const trimmedInput = technologieInput.trim();
//     if (trimmedInput && !formData.technologie.includes(trimmedInput)) {
//       setFormData(prev => ({
//         ...prev,
//         technologie: [...prev.technologie, trimmedInput]
//       }));
//       setTechnologieInput('');
//     }
//   };

//   const removeTechnologie = (tech: string) => {
//     setFormData(prev => ({
//       ...prev,
//       technologie: prev.technologie.filter(t => t !== tech)
//     }));
//   };

//   const handleKeyPress = (e: React.KeyboardEvent) => {
//     if (e.key === 'Enter') {
//       e.preventDefault();
//       addTechnologie();
//     }
//   };

//   // ---------------- DOMAINES ----------------
//   const handleDomaineChange = (event: any) => {
//     const value = event.target.value;
//     setFormData(prev => ({
//       ...prev,
//       domaine: typeof value === 'string' ? value.split(',') : value,
//     }));
//   };

//   // ---------------- SUBMIT ----------------
//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
    
//     // Validation des champs requis
//     if (!formData.sujet_Stage.trim() || !formData.duree.trim() || !formData.description.trim()) {
//       showToast('Veuillez remplir tous les champs obligatoires', 'error');
//       return;
//     }

//     if (!idEntreprise) {
//       showToast("ID entreprise manquant !", 'error');
//       return;
//     }

//     try {
//       setLoading(true);
      
//       // Validation supplémentaire
//       if (formData.technologie.length === 0) {
//         showToast('Veuillez ajouter au moins une technologie', 'error');
//         return;
//       }

//       if (formData.domaine.length === 0) {
//         showToast('Veuillez sélectionner au moins un domaine', 'error');
//         return;
//       }

//       await apiService.createOffer({
//         ...formData,
//         entreprise: idEntreprise,
//       });
      
//       // Message de succès
//       showToast('Offre créée avec succès ! Redirection...', 'success');
      
//       // Redirection après 2 secondes pour laisser le temps de voir le message
//       setTimeout(() => {
//         navigate('admin/companies');
//       }, 2000);
      
//     } catch (err: any) {
//       console.error('Erreur lors de la création:', err);
      
//       // Message d'erreur personnalisé selon le type d'erreur
//       let errorMessage = 'Erreur lors de la création de l’offre';
      
//       if (err.response) {
//         // Erreur de réponse HTTP
//         if (err.response.status === 400) {
//           errorMessage = 'Données invalides. Veuillez vérifier les informations saisies.';
//         } else if (err.response.status === 401) {
//           errorMessage = 'Vous devez être connecté pour créer une offre.';
//         } else if (err.response.status === 403) {
//           errorMessage = 'Vous n\'avez pas les permissions nécessaires.';
//         } else if (err.response.status === 500) {
//           errorMessage = 'Erreur serveur. Veuillez réessayer plus tard.';
//         }
//       } else if (err.request) {
//         // Aucune réponse reçue
//         errorMessage = 'Problème de connexion. Vérifiez votre réseau.';
//       }
      
//       showToast(errorMessage, 'error');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
//       {/* TOAST NOTIFICATION */}
//       {toast && (
//         <div 
//           className={`fixed top-4 right-4 z-50 px-6 py-3 rounded-lg shadow-2xl flex items-center space-x-3 transition-all transform animate-in slide-in-from-right duration-300 ${
//             toast.type === 'success' 
//               ? 'bg-emerald-600 text-white border-l-4 border-emerald-700' 
//               : 'bg-red-600 text-white border-l-4 border-red-700'
//           }`}
//         >
//           {toast.type === 'success' ? (
//             <CheckCircle className="w-5 h-5 flex-shrink-0" />
//           ) : (
//             <XCircle className="w-5 h-5 flex-shrink-0" />
//           )}
//           <span className="font-medium">{toast.message}</span>
//           <button
//             onClick={() => setToast(null)}
//             className="ml-4 text-white/80 hover:text-white transition-colors"
//           >
//             <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
//             </svg>
//           </button>
//         </div>
//       )}

//       {/* HEADER */}
//       <div className="space-y-2">
//         <h1 className="text-3xl font-bold text-gray-900">Créer une offre de stage</h1>
//         <p className="text-gray-600">Remplissez les informations pour publier une nouvelle offre</p>
//       </div>

//       <form onSubmit={handleSubmit} className="space-y-6">
//         {/* SECTION 1: Infos Stage */}
//         <Paper className="p-6" elevation={3}>
//           <div className="flex items-center gap-2 mb-4">
//             <FileText className="text-blue-600 w-5 h-5" />
//             <h2 className="text-lg font-semibold">Informations du stage</h2>
//             <span className="text-red-500 ml-auto">* Champs obligatoires</span>
//           </div>
//           <div className="grid md:grid-cols-2 gap-4">
//             <TextField
//               label="Sujet du stage *"
//               variant="outlined"
//               fullWidth
//               required
//               error={!formData.sujet_Stage.trim()}
//               helperText={!formData.sujet_Stage.trim() ? "Ce champ est requis" : ""}
//               value={formData.sujet_Stage}
//               onChange={(e) => setFormData({ ...formData, sujet_Stage: e.target.value })}
//             />
            
//             <FormControl fullWidth>
//               <InputLabel id="domaine-label">Domaine *</InputLabel>
//               <Select
//                 labelId="domaine-label"
//                 multiple
//                 value={formData.domaine}
//                 onChange={handleDomaineChange}
//                 input={<OutlinedInput label="Domaine *" />}
//                 renderValue={(selected) => (
//                   <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
//                     {(selected as string[]).map((value) => (
//                       <Chip key={value} label={value} />
//                     ))}
//                   </Box>
//                 )}
//                 error={formData.domaine.length === 0}
//               >
//                 {domainesOptions.map((option) => (
//                   <MenuItem key={option.value} value={option.value}>
//                     {option.label}
//                   </MenuItem>
//                 ))}
//               </Select>
//               {formData.domaine.length === 0 && (
//                 <span className="text-red-500 text-xs mt-1 ml-3">Au moins un domaine est requis</span>
//               )}
//             </FormControl>

//             <TextField
//               label="Durée (ex: 3 mois) *"
//               variant="outlined"
//               fullWidth
//               required
//               error={!formData.duree.trim()}
//               helperText={!formData.duree.trim() ? "Ce champ est requis" : ""}
//               value={formData.duree}
//               onChange={(e) => setFormData({ ...formData, duree: e.target.value })}
//             />
            
//             <FormControl fullWidth>
//               <InputLabel id="niveau-label">Niveau demandé</InputLabel>
//               <Select
//                 labelId="niveau-label"
//                 value={formData.niveauDemande}
//                 label="Niveau demandé"
//                 onChange={(e) => setFormData({ ...formData, niveauDemande: e.target.value as string })}
//               >
//                 {niveauxOptions.map((option) => (
//                   <MenuItem key={option.value} value={option.value}>
//                     {option.label}
//                   </MenuItem>
//                 ))}
//               </Select>
//             </FormControl>
            
//             <TextField
//               label="Description détaillée *"
//               variant="outlined"
//               fullWidth
//               multiline
//               rows={4}
//               className="md:col-span-2"
//               required
//               error={!formData.description.trim()}
//               helperText={!formData.description.trim() ? "Ce champ est requis" : ""}
//               value={formData.description}
//               onChange={(e) => setFormData({ ...formData, description: e.target.value })}
//             />
            
//             <TextField
//               label="Délivrables attendus"
//               variant="outlined"
//               fullWidth
//               multiline
//               rows={2}
//               value={formData.delivrables_attendus}
//               onChange={(e) =>
//                 setFormData({ ...formData, delivrables_attendus: e.target.value })
//               }
//             />
            
//             <TextField
//               label="Nombre de stagiaires"
//               type="number"
//               variant="outlined"
//               fullWidth
//               inputProps={{ min: 1 }}
//               value={formData.nbre_stagaire}
//               onChange={(e) =>
//                 setFormData({ ...formData, nbre_stagaire: Number(e.target.value) })
//               }
//             />
            
//             <FormControl fullWidth>
//               <InputLabel id="status-label">Statut</InputLabel>
//               <Select
//                 labelId="status-label"
//                 value={formData.status}
//                 label="Statut"
//                 onChange={(e) => setFormData({ ...formData, status: e.target.value as 'Prive' | 'Public' })}
//               >
//                 <MenuItem value="Prive">Privé</MenuItem>
//                 <MenuItem value="Public">Public</MenuItem>
//               </Select>
//             </FormControl>
//           </div>
//         </Paper>

//         {/* SECTION 2: Technologies */}
//         <Paper className="p-6" elevation={3}>
//           <div className="flex items-center gap-2 mb-4">
//             <Plus className="w-5 h-5 text-green-600" />
//             <h2 className="text-lg font-semibold">Technologies *</h2>
//             {formData.technologie.length === 0 && (
//               <span className="text-red-500 text-sm">Au moins une technologie est requise</span>
//             )}
//           </div>
//           <div className="flex gap-2 mb-3">
//             <TextField
//               label="Ajouter une technologie"
//               variant="outlined"
//               fullWidth
//               value={technologieInput}
//               onChange={(e) => setTechnologieInput(e.target.value)}
//               onKeyPress={handleKeyPress}
//             />
//             <Button 
//               variant="contained" 
//               color="primary" 
//               onClick={addTechnologie}
//               disabled={!technologieInput.trim()}
//             >
//               Ajouter
//             </Button>
//           </div>
//           <Stack direction="row" spacing={1} flexWrap="wrap">
//             {formData.technologie.length > 0 ? (
//               formData.technologie.map((tech) => (
//                 <Chip
//                   key={tech}
//                   label={tech}
//                   onDelete={() => removeTechnologie(tech)}
//                   color="primary"
//                   className="mb-2"
//                 />
//               ))
//             ) : (
//               <div className="text-gray-500 italic p-2">
//                 Aucune technologie ajoutée. Veuillez en ajouter au moins une.
//               </div>
//             )}
//           </Stack>
//         </Paper>

//         {/* SECTION 3: Conditions */}
//         <Paper className="p-6" elevation={3}>
//           <div className="flex items-center gap-2 mb-4">
//             <CheckSquare className="text-green-600 w-5 h-5" />
//             <h2 className="text-lg font-semibold">Conditions</h2>
//           </div>
//           <FormControlLabel
//             control={
//               <Checkbox
//                 checked={formData.remunerer}
//                 onChange={(e) => setFormData({ ...formData, remunerer: e.target.checked })}
//               />
//             }
//             label="Stage rémunéré"
//           />
//           <FormControlLabel
//             control={
//               <Checkbox
//                 checked={formData.confirmation_stage}
//                 onChange={(e) =>
//                   setFormData({ ...formData, confirmation_stage: e.target.checked })
//                 }
//               />
//             }
//             label="Stage déjà confirmé"
//           />
//         </Paper>

//         {/* SECTION 4: Commentaires */}
//         <Paper className="p-6" elevation={3}>
//           <div className="flex items-center gap-2 mb-4">
//             <Mail className="text-purple-600 w-5 h-5" />
//             <h2 className="text-lg font-semibold">Informations complémentaires</h2>
//           </div>
//           <TextField
//             label="Comment postuler ?"
//             variant="outlined"
//             fullWidth
//             multiline
//             rows={3}
//             value={formData.comment_Postuler}
//             onChange={(e) => setFormData({ ...formData, comment_Postuler: e.target.value })}
//           />
//           <TextField
//             label="Commentaires internes"
//             variant="outlined"
//             fullWidth
//             multiline
//             rows={2}
//             value={formData.commentaires}
//             onChange={(e) => setFormData({ ...formData, commentaires: e.target.value })}
//             className="mt-3"
//           />
//         </Paper>

//         {/* ACTIONS */}
//         <div className="flex justify-end gap-4">
//           <Button
//             variant="outlined"
//             color="secondary"
//             onClick={() => navigate('/entreprise/offres')}
//             disabled={loading}
//           >
//             Annuler
//           </Button>
//           <Button
//             type="submit"
//             variant="contained"
//             color="primary"
//             startIcon={<Save />}
//             disabled={loading}
//             className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800"
//           >
//             {loading ? 'Publication en cours...' : 'Publier l’offre'}
//           </Button>
//         </div>
//       </form>
//     </div>
//   );
// };

// export default EntrepriseCreateOffre;


import React, { useState, useEffect } from 'react';
import { Plus, Save, FileText, CheckSquare, Mail, CheckCircle, XCircle } from 'lucide-react';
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

export const EntrepriseCreateOffre: React.FC = () => {
  const navigate = useNavigate();
  const { idEntreprise } = useParams<{ idEntreprise: string }>();

  const [technologieInput, setTechnologieInput] = useState('');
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
    domaine: [] as string[],
    niveauDemande: '',
    status: 'Prive' as 'Prive' | 'Public',
  });

  const domainesOptions = [
    { value: 'Informatique', label: 'Informatique' },
    { value: 'Réseaux', label: 'Réseaux' },
    { value: 'Sécurité', label: 'Sécurité' },
  ];

  const niveauxOptions = [
    { value: 'L1', label: 'L1' },
    { value: 'L2', label: 'L2' },
    { value: 'L3', label: 'L3' },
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
    
    // Validation du formulaire
    if (!validateForm()) {
      return;
    }

    if (!idEntreprise) {
      showErrorToast("ID entreprise manquant !");
      return;
    }

    try {
      setLoading(true);
      const loadingToast = showLoadingToast('Création de l\'offre en cours...');
      
      await apiService.createOffer({
        ...formData,
        entreprise: idEntreprise,
      });
      
      toast.dismiss(loadingToast);
      showSuccessToast('Offre créée avec succès !');
      
      // Redirection après 2 secondes
      setTimeout(() => {
        navigate('/admin/companies');
      }, 2000);
      
    } catch (err: any) {
      console.error('Erreur lors de la création:', err);
      
      let errorMessage = 'Erreur lors de la création de l\'offre';
      
      if (err.response) {
        if (err.response.status === 400) {
          errorMessage = 'Données invalides. Veuillez vérifier les informations saisies.';
        } else if (err.response.status === 401) {
          errorMessage = 'Vous devez être connecté pour créer une offre.';
        } else if (err.response.status === 403) {
          errorMessage = 'Vous n\'avez pas les permissions nécessaires.';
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

  return (
    <>
      {/* Toast Container */}
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />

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
              <span className="text-red-500 ml-auto">* Champs obligatoires</span>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <TextField
                label="Sujet du stage *"
                variant="outlined"
                fullWidth
                required
                error={!formData.sujet_Stage.trim()}
                helperText={!formData.sujet_Stage.trim() ? "Ce champ est requis" : ""}
                value={formData.sujet_Stage}
                onChange={(e) => setFormData({ ...formData, sujet_Stage: e.target.value })}
              />
              
              <FormControl fullWidth>
                <InputLabel id="domaine-label">Domaine *</InputLabel>
                <Select
                  labelId="domaine-label"
                  multiple
                  value={formData.domaine}
                  onChange={handleDomaineChange}
                  input={<OutlinedInput label="Domaine *" />}
                  renderValue={(selected) => (
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                      {(selected as string[]).map((value) => (
                        <Chip key={value} label={value} />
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
                {formData.domaine.length === 0 && (
                  <span className="text-red-500 text-xs mt-1 ml-3">Au moins un domaine est requis</span>
                )}
              </FormControl>

              <TextField
                label="Durée (ex: 3 mois) *"
                variant="outlined"
                fullWidth
                required
                error={!formData.duree.trim()}
                helperText={!formData.duree.trim() ? "Ce champ est requis" : ""}
                value={formData.duree}
                onChange={(e) => setFormData({ ...formData, duree: e.target.value })}
              />
              
              <FormControl fullWidth>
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
                label="Description détaillée *"
                variant="outlined"
                fullWidth
                multiline
                rows={4}
                className="md:col-span-2"
                required
                error={!formData.description.trim()}
                helperText={!formData.description.trim() ? "Ce champ est requis" : ""}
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
                inputProps={{ min: 1 }}
                value={formData.nbre_stagaire}
                onChange={(e) =>
                  setFormData({ ...formData, nbre_stagaire: Number(e.target.value) })
                }
              />
              
              <FormControl fullWidth>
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
          </Paper>

          {/* SECTION 2: Technologies */}
          <Paper className="p-6" elevation={3}>
            <div className="flex items-center gap-2 mb-4">
              <Plus className="w-5 h-5 text-green-600" />
              <h2 className="text-lg font-semibold">Technologies *</h2>
              {formData.technologie.length === 0 && (
                <span className="text-red-500 text-sm">Au moins une technologie est requise</span>
              )}
            </div>
            <div className="flex gap-2 mb-3">
              <TextField
                label="Ajouter une technologie"
                variant="outlined"
                fullWidth
                value={technologieInput}
                onChange={(e) => setTechnologieInput(e.target.value)}
                onKeyPress={handleKeyPress}
              />
              <Button 
                variant="contained" 
                color="primary" 
                onClick={addTechnologie}
                disabled={!technologieInput.trim()}
              >
                Ajouter
              </Button>
            </div>
            <Stack direction="row" spacing={1} flexWrap="wrap">
              {formData.technologie.length > 0 ? (
                formData.technologie.map((tech) => (
                  <Chip
                    key={tech}
                    label={tech}
                    onDelete={() => removeTechnologie(tech)}
                    color="primary"
                    className="mb-2"
                  />
                ))
              ) : (
                <div className="text-gray-500 italic p-2">
                  Aucune technologie ajoutée. Veuillez en ajouter au moins une.
                </div>
              )}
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
              onClick={() => {
                showInfoToast('Création annulée');
                navigate('/entreprise/offres');
              }}
              disabled={loading}
            >
              Annuler
            </Button>
            <Button
              type="submit"
              variant="contained"
              color="primary"
              startIcon={<Save />}
              disabled={loading}
              className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800"
            >
              {loading ? 'Publication en cours...' : 'Publier l\'offre'}
            </Button>
          </div>
        </form>
      </div>
    </>
  );
};