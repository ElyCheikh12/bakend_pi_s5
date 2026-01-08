// import React, { useState, useEffect } from 'react';
// import { ChevronDown, Users, CheckCircle, XCircle, BarChart3, FileText, Calendar, Filter } from 'lucide-react';

// const API_BASE_URL = 'http://127.0.0.1:8000/api';

// export default function StatistiqueStage() {
//   const [selectedSemester, setSelectedSemester] = useState('');
//   const [data, setData] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [dropdownOpen, setDropdownOpen] = useState(false);

//   const fetchData = async (semester = '') => {
//     setLoading(true);
//     setError(null);
    
//     try {
//       const url = semester 
//         ? `${API_BASE_URL}/statistique_par_specialite/?semester=${semester}`
//         : `${API_BASE_URL}/statistique_par_specialite/`;
      
//       const response = await fetch(url);
      
//       if (!response.ok) {
//         throw new Error('Erreur lors du chargement des données');
//       }
      
//       const result = await response.json();
//       setData(result);
//     } catch (err) {
//       setError(err.message);
//       console.error('Erreur API:', err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchData();
//   }, []);

//   const handleSemesterChange = (semester) => {
//     setSelectedSemester(semester);
//     setDropdownOpen(false);
//     fetchData(semester);
//   };

//   const semesterOptions = [
//     { value: '', label: 'Tous les semestres' },
//     { value: 'S2', label: 'Semestre 2' },
//     { value: 'S4', label: 'Semestre 4' },
//     { value: 'S6', label: 'Semestre 6' }
//   ];

//   const currentLabel = semesterOptions.find(opt => opt.value === selectedSemester)?.label;

//   // Calcul des statistiques globales
//   const globalStats = data.reduce((acc, item) => {
//     acc.totalEtudiants += item.total_etudiants;
//     acc.avecStage += item.avec_stage;
//     acc.sansStage += item.sans_stage;
//     return acc;
//   }, { totalEtudiants: 0, avecStage: 0, sansStage: 0 });

//   const globalPercentage = globalStats.totalEtudiants > 0 
//     ? ((globalStats.avecStage / globalStats.totalEtudiants) * 100).toFixed(1)
//     : 0;

//   return (
//     <div className="min-h-screen bg-gray-50">
//       {/* Header Administratif */}
//       <header className="bg-white border-b border-gray-200">
//         <div className="px-6 py-4">
//           <div className="flex items-center justify-between">
//             <div className="flex items-center gap-4">
//               <div className="flex items-center gap-3">
//                 <div className="w-10 h-10 bg-indigo-600 rounded-md flex items-center justify-center">
//                   <BarChart3 className="w-6 h-6 text-white" />
//                 </div>
//                 <div>
//                   <h1 className="text-xl font-semibold text-gray-900">Gestion des Stages</h1>
//                   <p className="text-sm text-gray-500">Tableau de bord administratif</p>
//                 </div>
//               </div>
//             </div>
            
//             <div className="flex items-center gap-4">
//               <div className="flex items-center gap-2 text-sm text-gray-600">
//                 <Calendar className="w-4 h-4" />
//                 <span>Année académique 2024-2025</span>
//               </div>
              
//               {/* Filtre Semestre */}
//               <div className="relative">
//                 <button
//                   onClick={() => setDropdownOpen(!dropdownOpen)}
//                   className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-md hover:bg-gray-50 text-sm font-medium text-gray-700"
//                 >
//                   <Filter className="w-4 h-4" />
//                   {currentLabel}
//                   <ChevronDown className={`w-4 h-4 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
//                 </button>
                
//                 {dropdownOpen && (
//                   <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-20">
//                     {semesterOptions.map((option) => (
//                       <button
//                         key={option.value}
//                         onClick={() => handleSemesterChange(option.value)}
//                         className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 transition-colors first:rounded-t-md last:rounded-b-md ${
//                           selectedSemester === option.value ? 'bg-indigo-50 text-indigo-700 font-medium' : 'text-gray-700'
//                         }`}
//                       >
//                         {option.label}
//                       </button>
//                     ))}
//                   </div>
//                 )}
//               </div>
//             </div>
//           </div>
//         </div>
//       </header>

