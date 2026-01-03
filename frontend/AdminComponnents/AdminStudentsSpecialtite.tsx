// import React, { useState, useEffect } from 'react';
// import { 
//   Search, Filter, CheckCircle, XCircle, UserCheck, Users, 
//   UserX, GraduationCap, BookOpen, FileText, Calendar,
//   ChevronLeft, ChevronRight, MoreVertical, Edit, Trash2,
//   Eye, Mail, Phone, MapPin, Download, Loader2
// } from 'lucide-react';
// import apiService from './apiserver';

// interface BackendStudent {
//   id: number;
//   matricule: string;
//   idProgramme: string;
//   niveau: number;
//   has_stage: boolean;
// }

// interface Student {
//   id: string;
//   matricule: string;
//   firstName: string;
//   lastName: string;
//   email: string;
//   phone?: string;
//   specialite: string;
//   niveau: string;
//   status: 'actif' | 'inactif' | 'gradué' | 'stage';
//   moyenne: number;
//   dateInscription: string;
//   skills: string[];
// }

// const AdminStudentsSpecialite: React.FC = () => {
//   // États
//   const [students, setStudents] = useState<BackendStudent[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);
  
//   const [filteredStudents, setFilteredStudents] = useState<Student[]>([]);

//   const [selectedStudentIds, setSelectedStudentIds] = useState<Set<string>>(new Set());
  

 

 

//   // Gestion de la sélection
//   const toggleStudentSelection = (id: string) => {
//     const next = new Set(selectedStudentIds);
//     if (next.has(id)) {
//       next.delete(id);
//     } else {
//       next.add(id);
//     }
//     setSelectedStudentIds(next);
//   };


  

//   const handleAssignToStage = async () => {
//     if (selectedStudentIds.size === 0) {
//       alert('Veuillez sélectionner au moins un étudiant');
//       return;
//     }
    
//     try {
     
//       alert(`${selectedStudentIds.size} étudiants assignés avec succès !`);
//       setSelectedStudentIds(new Set());
      
//       // Rafraîchir les données
//       await fetchStudents();
//     } catch (err) {
//       alert('Erreur lors de l\'assignation des étudiants');
//       console.error(err);
//     }
//   };

//   const getStatusIcon = (status: Student['status']) => {
//     switch (status) {
//       case 'actif':
//         return <CheckCircle className="w-4 h-4 text-green-500" />;
//       case 'stage':
//         return <UserCheck className="w-4 h-4 text-blue-500" />;
//       default:
//         return <UserX className="w-4 h-4 text-gray-500" />;
//     }
//   };

//   const getStatusColor = (status: Student['status']) => {
//     switch (status) {
//       case 'actif':
//         return 'bg-green-100 text-green-800';
//       case 'stage':
//         return 'bg-blue-100 text-blue-800';
//       default:
//         return 'bg-gray-100 text-gray-800';
//     }
//   };
//    const fetchStudents = async () => {
//     try {
//       setLoading(true);
//       setError(null);
//       const response = await apiService.getStudentsSpecialiteNiveau('RSS', 2); // Exemple avec RSS et niveau 2
      
//       if (response && Array.isArray(response)) {
//         setStudents(response);
        
        
      
