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
// import { ToastContainer, toast } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';

// interface EntrepriseCreateOffreProps {
//   offerId?: number;
//   onClose?: () => void;
//   isEmbedded?: boolean;
// }

// export const EntrepriseCreateOffre: React.FC<EntrepriseCreateOffreProps> = ({ offerId, onClose, isEmbedded = false }) => {
//   const navigate = useNavigate();
//   const params = useParams<{ idEntreprise: string }>();
//   // Use params.idEntreprise if not embedded, or if we want to default to it. 
//   // But if editing an existing offer, the entreprise ID is in the offer data.
//   const idEntreprise = params.idEntreprise;

//   const [technologieInput, setTechnologieInput] = useState('');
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

//   useEffect(() => {
//     if (offerId) {
//       const fetchOfferDetails = async () => {
//         try {
//           setLoading(true);
//           const data: any = await apiService.getOffer(offerId);
//           // Map API data to form data
//           setFormData({
//             sujet_Stage: data.sujet_Stage || '',
//             description: data.description || '',
//             duree: data.duree || '',
//             technologie: Array.isArray(data.technologie) ? data.technologie : (data.technologie ? [data.technologie] : []),
//             confirmation_stage: data.confirmation_stage ?? true,
//             delivrables_attendus: data.delivrables_attendus || '',
//             nbre_stagaire: data.nbre_stagaire || 1,
//             remunerer: data.remunerer || false,
//             comment_Postuler: data.comment_Postuler || '',
//             commentaires: data.commentaires || '',
//             domaine: Array.isArray(data.domaine) ? data.domaine : (data.domaine ? [data.domaine] : []),
//             niveauDemande: data.niveauDemande || '',
//             status: (data.status === 'public' || data.status === 'Public') ? 'Public' : 'Prive',
//           });
//           // Assuming backend returns technologies as list or we need to parse them
//         } catch (err) {
//           console.error("Failed to fetch offer", err);
//           showErrorToast("Erreur lors du chargement de l'offre");
//         } finally {
//           setLoading(false);
//         }
//       };
//       fetchOfferDetails();
//     }
//   }, [offerId]);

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

//   // ---------------- FONCTIONS TOAST ----------------
//   const showSuccessToast = (message: string) => {
//     toast.success(message, {
//       icon: () => <CheckCircle className="w-5 h-5" />,
//     });
//   };

//   const showErrorToast = (message: string) => {
//     toast.error(message, {
//       icon: () => <XCircle className="w-5 h-5" />,
//     });
//   };

//   const showInfoToast = (message: string) => {
//     toast.info(message);
//   };

//   const showLoadingToast = (message: string) => {
//     return toast.loading(message);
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
//       showInfoToast(`Technologie "${trimmedInput}" ajoutée`);
//     }
//   };

//   const removeTechnologie = (tech: string) => {
//     setFormData(prev => ({
//       ...prev,
//       technologie: prev.technologie.filter(t => t !== tech)
//     }));
//     showInfoToast(`Technologie "${tech}" supprimée`);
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

//   // ---------------- VALIDATION ----------------
//   const validateForm = () => {
//     if (!formData.sujet_Stage.trim()) {
//       showErrorToast('Le sujet du stage est requis');
//       return false;
//     }

//     if (!formData.description.trim()) {
//       showErrorToast('La description est requise');
//       return false;
//     }

//     if (!formData.duree.trim()) {
//       showErrorToast('La durée du stage est requise');
//       return false;
//     }

//     if (formData.technologie.length === 0) {
//       showErrorToast('Veuillez ajouter au moins une technologie');
//       return false;
//     }

//     if (formData.domaine.length === 0) {
//       showErrorToast('Veuillez sélectionner au moins un domaine');
//       return false;
//     }

//     return true;
//   };

//   // ---------------- SUBMIT ----------------
//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();

//     // Validation du formulaire
//     if (!validateForm()) {
//       return;
//     }

//     if (!idEntreprise) {
//       showErrorToast("ID entreprise manquant !");
//       return;
//     }

//     try {
//       setLoading(true);
//       const loadingToast = showLoadingToast('Création de l\'offre en cours...');

//       await apiService.createOffer({
//         ...formData,
//         entreprise: idEntreprise,
//       });