//       {/* Contenu Principal */}
//       <main className="p-6">
//         <div className="max-w-7xl mx-auto">
//           {loading ? (
//             <div className="flex items-center justify-center h-96">
//               <div className="text-center">
//                 <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
//                 <p className="text-gray-600">Chargement des données...</p>
//               </div>
//             </div>
//           ) : error ? (
//             <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded">
//               <div className="flex">
//                 <div className="flex-shrink-0">
//                   <XCircle className="h-5 w-5 text-red-500" />
//                 </div>
//                 <div className="ml-3">
//                   <p className="text-sm text-red-700 font-medium">Erreur : {error}</p>
//                 </div>
//               </div>
//             </div>
//           ) : (
//             <>
//               {/* Cartes de statistiques globales */}
//               {!selectedSemester && (
//                 <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
//                   <div className="bg-white border border-gray-200 rounded-lg p-5">
//                     <div className="flex items-center justify-between">
//                       <div>
//                         <p className="text-sm font-medium text-gray-600 uppercase tracking-wide">Total Étudiants</p>
//                         <p className="text-3xl font-bold text-gray-900 mt-2">{globalStats.totalEtudiants}</p>
//                       </div>
//                       <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
//                         <Users className="w-6 h-6 text-blue-600" />
//                       </div>
//                     </div>
//                   </div>

//                   <div className="bg-white border border-gray-200 rounded-lg p-5">
//                     <div className="flex items-center justify-between">
//                       <div>
//                         <p className="text-sm font-medium text-gray-600 uppercase tracking-wide">Avec Stage</p>
//                         <p className="text-3xl font-bold text-green-600 mt-2">{globalStats.avecStage}</p>
//                       </div>
//                       <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
//                         <CheckCircle className="w-6 h-6 text-green-600" />
//                       </div>
//                     </div>
//                   </div>

//                   <div className="bg-white border border-gray-200 rounded-lg p-5">
//                     <div className="flex items-center justify-between">
//                       <div>
//                         <p className="text-sm font-medium text-gray-600 uppercase tracking-wide">Sans Stage</p>
//                         <p className="text-3xl font-bold text-red-600 mt-2">{globalStats.sansStage}</p>
//                       </div>
//                       <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
//                         <XCircle className="w-6 h-6 text-red-600" />
//                       </div>
//                     </div>
//                   </div>

//                   <div className="bg-white border border-gray-200 rounded-lg p-5">
//                     <div className="flex items-center justify-between">
//                       <div>
//                         <p className="text-sm font-medium text-gray-600 uppercase tracking-wide">Taux Global</p>
//                         <p className="text-3xl font-bold text-indigo-600 mt-2">{globalPercentage}%</p>
//                       </div>
//                       <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
//                         <BarChart3 className="w-6 h-6 text-indigo-600" />
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               )}

//               {/* Tableau principal */}
//               <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
//                 <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
//                   <div className="flex items-center justify-between">
//                     <div className="flex items-center gap-2">
//                       <FileText className="w-5 h-5 text-gray-600" />
//                       <h2 className="text-lg font-semibold text-gray-900">
//                         {selectedSemester ? `Détails des étudiants - ${currentLabel}` : 'Vue d\'ensemble par spécialité'}
//                       </h2>
//                     </div>
//                     <span className="text-sm text-gray-500">{data.length} enregistrement(s)</span>
//                   </div>
//                 </div>

//                 {selectedSemester ? (
//                   // Vue détaillée avec étudiants
//                   <div className="divide-y divide-gray-200">
//                     {data.map((specialite, idx) => (
//                       <div key={idx} className="p-6">
//                         {/* En-tête spécialité */}
//                         <div className="flex items-center justify-between mb-4 pb-4 border-b border-gray-100">
//                           <div>
//                             <h3 className="text-lg font-semibold text-gray-900">{specialite.specialite}</h3>
//                             <p className="text-sm text-gray-500 mt-1">{specialite.semestre}</p>
//                           </div>
//                           <div className="flex items-center gap-6">
//                             <div className="text-center">
//                               <p className="text-2xl font-bold text-gray-900">{specialite.total_etudiants}</p>
//                               <p className="text-xs text-gray-500 uppercase">Étudiants</p>
//                             </div>
//                             <div className="text-center">
//                               <p className="text-2xl font-bold text-green-600">{specialite.avec_stage}</p>
//                               <p className="text-xs text-gray-500 uppercase">Stages</p>
//                             </div>
//                             <div className="text-center px-4 py-2 bg-indigo-100 rounded-lg">
//                               <p className="text-2xl font-bold text-indigo-700">{specialite.pourcentage_avec_stage}%</p>
//                               <p className="text-xs text-indigo-600 uppercase">Taux</p>
//                             </div>
//                           </div>
//                         </div>