//       }
//     } catch (err) {
//       console.error('Erreur lors du chargement des étudiants:', err);
//       setError('Impossible de charger les données des étudiants');
      
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchStudents();
//   }, []);

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-gray-50 p-6 flex items-center justify-center">
//         <div className="text-center">
//           <Loader2 className="w-16 h-16 text-blue-600 animate-spin mx-auto mb-4" />
//           <p className="text-gray-600">Chargement des étudiants...</p>
//         </div>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="min-h-screen bg-gray-50 p-6">
//         <div className="bg-red-50 border border-red-200 rounded-xl p-6 mb-6">
//           <div className="flex items-center">
//             <XCircle className="w-6 h-6 text-red-500 mr-3" />
//             <div>
//               <p className="text-red-700 font-medium">{error}</p>
//               <p className="text-red-600 text-sm mt-1">
//                 Les données affichées sont des données de démonstration.
//               </p>
//             </div>
//           </div>
//         </div>
//         <button
//           onClick={fetchStudents}
//           className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
//         >
//           Réessayer
//         </button>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 p-6">
//       {/* Header */}
//       <div className="mb-8">
//         <div className="flex items-center justify-between">
//           <div>
//             <h1 className="text-3xl font-bold text-gray-900">Gestion des Étudiants</h1>
//             <p className="text-gray-600 mt-2">
//               {students.length} étudiants chargés depuis le backend
//             </p>
//           </div>
//           <button 
//             onClick={fetchStudents}
//             className="bg-gray-200 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-300 transition-colors flex items-center gap-2"
//           >
//             Actualiser
//           </button>
//         </div>
//       </div>

    


//       {/* Tableau des étudiants */}
//       <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
//         {/* En-tête du tableau */}
//         <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
//           <div>
//             <h2 className="font-bold text-gray-800">
//               Liste des Étudiants 
//             </h2>
            
//           </div>

//           {selectedStudentIds.size > 0 && (
//             <div className="flex items-center gap-3">
//               <button
//                 onClick={handleAssignToStage}
//                 className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2"
//               >
//                 <UserCheck className="w-4 h-4" />
//                 Assigner au stage ({selectedStudentIds.size})
//               </button>
//               <button
//                 // onClick={handleExport}
//                 className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center gap-2"
//               >
//                 <Download className="w-4 h-4" />
//                 Exporter
//               </button>
//               <button
//                 onClick={() => setSelectedStudentIds(new Set())}
//                 className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50"
//               >
//                 Annuler
//               </button>
//             </div>
//           )}
//         </div>

//         {/* Table */}
//         <div className="overflow-x-auto">
//           <table className="w-full">
//             <thead>
//               <tr className="bg-gray-50 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
//                 <th className="px-6 py-4 w-12">
//                   <input
//                     type="checkbox"
//                     checked={selectedStudentIds.size === students.length && students.length > 0}
                
//                     className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
//                   />
//                 </th>
//                 <th className="px-6 py-4">Matricule</th> 
//                 <th className="px-6 py-4">Spécialité</th>
//                 <th className="px-6 py-4">Niveau</th>
                
//               </tr>
//             </thead>
//             <tbody className="divide-y divide-gray-200">
//               {students.length > 0 ? (
//                 students.map((student) => {
//                   const backendStudent = students.find(bs => bs.id === student.id);
                  
//                   return (
//                     <tr key={student.id} className="hover:bg-gray-50 transition-colors">
//                       <td className="px-6 py-4">
//                         <input
//                           type="checkbox"
//                           checked={selectedStudentIds.has(student.id.toString())}
//                           onChange={() => toggleStudentSelection(student.id.toString())}
//                           disabled={student.has_stage === true}
//                           className={`rounded border-gray-300 text-blue-600 focus:ring-blue-500 ${
//                             student.has_stage === true ? 'opacity-50 cursor-not-allowed' : ''
//                           }`}
//                         />
//                       </td>
//                       <td className="px-6 py-4">
//                         <div className="font-mono font-medium text-gray-900">
//                           {student.matricule}
//                         </div>
//                       </td>
//                       <td className="px-6 py-4">
//                         <div className="flex items-center gap-3">
//                           {student.idProgramme}
                        
//                         </div>
//                       </td>
//                       <td className="px-6 py-4">
//                         <div className="flex items-center gap-2">
//                           {student.niveau}
//                         </div>
//                       </td>
                     
                     
//                     </tr>
//                   );
//                 })
//               ) : (
//                 <tr>
//                   <td colSpan={9} className="px-6 py-12 text-center">
//                     <div className="text-gray-400">
//                       <Users className="w-16 h-16 mx-auto mb-4" />
//                       <p className="text-lg font-medium">Aucun étudiant trouvé</p>
//                       <p className="text-sm mt-2">
//                         Aucun étudiant ne correspond à vos critères de recherche
//                       </p>
//                     </div>
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>