//       toast.dismiss(loadingToast);
//       showSuccessToast('Offre créée avec succès !');

//       // Redirection après 2 secondes
//       setTimeout(() => {
//         navigate('/admin/companies');
//       }, 2000);

//     } catch (err: any) {
//       console.error('Erreur lors de la création:', err);

//       let errorMessage = 'Erreur lors de la création de l\'offre';

//       if (err.response) {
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
//         errorMessage = 'Problème de connexion. Vérifiez votre réseau.';
//       }

//       showErrorToast(errorMessage);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <>
//       {/* Toast Container */}
//       <ToastContainer
//         position="top-right"
//         autoClose={5000}
//         hideProgressBar={false}
//         newestOnTop={false}
//         closeOnClick
//         rtl={false}
//         pauseOnFocusLoss
//         draggable
//         pauseOnHover
//         theme="light"
//       />

//       <div className={`${isEmbedded ? 'p-4' : 'max-w-5xl mx-auto px-4 py-8'} space-y-8`}>
//         {/* HEADER */}
//         {!isEmbedded && (
//           <div className="space-y-2">
//             <h1 className="text-3xl font-bold text-gray-900">Créer une offre de stage</h1>
//             <p className="text-gray-600">Remplissez les informations pour publier une nouvelle offre</p>
//           </div>
//         )}

//         <form onSubmit={handleSubmit} className="space-y-6">
//           {/* SECTION 1: Infos Stage */}
//           <Paper className="p-6" elevation={3}>
//             <div className="flex items-center gap-2 mb-4">
//               <FileText className="text-blue-600 w-5 h-5" />
//               <h2 className="text-lg font-semibold">Informations du stage</h2>
//               <span className="text-red-500 ml-auto">* Champs obligatoires</span>
//             </div>
//             <div className="grid md:grid-cols-2 gap-4">
//               <TextField
//                 label="Sujet du stage *"
//                 variant="outlined"
//                 fullWidth
//                 required
//                 error={!formData.sujet_Stage.trim()}
//                 helperText={!formData.sujet_Stage.trim() ? "Ce champ est requis" : ""}
//                 value={formData.sujet_Stage}
//                 onChange={(e) => setFormData({ ...formData, sujet_Stage: e.target.value })}
//               />

//               <FormControl fullWidth>
//                 <InputLabel id="domaine-label">Domaine *</InputLabel>
//                 <Select
//                   labelId="domaine-label"
//                   multiple
//                   value={formData.domaine}
//                   onChange={handleDomaineChange}
//                   input={<OutlinedInput label="Domaine *" />}
//                   renderValue={(selected) => (
//                     <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
//                       {(selected as string[]).map((value) => (
//                         <Chip key={value} label={value} />
//                       ))}
//                     </Box>
//                   )}
//                   error={formData.domaine.length === 0}
//                 >
//                   {domainesOptions.map((option) => (
//                     <MenuItem key={option.value} value={option.value}>
//                       {option.label}
//                     </MenuItem>
//                   ))}
//                 </Select>
//                 {formData.domaine.length === 0 && (
//                   <span className="text-red-500 text-xs mt-1 ml-3">Au moins un domaine est requis</span>
//                 )}
//               </FormControl>

//               <TextField
//                 label="Durée (ex: 3 mois) *"
//                 variant="outlined"
//                 fullWidth
//                 required
//                 error={!formData.duree.trim()}
//                 helperText={!formData.duree.trim() ? "Ce champ est requis" : ""}
//                 value={formData.duree}
//                 onChange={(e) => setFormData({ ...formData, duree: e.target.value })}
//               />

//               <FormControl fullWidth>
//                 <InputLabel id="niveau-label">Niveau demandé</InputLabel>
//                 <Select
//                   labelId="niveau-label"
//                   value={formData.niveauDemande}
//                   label="Niveau demandé"
//                   onChange={(e) => setFormData({ ...formData, niveauDemande: e.target.value as string })}
//                 >
//                   {niveauxOptions.map((option) => (
//                     <MenuItem key={option.value} value={option.value}>
//                       {option.label}
//                     </MenuItem>
//                   ))}
//                 </Select>
//               </FormControl>