//                         {/* Tableau étudiants */}
//                         {specialite.etudiants && specialite.etudiants.length > 0 && (
//                           <div className="overflow-x-auto">
//                             <table className="w-full">
//                               <thead>
//                                 <tr className="bg-gray-50">
//                                   <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Matricule</th>
//                                   <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Spécialité</th>
//                                   <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase">Statut Stage</th>
//                                 </tr>
//                               </thead>
//                               <tbody className="divide-y divide-gray-100">
//                                 {specialite.etudiants.map((etudiant, i) => (
//                                   <tr key={i} className="hover:bg-gray-50">
//                                     <td className="px-4 py-3 text-sm font-medium text-gray-900">{etudiant.matricule || 'N/A'}</td>
//                                     <td className="px-4 py-3 text-sm text-gray-600">{etudiant.specialite}</td>
//                                     <td className="px-4 py-3 text-center">
//                                       {etudiant.has_stage ? (
//                                         <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded text-xs font-medium bg-green-100 text-green-700 border border-green-200">
//                                           <CheckCircle className="w-3 h-3" />
//                                           Validé
//                                         </span>
//                                       ) : (
//                                         <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded text-xs font-medium bg-red-100 text-red-700 border border-red-200">
//                                           <XCircle className="w-3 h-3" />
//                                           En attente
//                                         </span>
//                                       )}
//                                     </td>
//                                   </tr>
//                                 ))}
//                               </tbody>
//                             </table>
//                           </div>
//                         )}
//                       </div>
//                     ))}
//                   </div>
//                 ) : (
//                   // Vue statistiques globales
//                   <div className="overflow-x-auto">
//                     <table className="w-full">
//                       <thead>
//                         <tr className="bg-gray-50 border-b border-gray-200">
//                           <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Semestre</th>
//                           <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Spécialité</th>
//                           <th className="px-6 py-4 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider">Total</th>
//                           <th className="px-6 py-4 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider">Avec Stage</th>
//                           <th className="px-6 py-4 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider">Sans Stage</th>
//                           <th className="px-6 py-4 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider">Taux (%)</th>
//                         </tr>
//                       </thead>
//                       <tbody className="divide-y divide-gray-200 bg-white">
//                         {data.map((item, idx) => (
//                           <tr key={idx} className="hover:bg-gray-50 transition-colors">
//                             <td className="px-6 py-4">
//                               <span className="inline-flex items-center px-2.5 py-0.5 rounded text-xs font-medium bg-indigo-100 text-indigo-800">
//                                 {item.semestre}
//                               </span>
//                             </td>
//                             <td className="px-6 py-4 text-sm font-medium text-gray-900">{item.specialite}</td>
//                             <td className="px-6 py-4 text-center text-sm font-semibold text-gray-900">{item.total_etudiants}</td>
//                             <td className="px-6 py-4 text-center">
//                               <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded text-xs font-medium bg-green-100 text-green-700 border border-green-200">
//                                 <CheckCircle className="w-3 h-3" />
//                                 {item.avec_stage}
//                               </span>
//                             </td>
//                             <td className="px-6 py-4 text-center">
//                               <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded text-xs font-medium bg-red-100 text-red-700 border border-red-200">
//                                 <XCircle className="w-3 h-3" />
//                                 {item.sans_stage}
//                               </span>
//                             </td>
//                             <td className="px-6 py-4 text-center">
//                               <div className="flex items-center justify-center gap-3">
//                                 <div className="w-20 bg-gray-200 rounded-full h-2">
//                                   <div 
//                                     className="bg-indigo-600 h-2 rounded-full transition-all duration-300"
//                                     style={{ width: `${item.pourcentage_avec_stage}%` }}
//                                   />
//                                 </div>
//                                 <span className="text-sm font-bold text-gray-900 min-w-[3rem]">
//                                   {item.pourcentage_avec_stage}%
//                                 </span>
//                               </div>
//                             </td>
//                           </tr>
//                         ))}
//                       </tbody>
//                     </table>
//                   </div>
//                 )}
//               </div>
//             </>
//           )}
//         </div>
//       </main>
//     </div>
//   );
// }