//       </div>

     
//     </div>
//   );
// };



// export default AdminStudentsSpecialite;



import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom'; // Ajouter useLocation
import { 
  Search, Filter, CheckCircle, XCircle, UserCheck, Users, 
  UserX, GraduationCap, BookOpen, FileText, Calendar,
  ChevronLeft, ChevronRight, MoreVertical, Edit, Trash2,
  Eye, Mail, Phone, MapPin, Download, Loader2, ArrowLeft
} from 'lucide-react';
import apiService from './apiserver';

interface BackendStudent {
  id: number;
  matricule: string;
  idProgramme: string;
  niveau: number;
  has_stage: boolean;
}

interface Student {
  id: string;
  matricule: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  specialite: string;
  niveau: string;
  status: 'actif' | 'inactif' | 'gradué' | 'stage';
  moyenne: number;
  dateInscription: string;
  skills: string[];
}

const AdminStudentsSpecialite: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  // Récupérer les paramètres depuis la navigation
  const { domaine, niveau, offerId, offerTitle } = location.state || {
    domaine: '',
    niveau: '',
    offerId: '',
    offerTitle: ''
  };

  console.log('Paramètres reçus:', { domaine, niveau, offerId, offerTitle });

  // États
  const [students, setStudents] = useState<BackendStudent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const [filteredStudents, setFilteredStudents] = useState<Student[]>([]);
  const [selectedStudentIds, setSelectedStudentIds] = useState<Set<string>>(new Set());

  // Gestion de la sélection
  const toggleStudentSelection = (id: string) => {
    const next = new Set(selectedStudentIds);
    if (next.has(id)) {
      next.delete(id);
    } else {
      next.add(id);
    }
    setSelectedStudentIds(next);
  };

  const handleSelectAll = () => {
    const available = students.filter(s => !s.has_stage);
    if (selectedStudentIds.size === available.length) {
      setSelectedStudentIds(new Set());
    } else {
      setSelectedStudentIds(new Set(available.map(student => student.id.toString())));
    }
  };

  const handleAssignToOffreStage = async () => {
    if (selectedStudentIds.size === 0) {
      alert('Veuillez sélectionner au moins un étudiant');
      return;
    }
    
    try {
      // Ici, vous pouvez appeler votre API pour assigner les étudiants à l'offre
      // Exemple : await apiService.assignStudentsToOffer(offerId, Array.from(selectedStudentIds));
      console.log("offerId",offerId , "selectedStudentIds",Array.from(selectedStudentIds));
      const response = await apiService.assignStudentsToOffer(offerId, Array.from(selectedStudentIds));
      alert(`${selectedStudentIds.size} étudiants assignés avec succès à l'offre "${offerTitle}" !`);
      setSelectedStudentIds(new Set());
      
      // Rafraîchir les données
      await fetchStudents();
    } catch (err) {
      alert('Erreur lors de l\'assignation des étudiants');
      console.error(err);
    }
  };

 const handleAssignToStage = async () => {
    if (selectedStudentIds.size === 0) {
      alert('Veuillez sélectionner au moins un étudiant');
      return;
    }
    try {
      // Ici, vous pouvez appeler votre API pour assigner les étudiants au stage
      const response = await apiService.assignStudentsToStage(offerId, Array.from(selectedStudentIds));
      alert(`${selectedStudentIds.size} étudiants assignés avec succès !`);
      setSelectedStudentIds(new Set());
      // Rafraîchir les données
      await fetchStudents();
    } catch (err) {
      alert('Erreur lors de l\'assignation des étudiants');
      console.error(err);
    }
  };


  const handleExport = () => {
    const selectedStudents = students.filter(s => selectedStudentIds.has(s.id.toString()));
    
    if (selectedStudents.length === 0) {
      alert('Veuillez sélectionner au moins un étudiant');
      return;
    }
    
    // Créer le contenu CSV
    const csvContent = [
      ['Matricule', 'Programme', 'Niveau', 'Statut Stage'],
      ...selectedStudents.map(student => [
        student.matricule,
        student.idProgramme,
        student.niveau.toString(),
        student.has_stage ? 'Oui' : 'Non'
      ])
    ].map(row => row.join(',')).join('\n');
    
    // Télécharger le fichier
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `etudiants_${domaine}_${niveau}_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    
    showSuccessToast(`${selectedStudents.length} étudiants exportés avec succès !`);
  };

  const showSuccessToast = (message: string) => {
    // Vous pouvez utiliser votre système de toast préféré ici
    alert(message); // Solution simple pour l'exemple
  };

  const fetchStudents = async () => {
    try {
      setLoading(true);
      setError(null);
      
      console.log('Chargement des étudiants avec:', { domaine, niveau });
      
      if (!domaine || !niveau) {
        setError('Domaine et niveau sont requis pour charger les étudiants');
        setLoading(false);
        return;
      }
      
      // Appeler l'API avec les paramètres reçus
      const response = await apiService.getStudentsSpecialiteNiveau(domaine, parseInt(niveau));
      
      if (response && Array.isArray(response)) {
        setStudents(response);
        console.log(`${response.length} étudiants chargés`);
      } else {
        setStudents([]);
        console.log('Aucun étudiant trouvé');
      }
    } catch (err) {
      console.error('Erreur lors du chargement des étudiants:', err);
      setError(`Erreur: ${err instanceof Error ? err.message : 'Impossible de charger les données des étudiants'}`);
    } finally {
      setLoading(false);
    }
  };

  // Fonction pour revenir à la page précédente
  const handleGoBack = () => {
    navigate(-1); // Revenir à la page précédente
    // ou navigate('/admin/offres'); // Pour aller à une page spécifique
  };

  useEffect(() => {
    fetchStudents();
  }, [domaine, niveau]); // Recharger quand les paramètres changent

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 p-6 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-16 h-16 text-blue-600 animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Chargement des étudiants...</p>
          <p className="text-sm text-gray-500 mt-2">
            Domaine: {domaine} • Niveau: {niveau}
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="bg-red-50 border border-red-200 rounded-xl p-6 mb-6">
          <div className="flex items-center">
            <XCircle className="w-6 h-6 text-red-500 mr-3" />
            <div>
              <p className="text-red-700 font-medium">Erreur</p>
              <p className="text-red-600 text-sm mt-1">{error}</p>
            </div>
          </div>
        </div>
        <div className="flex gap-3">
          <button
            onClick={fetchStudents}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Réessayer
          </button>
          <button
            onClick={handleGoBack}
            className="bg-gray-200 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-300 transition-colors flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Retour
          </button>
        </div>
      </div>
    );
  }

  // Calculer les statistiques
  const stats = {
    total: students.length,
    available: students.filter(s => !s.has_stage).length,
    inStage: students.filter(s => s.has_stage).length,
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8 bg-white p-6 rounded-2xl shadow-md border border-gray-100">
  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
    <div className="flex items-center gap-3">
      {/* Bouton retour */}
      <button
        onClick={handleGoBack}
        className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors duration-200"
        title="Retour"
      >
        <ArrowLeft className="w-5 h-5" />
      </button>
      {/* Titre principal */}
      <h1 className="text-3xl font-bold text-gray-900">Étudiants Éligibles</h1>
    </div>

    {/* Informations sur l'offre */}
    <div className="flex flex-col md:flex-row md:items-center md:gap-6 text-gray-600">
      {/* <div className="flex items-center gap-2 text-sm md:text-base">
        <span className="font-medium">Offre:</span> 
        <span className="text-gray-800">{offerTitle || 'Non spécifiée'}</span>
        {offerId && <span className="ml-2 px-2 py-0.5 bg-gray-100 text-gray-500 rounded-full text-xs md:text-sm">ID: {offerId}</span>}
      </div> */}

      <div className="flex items-center gap-2 text-sm md:text-base">
        <span className="font-medium">Critères:</span>
        <span className="px-2 py-0.5 bg-blue-50 text-blue-600 font-semibold rounded-full text-xs md:text-sm">Domaine: {domaine}</span>
        <span className="px-2 py-0.5 bg-blue-50 text-blue-600 font-semibold rounded-full text-xs md:text-sm">Niveau: {niveau}</span>
      </div>

      <div className="text-sm text-gray-500 md:text-base">
        {students.length} étudiant(s) trouvé(s)
      </div>
    </div>
  </div>
</div>


      {/* Statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
       

       

       
      </div>

      {/* Tableau des étudiants */}
      <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
        {/* En-tête du tableau */}
        <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
          <div>
            <h2 className="font-bold text-gray-800">
              Liste des Étudiants ({students.length})
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              {selectedStudentIds.size} sélectionné(s)
            </p>
          </div>

          {selectedStudentIds.size > 0 && (
            <div className="flex items-center gap-3">
              <button
                onClick={handleAssignToStage}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2"
              >
                <UserCheck className="w-4 h-4" />
                Assigner au stage ({selectedStudentIds.size})
              </button>
              <button
                onClick={handleAssignToOffreStage}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2"
              >
                <UserCheck className="w-4 h-4" />
                 Envoye le cvs entreprise  ({selectedStudentIds.size})
              </button>
             
              <button
                onClick={() => setSelectedStudentIds(new Set())}
                className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Annuler
              </button>
            </div>
          )}
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                <th className="px-6 py-4 w-12">
                  <input
                    type="checkbox"
                    checked={selectedStudentIds.size === stats.available && stats.available > 0}
                    onChange={handleSelectAll}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                </th>
                <th className="px-6 py-4">Matricule</th> 
                <th className="px-6 py-4">Specialite</th>
                <th className="px-6 py-4">Niveau</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {students.length > 0 ? (
                students.map((student) => (
                  <tr key={student.id} 
                     className={`
                      transition-colors 
                      ${student.has_stage ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'hover:bg-gray-50'}
                    `}
                  >
                    <td 
                    className="px-6 py-4"
                    >
                      <input
                        type="checkbox"
                        checked={selectedStudentIds.has(student.id.toString())}
                        onChange={() => toggleStudentSelection(student.id.toString())}
                        disabled={student.has_stage}
                        className={`rounded border-gray-300 text-blue-600 focus:ring-blue-500 ${
                          student.has_stage ? 'opacity-50 cursor-not-allowed' : ''
                        }`}
                      />
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-mono font-medium text-gray-900">
                        {student.matricule}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <BookOpen className="w-4 h-4 text-gray-400" />
                        <span className="font-medium">{student.idProgramme}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">
                        {student.niveau}
                      </span>
                    </td>
                   
                   
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center">
                    <div className="text-gray-400">
                      <Users className="w-16 h-16 mx-auto mb-4" />
                      <p className="text-lg font-medium">Aucun étudiant trouvé</p>
                      <p className="text-sm mt-2">
                        Aucun étudiant ne correspond aux critères : Domaine {domaine}, Niveau {niveau}
                      </p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Footer avec informations */}
        <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="text-sm text-gray-600">
              <p>
                Affichage de <span className="font-semibold">{students.length}</span> étudiant(s)
              </p>
              <p className="text-xs text-gray-500 mt-1">
                Les étudiants déjà en stage ne peuvent pas être sélectionnés
              </p>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={handleGoBack}
                className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                Retour aux offres
              </button>
            </div>
          </div>
        </div>
      </div>

   
    </div>
  );
};





export default AdminStudentsSpecialite;