//               <TextField
//                 label="Description détaillée *"
//                 variant="outlined"
//                 fullWidth
//                 multiline
//                 rows={4}
//                 className="md:col-span-2"
//                 required
//                 error={!formData.description.trim()}
//                 helperText={!formData.description.trim() ? "Ce champ est requis" : ""}
//                 value={formData.description}
//                 onChange={(e) => setFormData({ ...formData, description: e.target.value })}
//               />

//               <TextField
//                 label="Délivrables attendus"
//                 variant="outlined"
//                 fullWidth
//                 multiline
//                 rows={2}
//                 value={formData.delivrables_attendus}
//                 onChange={(e) =>
//                   setFormData({ ...formData, delivrables_attendus: e.target.value })
//                 }
//               />

//               <TextField
//                 label="Nombre de stagiaires"
//                 type="number"
//                 variant="outlined"
//                 fullWidth
//                 inputProps={{ min: 1 }}
//                 value={formData.nbre_stagaire}
//                 onChange={(e) =>
//                   setFormData({ ...formData, nbre_stagaire: Number(e.target.value) })
//                 }
//               />

//               <FormControl fullWidth>
//                 <InputLabel id="status-label">Statut</InputLabel>
//                 <Select
//                   labelId="status-label"
//                   value={formData.status}
//                   label="Statut"
//                   onChange={(e) => setFormData({ ...formData, status: e.target.value as 'Prive' | 'Public' })}
//                 >
//                   <MenuItem value="Prive">Privé</MenuItem>
//                   <MenuItem value="Public">Public</MenuItem>
//                 </Select>
//               </FormControl>
//             </div>
//           </Paper>

//           {/* SECTION 2: Technologies */}
//           <Paper className="p-6" elevation={3}>
//             <div className="flex items-center gap-2 mb-4">
//               <Plus className="w-5 h-5 text-green-600" />
//               <h2 className="text-lg font-semibold">Technologies *</h2>
//               {formData.technologie.length === 0 && (
//                 <span className="text-red-500 text-sm">Au moins une technologie est requise</span>
//               )}
//             </div>
//             <div className="flex gap-2 mb-3">
//               <TextField
//                 label="Ajouter une technologie"
//                 variant="outlined"
//                 fullWidth
//                 value={technologieInput}
//                 onChange={(e) => setTechnologieInput(e.target.value)}
//                 onKeyPress={handleKeyPress}
//               />
//               <Button
//                 variant="contained"
//                 color="primary"
//                 onClick={addTechnologie}
//                 disabled={!technologieInput.trim()}
//               >
//                 Ajouter
//               </Button>
//             </div>
//             <Stack direction="row" spacing={1} flexWrap="wrap">
//               {formData.technologie.length > 0 ? (
//                 formData.technologie.map((tech) => (
//                   <Chip
//                     key={tech}
//                     label={tech}
//                     onDelete={() => removeTechnologie(tech)}
//                     color="primary"
//                     className="mb-2"
//                   />
//                 ))
//               ) : (
//                 <div className="text-gray-500 italic p-2">
//                   Aucune technologie ajoutée. Veuillez en ajouter au moins une.
//                 </div>
//               )}
//             </Stack>
//           </Paper>

//           {/* SECTION 3: Conditions */}
//           <Paper className="p-6" elevation={3}>
//             <div className="flex items-center gap-2 mb-4">
//               <CheckSquare className="text-green-600 w-5 h-5" />
//               <h2 className="text-lg font-semibold">Conditions</h2>
//             </div>
//             <FormControlLabel
//               control={
//                 <Checkbox
//                   checked={formData.remunerer}
//                   onChange={(e) => setFormData({ ...formData, remunerer: e.target.checked })}
//                 />
//               }
//               label="Stage rémunéré"
//             />
//             <FormControlLabel
//               control={
//                 <Checkbox
//                   checked={formData.confirmation_stage}
//                   onChange={(e) =>
//                     setFormData({ ...formData, confirmation_stage: e.target.checked })
//                   }
//                 />
//               }
//               label="Stage déjà confirmé"
//             />
//           </Paper>