// import React, { useState, useEffect } from 'react';
// import { ChevronDown, Users, CheckCircle, XCircle, BarChart3, FileText, Calendar, Filter } from 'lucide-react';
// import apiService from './apiserver';

// const API_BASE_URL = 'http://127.0.0.1:8000/api';

// export default function StatistiqueStage() {
//   const [selectedSemester, setSelectedSemester] = useState('');
//   const [data, setData] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [dropdownOpen, setDropdownOpen] = useState(false);

//   const fetchData = async (semester = '') => {
//     setLoading(true);
//     setError(null);
//     try {
//     //   const url = semester
//     //     ? `${API_BASE_URL}/statistique_par_specialite/?semester=${semester}`
//     //     : `${API_BASE_URL}/statistique_par_specialite/`;
//     //   const response = await fetch(url);/
     
//     //   const result = await response.json();
//     const res= await apiService.statistique_par_specialite()
//       setData(res);
//     } catch (err) {
//       setError(err.message);
//       console.error(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchData();
//   }, []);

//   const semesterOptions = [
//     { value: '', label: 'Tous les semestres' },
//     { value: 'S2', label: 'Semestre 2' },
//     { value: 'S4', label: 'Semestre 4' },
//     { value: 'S6', label: 'Semestre 6' }
//   ];

//   const handleSemesterChange = (semester) => {
//     setSelectedSemester(semester);
//     setDropdownOpen(false);
//     fetchData(semester);
//   };

//   const currentLabel = semesterOptions.find(opt => opt.value === selectedSemester)?.label;

//   // Statistiques globales
//   const globalStats = data.reduce((acc, item) => {
//     acc.totalEtudiants += item.total_etudiants;
//     acc.avecStage += item.avec_stage;
//     acc.sansStage += item.sans_stage;
//     return acc;
//   }, { totalEtudiants: 0, avecStage: 0, sansStage: 0 });

//   const globalPercentage = globalStats.totalEtudiants > 0 
//     ? ((globalStats.avecStage / globalStats.totalEtudiants) * 100).toFixed(1)
//     : 0;

//   return (
//     <div className="min-h-screen bg-gray-50">
//       {/* Header */}
//       <header className="bg-white border-b border-gray-200">
//         <div className="px-6 py-4 flex justify-between items-center">
//           <div className="flex items-center gap-3">
//             <div className="w-10 h-10 bg-indigo-600 rounded-md flex items-center justify-center">
//               <BarChart3 className="w-6 h-6 text-white" />
//             </div>
//             <div>
//               <h1 className="text-xl font-semibold text-gray-900">Gestion des Stages</h1>
//               <p className="text-sm text-gray-500">Tableau de bord administratif</p>
//             </div>
//           </div>

//           <div className="flex items-center gap-4">
//             <div className="flex items-center gap-2 text-sm text-gray-600">
//               <Calendar className="w-4 h-4" />
//               <span>Année académique </span>
//             </div>

//             <div className="relative">
//               <button
//                 onClick={() => setDropdownOpen(!dropdownOpen)}
//                 className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-md hover:bg-gray-50 text-sm font-medium text-gray-700"
//               >
//                 <Filter className="w-4 h-4" />
//                 {currentLabel}
//                 <ChevronDown className={`w-4 h-4 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
//               </button>
//               {dropdownOpen && (
//                 <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-20">
//                   {semesterOptions.map(option => (
//                     <button
//                       key={option.value}
//                       onClick={() => handleSemesterChange(option.value)}
//                       className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 ${
//                         selectedSemester === option.value ? 'bg-indigo-50 text-indigo-700 font-medium' : 'text-gray-700'
//                       }`}
//                     >
//                       {option.label}
//                     </button>
//                   ))}
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>
//       </header>

//       <main className="p-6">
//         {loading ? (
//           <div className="flex justify-center items-center h-96">
//             <div className="text-center">
//               <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
//               <p className="text-gray-600">Chargement des données...</p>
//             </div>
//           </div>
//         ) : error ? (
//           <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded">
//             <p className="text-red-700 font-medium">{error}</p>
//           </div>
//         ) : (
//           <>
//             {/* Si aucun semestre sélectionné : tableau global par spécialité */}
//             {!selectedSemester && (
//               <div className="overflow-x-auto bg-white border border-gray-200 rounded-lg">
//                 <table className="w-full table-auto">
//                   <thead>
//                     <tr className="bg-gray-50">
//                       <th className="px-4 py-2 text-left text-xs font-semibold text-gray-600 uppercase">Semestre</th>
//                       <th className="px-4 py-2 text-left text-xs font-semibold text-gray-600 uppercase">Spécialité</th>
//                       <th className="px-4 py-2 text-center text-xs font-semibold text-gray-600 uppercase">Total</th>
//                       <th className="px-4 py-2 text-center text-xs font-semibold text-gray-600 uppercase">Avec Stage</th>
//                       <th className="px-4 py-2 text-center text-xs font-semibold text-gray-600 uppercase">Sans Stage</th>
//                       <th className="px-4 py-2 text-center text-xs font-semibold text-gray-600 uppercase">Taux (%)</th>
//                     </tr>
//                   </thead>
//                   <tbody className="divide-y divide-gray-200 bg-white">
//                     {data.map((item, idx) => (
//                       <tr key={idx} className="hover:bg-gray-50 transition-colors">
//                         <td className="px-4 py-2 text-sm font-medium text-gray-900">{item.semestre}</td>
//                         <td className="px-4 py-2 text-sm text-gray-900">{item.specialite}</td>
//                         <td className="px-4 py-2 text-center text-sm font-semibold">{item.total_etudiants}</td>
//                         <td className="px-4 py-2 text-center text-sm font-semibold text-green-600">{item.avec_stage}</td>
//                         <td className="px-4 py-2 text-center text-sm font-semibold text-red-600">{item.sans_stage}</td>
//                         <td className="px-4 py-2 text-center text-sm font-semibold text-indigo-600">{item.pourcentage_avec_stage}%</td>
//                       </tr>
//                     ))}
//                   </tbody>
//                   <tfoot className="bg-gray-50">
//                     <tr>
//                       <td colSpan={2} className="px-4 py-2 font-bold text-gray-900">Total global</td>
//                       <td className="px-4 py-2 text-center font-bold">{globalStats.totalEtudiants}</td>
//                       <td className="px-4 py-2 text-center font-bold text-green-600">{globalStats.avecStage}</td>
//                       <td className="px-4 py-2 text-center font-bold text-red-600">{globalStats.sansStage}</td>
//                       <td className="px-4 py-2 text-center font-bold text-indigo-600">{globalPercentage}%</td>
//                     </tr>
//                   </tfoot>
//                 </table>
//               </div>
//             )}

//             {/* Si semestre sélectionné : tableaux détaillés avec étudiants */}
//             {selectedSemester && (
//               <div className="flex flex-wrap gap-6">
//                 {data.map((specialite, idx) => (
//                   <div key={idx} className="bg-white border border-gray-200 rounded-lg w-full md:w-1/2 lg:w-1/3">
//                     {/* Header spécialité */}
//                     <div className="px-4 py-3 border-b border-gray-200 bg-gray-50">
//                       <h3 className="text-lg font-semibold text-gray-900">{specialite.specialite}</h3>
//                       <p className="text-sm text-gray-500">{specialite.semestre}</p>
//                       <div className="flex justify-between mt-2 gap-2">
//                         <div className="text-center p-1">
//                           <p className="text-sm text-gray-500 uppercase">Total</p>
//                           <p className="text-lg font-bold text-gray-900">{specialite.total_etudiants}</p>
//                         </div>
//                         <div className="text-center p-1">
//                           <p className="text-sm text-gray-500 uppercase">Avec Stage</p>
//                           <p className="text-lg font-bold text-green-600">{specialite.avec_stage}</p>
//                         </div>
//                         <div className="text-center p-1">
//                           <p className="text-sm text-gray-500 uppercase">Sans Stage</p>
//                           <p className="text-lg font-bold text-red-600">{specialite.sans_stage}</p>
//                         </div>
//                         <div className="text-center p-1">
//                           <p className="text-sm text-gray-500 uppercase">Taux</p>
//                           <p className="text-lg font-bold text-indigo-600">{specialite.pourcentage_avec_stage}%</p>
//                         </div>
//                       </div>
//                     </div>