//           {/* SECTION 4: Commentaires */}
//           <Paper className="p-6" elevation={3}>
//             <div className="flex items-center gap-2 mb-4">
//               <Mail className="text-purple-600 w-5 h-5" />
//               <h2 className="text-lg font-semibold">Informations complémentaires</h2>
//             </div>
//             <TextField
//               label="Comment postuler ?"
//               variant="outlined"
//               fullWidth
//               multiline
//               rows={3}
//               value={formData.comment_Postuler}
//               onChange={(e) => setFormData({ ...formData, comment_Postuler: e.target.value })}
//             />
//             <TextField
//               label="Commentaires internes"
//               variant="outlined"
//               fullWidth
//               multiline
//               rows={2}
//               value={formData.commentaires}
//               onChange={(e) => setFormData({ ...formData, commentaires: e.target.value })}
//               className="mt-3"
//             />
//           </Paper>

//           {/* ACTIONS */}
//           <div className="flex justify-end gap-4">
//             <Button
//               variant="outlined"
//               color="secondary"
//               onClick={() => {
//                 if (isEmbedded && onClose) {
//                   onClose();
//                 } else {
//                   showInfoToast('Création annulée');
//                   navigate('/entreprise/offres');
//                 }
//               }}
//               disabled={loading}
//             >
//               {isEmbedded ? 'Fermer' : 'Annuler'}
//             </Button>
//             <Button
//               type="submit"
//               variant="contained"
//               color="primary"
//               startIcon={<Save />}
//               disabled={loading}
//               className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800"
//             >
//               {loading ? 'Publication en cours...' : 'Publier l\'offre'}
//             </Button>
//           </div>
//         </form>
//       </div>
//     </>
//   );
// };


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
    remunerer: false,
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
            remunerer: data.remunerer || false,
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
      <div className="space-y-6 p-4">
        {/* HEADER Mode lecture seule */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-900">
              Détails de l'offre
            </h2>
            <Chip 
              label={formData.status === 'Public' ? 'Public' : 'Privé'}
              color={formData.status === 'Public' ? 'success' : 'default'}
              size="small"
            />
          </div>
          <p className="text-gray-600">
            Informations en lecture seule
          </p>
        </div>

        {/* SECTION 1: Infos Stage */}
        <Paper className="p-4" elevation={0} sx={{ backgroundColor: '#f9fafb', border: '1px solid #e5e7eb' }}>
          <div className="flex items-center gap-2 mb-3">
            <FileText className="text-blue-600 w-5 h-5" />
            <h3 className="text-md font-semibold">Informations du stage</h3>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-500 mb-1">Sujet du stage</label>
              <div className="text-gray-900 font-medium p-2 bg-white rounded border">
                {formData.sujet_Stage || 'Non spécifié'}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-500 mb-1">Domaine(s)</label>
                <div className="flex flex-wrap gap-1 p-2 bg-white rounded border">
                  {formData.domaine.length > 0 ? (
                    formData.domaine.map((domaine, index) => (
                      <Chip key={index} label={domaine} size="small" className="m-1" />
                    ))
                  ) : (
                    <span className="text-gray-500">Non spécifié</span>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-500 mb-1">Durée</label>
                <div className="text-gray-900 p-2 bg-white rounded border">
                  {formData.duree || 'Non spécifié'}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-500 mb-1">Niveau demandé</label>
                <div className="text-gray-900 p-2 bg-white rounded border">
                  {formData.niveauDemande || 'Non spécifié'}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-500 mb-1">Nombre de stagiaires</label>
                <div className="text-gray-900 p-2 bg-white rounded border">
                  {formData.nbre_stagaire}
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-500 mb-1">Description détaillée</label>
              <div className="text-gray-700 p-3 bg-white rounded border min-h-[100px]">
                {formData.description || 'Aucune description fournie'}
              </div>
            </div>

            {formData.delivrables_attendus && (
              <div>
                <label className="block text-sm font-medium text-gray-500 mb-1">Délivrables attendus</label>
                <div className="text-gray-700 p-3 bg-white rounded border">
                  {formData.delivrables_attendus}
                </div>
              </div>
            )}
          </div>
        </Paper>

        {/* SECTION 2: Technologies */}
        <Paper className="p-4" elevation={0} sx={{ backgroundColor: '#f9fafb', border: '1px solid #e5e7eb' }}>
          <div className="flex items-center gap-2 mb-3">
            <Plus className="text-green-600 w-5 h-5" />
            <h3 className="text-md font-semibold">Technologies</h3>
          </div>
          
          <div className="flex flex-wrap gap-1 p-2">
            {formData.technologie.length > 0 ? (
              formData.technologie.map((tech, index) => (
                <Chip
                  key={index}
                  label={tech}
                  color="primary"
                  variant="outlined"
                  className="m-1"
                />
              ))
            ) : (
              <div className="text-gray-500 italic p-2">
                Aucune technologie spécifiée
              </div>
            )}
          </div>
        </Paper>

        {/* SECTION 3: Conditions */}
        <Paper className="p-4" elevation={0} sx={{ backgroundColor: '#f9fafb', border: '1px solid #e5e7eb' }}>
          <div className="flex items-center gap-2 mb-3">
            <CheckSquare className="text-green-600 w-5 h-5" />
            <h3 className="text-md font-semibold">Conditions</h3>
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Checkbox checked={formData.remunerer} disabled />
              <span className="text-gray-700">Stage rémunéré: {formData.remunerer ? 'Oui' : 'Non'}</span>
            </div>
            <div className="flex items-center gap-2">
              <Checkbox checked={formData.confirmation_stage} disabled />
              <span className="text-gray-700">Stage déjà confirmé: {formData.confirmation_stage ? 'Oui' : 'Non'}</span>
            </div>
          </div>
        </Paper>

        {/* SECTION 4: Commentaires */}
        {(formData.comment_Postuler || formData.commentaires) && (
          <Paper className="p-4" elevation={0} sx={{ backgroundColor: '#f9fafb', border: '1px solid #e5e7eb' }}>
            <div className="flex items-center gap-2 mb-3">
              <Mail className="text-purple-600 w-5 h-5" />
              <h3 className="text-md font-semibold">Informations complémentaires</h3>
            </div>
            
            <div className="space-y-3">
              {formData.comment_Postuler && (
                <div>
                  <label className="block text-sm font-medium text-gray-500 mb-1">Comment postuler ?</label>
                  <div className="text-gray-700 p-3 bg-white rounded border">
                    {formData.comment_Postuler}
                  </div>
                </div>
              )}
              
              {formData.commentaires && (
                <div>
                  <label className="block text-sm font-medium text-gray-500 mb-1">Commentaires internes</label>
                  <div className="text-gray-700 p-3 bg-white rounded border">
                    {formData.commentaires}
                  </div>
                </div>
              )}
            </div>
          </Paper>
        )}
      </div>
    );
  }

  // Rendu normal (mode édition)
  return (
    <>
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

      <div className={`${isEmbedded ? 'p-4' : 'max-w-5xl mx-auto px-4 py-8'} space-y-8`}>
        {/* HEADER */}
        {!isEmbedded && (
          <div className="space-y-2">
            <h1 className="text-3xl font-bold text-gray-900">
              {isEditing ? 'Modifier l\'offre de stage' : 'Créer une offre de stage'}
            </h1>
            <p className="text-gray-600">
              {isEditing ? 'Modifiez les informations de l\'offre' : 'Remplissez les informations pour publier une nouvelle offre'}
            </p>
          </div>
        )}

        {isEmbedded && (
          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-gray-900">
              {isEditing ? 'Modifier l\'offre' : 'Créer une offre'}
            </h2>
            <p className="text-gray-600">
              {isEditing ? 'Modifiez les informations de l\'offre' : 'Remplissez les informations ci-dessous'}
            </p>
          </div>
        )}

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
                if (onClose) {
                  onClose();
                } else if (!isEmbedded) {
                  showInfoToast('Opération annulée');
                  navigate('/entreprise/offres');
                }
              }}
              disabled={loading}
            >
              {isEmbedded ? 'Fermer' : 'Annuler'}
            </Button>
            <Button
              type="submit"
              variant="contained"
              color="primary"
              startIcon={<Save />}
              disabled={loading}
              className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800"
            >
              {loading 
                ? (isEditing ? 'Mise à jour en cours...' : 'Publication en cours...')
                : (isEditing ? 'Mettre à jour' : 'Publier l\'offre')
              }
            </Button>
          </div>
        </form>
      </div>
    </>
  );
};