//                     {/* Tableau étudiants */}
//                     {specialite.etudiants && (
//                       <div className="p-4 overflow-x-auto">
//                         <table className="w-full table-auto">
//                           <thead>
//                             <tr className="bg-gray-50">
//                               <th className="px-3 py-2 text-left text-xs font-semibold text-gray-600 uppercase">Matricule</th>
//                               <th className="px-3 py-2 text-left text-xs font-semibold text-gray-600 uppercase">Nom</th>
//                               <th className="px-3 py-2 text-left text-xs font-semibold text-gray-600 uppercase">Prénom</th>
//                               <th className="px-3 py-2 text-center text-xs font-semibold text-gray-600 uppercase">Stage</th>
//                             </tr>
//                           </thead>
//                           <tbody>
//                             {specialite.etudiants.map((etu, i) => (
//                               <tr key={i} className="hover:bg-gray-50">
//                                 <td className="px-3 py-2 text-sm">{etu.matricule}</td>
//                                 <td className="px-3 py-2 text-sm">{etu.nom}</td>
//                                 <td className="px-3 py-2 text-sm">{etu.prenom}</td>
//                                 <td className="px-3 py-2 text-center">
//                                   {etu.has_stage ? (
//                                     <span className="inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium bg-green-100 text-green-700 border border-green-200">
//                                       <CheckCircle className="w-3 h-3" /> Validé
//                                     </span>
//                                   ) : (
//                                     <span className="inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium bg-red-100 text-red-700 border border-red-200">
//                                       <XCircle className="w-3 h-3" /> En attente
//                                     </span>
//                                   )}
//                                 </td>
//                               </tr>
//                             ))}
//                           </tbody>
//                         </table>
//                       </div>
//                     )}
//                   </div>
//                 ))}
//               </div>
//             )}
//           </>
//         )}
//       </main>
//     </div>
//   );
// }


import React, { useState, useEffect } from 'react';
import { ChevronDown, Users, CheckCircle, XCircle, BarChart3, FileText, Calendar, Filter } from 'lucide-react';
import apiService from './apiserver';

export default function StatistiqueStage() {
  const [selectedSemester, setSelectedSemester] = useState('');
  const [selectedSpecialite, setSelectedSpecialite] = useState('');
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [dropdownSemesterOpen, setDropdownSemesterOpen] = useState(false);
  const [dropdownSpecialiteOpen, setDropdownSpecialiteOpen] = useState(false);

  const semesterOptions = [
    { value: '', label: 'Tous les semestres' },
    { value: 'S2', label: 'Semestre 2' },
    { value: 'S4', label: 'Semestre 4' },
    { value: 'S6', label: 'Semestre 6' }
  ];

  const specialiteOptions = ['DSI', 'RSS', 'DWM'];

  const currentSemesterLabel = semesterOptions.find(opt => opt.value === selectedSemester)?.label || 'Tous les semestres';
  const currentSpecialiteLabel = selectedSpecialite || 'Toutes les spécialités';

  // Fonction fetchData avec tous les params
        const fetchData = async (semester = '', specialite = '') => {
          setLoading(true);
          setError(null);
          try {
            const params: Record<string, string> = {};
            if (semester) params.semester = semester;
            if (specialite) params.specialite = specialite;
      
            const res = await apiService.statistique_par_specialite(params);
            setData(res);
          } catch (err) {
            setError(err.message || 'Erreur lors du chargement des données');
            console.error(err);
          } finally {
            setLoading(false);
          }
        };

const getZip = async () => {
  try {
    const params: Record<string, string> = {};

    if (selectedSemester) params.semester = selectedSemester;
    if (selectedSpecialite) params.specialite = selectedSpecialite;

    const res = await apiService.getZip(params);

    const blob = new Blob([res.data], { type: 'application/zip' });
    const url = window.URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = 'etudiants_sans_stage.zip';
    document.body.appendChild(a);
    a.click();

    a.remove();
    window.URL.revokeObjectURL(url);
  } catch (err) {
    console.error('Erreur export ZIP', err);
  }
};


//   useEffect(() => {
//   getZip(); // seulement une fois au chargement
// }, []);


  useEffect(() => {

    fetchData(selectedSemester, selectedSpecialite);
  }, [selectedSemester, selectedSpecialite]);

  const handleSemesterChange = (semester) => {
    setSelectedSemester(semester);
    setDropdownSemesterOpen(false);
  };

  const handleSpecialiteChange = (specialite) => {
    setSelectedSpecialite(specialite);
    setDropdownSpecialiteOpen(false);
  };

  // Statistiques globales
  const globalStats = data.reduce((acc, item) => {
    acc.totalEtudiants += item.total_etudiants;
    acc.avecStage += item.avec_stage;
    acc.sansStage += item.sans_stage;
    return acc;
  }, { totalEtudiants: 0, avecStage: 0, sansStage: 0 });

  const globalPercentage = globalStats.totalEtudiants > 0
    ? ((globalStats.avecStage / globalStats.totalEtudiants) * 100).toFixed(1)
    : 0;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-md flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-semibold text-gray-900">Gestion des Stages</h1>
              <p className="text-sm text-gray-500">Tableau de bord administratif</p>
            </div>
          </div>

          <div className="flex items-center gap-4">


         <button
                onClick={getZip}
                className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
                >
                <FileText className="w-4 h-4" />
                Exporter CV
                </button>



            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Calendar className="w-4 h-4" />
              <span> Année académique  {data.length >0 ? data[0].annee : '' } </span>
            </div>

            {/* Filtre Semestre */}
            <div className="relative">
              <button
                onClick={() => setDropdownSemesterOpen(!dropdownSemesterOpen)}
                className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-md hover:bg-gray-50 text-sm font-medium text-gray-700"
              >
                <Filter className="w-4 h-4" />
                {currentSemesterLabel}
                <ChevronDown className={`w-4 h-4 transition-transform ${dropdownSemesterOpen ? 'rotate-180' : ''}`} />
              </button>
              {dropdownSemesterOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-20">
                  {semesterOptions.map(option => (
                    <button
                      key={option.value}
                      onClick={() => handleSemesterChange(option.value)}
                      className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 ${
                        selectedSemester === option.value ? 'bg-indigo-50 text-indigo-700 font-medium' : 'text-gray-700'
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Filtre Spécialité */}
            <div className="relative">
              <button
                onClick={() => setDropdownSpecialiteOpen(!dropdownSpecialiteOpen)}
                className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-md hover:bg-gray-50 text-sm font-medium text-gray-700"
              >
                <Filter className="w-4 h-4" />
                {currentSpecialiteLabel}
                <ChevronDown className={`w-4 h-4 transition-transform ${dropdownSpecialiteOpen ? 'rotate-180' : ''}`} />
              </button>
              {dropdownSpecialiteOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-20">
                  <button
                    onClick={() => handleSpecialiteChange('')}
                    className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 ${
                      selectedSpecialite === '' ? 'bg-indigo-50 text-indigo-700 font-medium' : 'text-gray-700'
                    }`}
                  >
                    Toutes les spécialités
                  </button>
                  {specialiteOptions.map(option => (
                    <button
                      key={option}
                      onClick={() => handleSpecialiteChange(option)}
                      className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 ${
                        selectedSpecialite === option ? 'bg-indigo-50 text-indigo-700 font-medium' : 'text-gray-700'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              )}
            </div>

          </div>
        </div>
      </header>

      {/* Contenu */}
      <main className="p-6">
        {loading ? (
          <div className="flex justify-center items-center h-96">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
              <p className="text-gray-600">Chargement des données...</p>
            </div>
          </div>
        ) : error ? (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded">
            <p className="text-red-700 font-medium">{error}</p>
          </div>
        ) : (
          <>
            {/* Si aucun semestre sélectionné */}
            {!selectedSemester && (
              <div className="overflow-x-auto bg-white border border-gray-200 rounded-lg">
                <table className="w-full table-auto">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="px-4 py-2 text-left text-xs font-semibold text-gray-600 uppercase">Semestre</th>
                      <th className="px-4 py-2 text-left text-xs font-semibold text-gray-600 uppercase">Spécialité</th>
                      <th className="px-4 py-2 text-center text-xs font-semibold text-gray-600 uppercase">Total</th>
                      <th className="px-4 py-2 text-center text-xs font-semibold text-gray-600 uppercase">Avec Stage</th>
                      <th className="px-4 py-2 text-center text-xs font-semibold text-gray-600 uppercase">Sans Stage</th>
                      <th className="px-4 py-2 text-center text-xs font-semibold text-gray-600 uppercase">Taux (%)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 bg-white">
                    {data.map((item, idx) => (
                      <tr key={idx} className="hover:bg-gray-50 transition-colors">
                        <td className="px-4 py-2 text-sm font-medium text-gray-900">{item.semestre}</td>
                        <td className="px-4 py-2 text-sm text-gray-900">{item.specialite}</td>
                        <td className="px-4 py-2 text-center text-sm font-semibold">{item.total_etudiants}</td>
                        <td className="px-4 py-2 text-center text-sm font-semibold text-green-600">{item.avec_stage}</td>
                        <td className="px-4 py-2 text-center text-sm font-semibold text-red-600">{item.sans_stage}</td>
                        <td className="px-4 py-2 text-center text-sm font-semibold text-indigo-600">{item.pourcentage_avec_stage}%</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="bg-gray-50">
                    <tr>
                      <td colSpan={2} className="px-4 py-2 font-bold text-gray-900">Total global</td>
                      <td className="px-4 py-2 text-center font-bold">{globalStats.totalEtudiants}</td>
                      <td className="px-4 py-2 text-center font-bold text-green-600">{globalStats.avecStage}</td>
                      <td className="px-4 py-2 text-center font-bold text-red-600">{globalStats.sansStage}</td>
                      <td className="px-4 py-2 text-center font-bold text-indigo-600">{globalPercentage}%</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            )}

            {/* Si semestre sélectionné */}
            {selectedSemester && (
              <div className="flex flex-wrap gap-6">
                {data.map((specialite, idx) => (
                  <div key={idx} className="bg-white border border-gray-200 rounded-lg w-full md:w-1/2 lg:w-1/3">
                    {/* Header spécialité */}
                    <div className="px-4 py-3 border-b border-gray-200 bg-gray-50">
                      <h3 className="text-lg font-semibold text-gray-900">{specialite.specialite}</h3>
                      <p className="text-sm text-gray-500">{specialite.semestre}</p>
                      <div className="flex justify-between mt-2 gap-2">
                        <div className="text-center p-1">
                          <p className="text-sm text-gray-500 uppercase">Total</p>
                          <p className="text-lg font-bold text-gray-900">{specialite.total_etudiants}</p>
                        </div>
                        <div className="text-center p-1">
                          <p className="text-sm text-gray-500 uppercase">Avec Stage</p>
                          <p className="text-lg font-bold text-green-600">{specialite.avec_stage}</p>
                        </div>
                        <div className="text-center p-1">
                          <p className="text-sm text-gray-500 uppercase">Sans Stage</p>
                          <p className="text-lg font-bold text-red-600">{specialite.sans_stage}</p>
                        </div>
                        <div className="text-center p-1">
                          <p className="text-sm text-gray-500 uppercase">Taux</p>
                          <p className="text-lg font-bold text-indigo-600">{specialite.pourcentage_avec_stage}%</p>
                        </div>
                      </div>
                    </div>

                    {/* Tableau étudiants */}
                    {specialite.etudiants && (
                      <div className="p-4 overflow-x-auto">
                        <table className="w-full table-auto">
                          <thead>
                            <tr className="bg-gray-50">
                              <th className="px-3 py-2 text-left text-xs font-semibold text-gray-600 uppercase">Matricule</th>
                              <th className="px-3 py-2 text-center text-xs font-semibold text-gray-600 uppercase">Stage</th>
                            </tr>
                          </thead>
                          <tbody>
                            {specialite.etudiants.map((etu, i) => (
                              <tr key={i} className="hover:bg-gray-50">
                                <td className="px-3 py-2 text-sm">{etu.matricule}</td>
                                <td className="px-3 py-2 text-center">
                                  {etu.has_stage ? (
                                    <span className="inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium bg-green-100 text-green-700 border border-green-200">
                                      <CheckCircle className="w-3 h-3" /> 
                                    </span>
                                  ) : (
                                    <span className="inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium bg-red-100 text-red-700 border border-red-200">
                                      <XCircle className="w-3 h-3" /> 
                                    </span>
                                  )}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
