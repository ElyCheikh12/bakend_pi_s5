// import React, { useState, useEffect } from 'react';
// import { ChevronDown, Users, CheckCircle, XCircle, BarChart3, FileText, Calendar, Filter } from 'lucide-react';
// import apiService from './apiserver';

// export default function StatistiqueStage() {
//   const [selectedSemester, setSelectedSemester] = useState('');
//   const [selectedSpecialite, setSelectedSpecialite] = useState('');
//   const [data, setData] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [dropdownSemesterOpen, setDropdownSemesterOpen] = useState(false);
//   const [dropdownSpecialiteOpen, setDropdownSpecialiteOpen] = useState(false);

//   const semesterOptions = [
//     { value: '', label: 'Tous les semestres' },
//     { value: 'S2', label: 'Semestre 2' },
//     { value: 'S4', label: 'Semestre 4' },
//     { value: 'S6', label: 'Semestre 6' }
//   ];

//   const specialiteOptions = ['DSI', 'RSS', 'DWM'];

//   const currentSemesterLabel = semesterOptions.find(opt => opt.value === selectedSemester)?.label || 'Tous les semestres';
//   const currentSpecialiteLabel = selectedSpecialite || 'Toutes les spécialités';

//   // Fonction fetchData avec tous les params
//         const fetchData = async (semester = '', specialite = '') => {
//           setLoading(true);
//           setError(null);
//           try {
//             const params: Record<string, string> = {};
//             if (semester) params.semester = semester;
//             if (specialite) params.specialite = specialite;
      
//             const res = await apiService.statistique_par_specialite(params);
//             console.log(res);
//             setData(res);
//           } catch (err) {
//             setError(err.message || 'Erreur lors du chargement des données');
//             console.error(err);
//           } finally {
//             setLoading(false);
//           }
//         };

// const getZip = async () => {
//   try {
//     const params: Record<string, string> = {};

//     if (selectedSemester) params.semester = selectedSemester;
//     if (selectedSpecialite) params.specialite = selectedSpecialite;

//     const res = await apiService.getZip(params);

//     const blob = new Blob([res.data], { type: 'application/zip' });
//     const url = window.URL.createObjectURL(blob);

//     const a = document.createElement('a');
//     a.href = url;
//     a.download = 'etudiants_sans_stage.zip';
//     document.body.appendChild(a);
//     a.click();

//     a.remove();
//     window.URL.revokeObjectURL(url);
//   } catch (err) {
//     console.error('Erreur export ZIP', err);
//   }
// };


// //   useEffect(() => {
// //   getZip(); // seulement une fois au chargement
// // }, []);


//   useEffect(() => {

//     fetchData(selectedSemester, selectedSpecialite);
//   }, [selectedSemester, selectedSpecialite]);

//   const handleSemesterChange = (semester) => {
//     setSelectedSemester(semester);
//     setDropdownSemesterOpen(false);
//   };

//   const handleSpecialiteChange = (specialite) => {
//     setSelectedSpecialite(specialite);
//     setDropdownSpecialiteOpen(false);
//   };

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


//          <button
//                 onClick={getZip}
//                 className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
//                 >
//                 <FileText className="w-4 h-4" />
//                 Exporter CV
//                 </button>



//             <div className="flex items-center gap-2 text-sm text-gray-600">
//               <Calendar className="w-4 h-4" />
//               <span> Année académique  {data.length >0 ? data[0].annee : '' } </span>
//             </div>

//             {/* Filtre Semestre */}
//             <div className="relative">
//               <button
//                 onClick={() => setDropdownSemesterOpen(!dropdownSemesterOpen)}
//                 className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-md hover:bg-gray-50 text-sm font-medium text-gray-700"
//               >
//                 <Filter className="w-4 h-4" />
//                 {currentSemesterLabel}
//                 <ChevronDown className={`w-4 h-4 transition-transform ${dropdownSemesterOpen ? 'rotate-180' : ''}`} />
//               </button>
//               {dropdownSemesterOpen && (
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

//             {/* Filtre Spécialité */}
//             <div className="relative">
//               <button
//                 onClick={() => setDropdownSpecialiteOpen(!dropdownSpecialiteOpen)}
//                 className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-md hover:bg-gray-50 text-sm font-medium text-gray-700"
//               >
//                 <Filter className="w-4 h-4" />
//                 {currentSpecialiteLabel}
//                 <ChevronDown className={`w-4 h-4 transition-transform ${dropdownSpecialiteOpen ? 'rotate-180' : ''}`} />
//               </button>
//               {dropdownSpecialiteOpen && (
//                 <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-20">
//                   <button
//                     onClick={() => handleSpecialiteChange('')}
//                     className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 ${
//                       selectedSpecialite === '' ? 'bg-indigo-50 text-indigo-700 font-medium' : 'text-gray-700'
//                     }`}
//                   >
//                     Toutes les spécialités
//                   </button>
//                   {specialiteOptions.map(option => (
//                     <button
//                       key={option}
//                       onClick={() => handleSpecialiteChange(option)}
//                       className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 ${
//                         selectedSpecialite === option ? 'bg-indigo-50 text-indigo-700 font-medium' : 'text-gray-700'
//                       }`}
//                     >
//                       {option}
//                     </button>
//                   ))}
//                 </div>
//               )}
//             </div>

//           </div>
//         </div>
//       </header>

//       {/* Contenu */}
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
//             {/* Si aucun semestre sélectionné */}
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
//                       <th className="px-4 py-2 text-center text-xs font-semibold text-gray-600 uppercase">Pourcentage en Stage (%)</th>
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

//             {/* Si semestre sélectionné */}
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
//                           <p className="text-sm text-gray-500 uppercase">Pourcentage en stage</p>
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
//                               <th className="px-3 py-2 text-center text-xs font-semibold text-gray-600 uppercase">Stage</th>
//                             </tr>
//                           </thead>
//                           <tbody>
//                             {specialite.etudiants.map((etu, i) => (
//                               <tr key={i} className="hover:bg-gray-50">
//                                 <td className="px-3 py-2 text-sm">{etu.matricule}</td>
//                                 <td className="px-3 py-2 text-center">
//                                   {etu.has_stage ? (
//                                     <span className="inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium bg-green-100 text-green-700 border border-green-200">
//                                       <CheckCircle className="w-3 h-3" /> 
//                                     </span>
//                                   ) : (
//                                     <span className="inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium bg-red-100 text-red-700 border border-red-200">
//                                       <XCircle className="w-3 h-3" /> 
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
import { ChevronDown, Users, CheckCircle, XCircle, BarChart3, FileText, Calendar, Filter, Download, FileSpreadsheet } from 'lucide-react';
import apiService from './apiserver';

export default function StatistiqueStage() {
  const [selectedSemester, setSelectedSemester] = useState('');
  const [selectedSpecialite, setSelectedSpecialite] = useState('');
  const [selectedYear, setSelectedYear] = useState('');
  const [responseData, setResponseData] = useState({ data: [], metadata: {} });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [years, setYears] = useState([]);
  const [dropdownSemesterOpen, setDropdownSemesterOpen] = useState(false);
  const [dropdownSpecialiteOpen, setDropdownSpecialiteOpen] = useState(false);
  const [dropdownYearOpen, setDropdownYearOpen] = useState(false);
  const [exportLoading, setExportLoading] = useState(false);

  const semesterOptions = [
    { value: '', label: 'Tous les semestres' },
    { value: 'S2', label: 'Semestre 2' },
    { value: 'S4', label: 'Semestre 4' },
    { value: 'S6', label: 'Semestre 6' }
  ];

  const specialiteOptions = ['DSI', 'RSS', 'DWM'];

  const currentSemesterLabel = semesterOptions.find(opt => opt.value === selectedSemester)?.label || 'Tous les semestres';
  const currentSpecialiteLabel = selectedSpecialite || 'Toutes les spécialités';
  const currentYearLabel = selectedYear ? `Année ${selectedYear}` : 'Toutes les années';

  // Fonction pour récupérer les années disponibles
  const fetchYears = async () => {
    try {
      const data = await apiService.getYears();
      setYears(data);
      // Sélectionner la première année par défaut
      if (data.length > 0 && !selectedYear) {
        setSelectedYear(data[0].toString());
      }
    } catch (err) {
      console.error('Erreur chargement années:', err);
    }
  };

  // Fonction fetchData avec tous les params
  const fetchData = async (semester = '', specialite = '', year = '') => {
    setLoading(true);
    setError(null);
    try {
      const params: Record<string, string> = {};
      if (semester) params.semester = semester;
      if (specialite) params.specialite = specialite;
      if (year) params.year = year;

      const res = await apiService.statistique_par_specialite(params);
      console.log('Données reçues:', res);
      
      // S'assurer que nous avons toujours un objet avec data et metadata
      if (Array.isArray(res)) {
        // Ancien format (tableau simple)
        setResponseData({
          data: res,
          metadata: {
            annee_courante: year || '',
            annees_disponibles: years,
            total_groupes: res.length
          }
        });
      } else {
        // Nouveau format (objet avec data et metadata)
        setResponseData(res);
      }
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
      if (selectedYear) params.year = selectedYear;

      const res = await apiService.getZip(params);
      const blob = new Blob([res.data], { type: 'application/zip' });
      const url = window.URL.createObjectURL(blob);

      const a = document.createElement('a');
      a.href = url;
      a.download = `etudiants_sans_stage_${selectedYear || 'all'}.zip`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error('Erreur export ZIP', err);
      alert('Erreur lors de l\'export ZIP');
    }
  };

  useEffect(() => {
    fetchYears();
  }, []);

  useEffect(() => {
    if (years.length > 0) {
      fetchData(selectedSemester, selectedSpecialite, selectedYear || years[0]);
    }
  }, [selectedSemester, selectedSpecialite, selectedYear, years]);

  const handleSemesterChange = (semester) => {
    setSelectedSemester(semester);
    setDropdownSemesterOpen(false);
  };

  const handleSpecialiteChange = (specialite) => {
    setSelectedSpecialite(specialite);
    setDropdownSpecialiteOpen(false);
  };

  const handleYearChange = (year) => {
    setSelectedYear(year);
    setDropdownYearOpen(false);
  };

  // Statistiques globales - utiliser responseData.data
  const globalStats = responseData.data.reduce((acc, item) => {
    acc.totalEtudiants += item.total_etudiants || 0;
    acc.avecStage += item.avec_stage || 0;
    acc.sansStage += item.sans_stage || 0;
    return acc;
  }, { totalEtudiants: 0, avecStage: 0, sansStage: 0 });

  const globalPercentage = globalStats.totalEtudiants > 0
    ? ((globalStats.avecStage / globalStats.totalEtudiants) * 100).toFixed(1)
    : 0;

  // Récupérer l'année depuis les métadonnées ou données
  // const currentYearFromData = responseData.metadata?.a || 
  //   (responseData.data.length > 0 && responseData.data[0].annee 
  //     ? (Array.isArray(responseData.data[0].annee) 
  //       ? responseData.data[0].annee.join(', ') 
  //       : responseData.data[0].annee)
  //     : selectedYear || '');

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="px-6 py-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center shadow-md">
              <BarChart3 className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Statistiques des Stages</h1>
              <p className="text-sm text-gray-500">Tableau de bord administratif</p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-start md:items-center gap-3 w-full md:w-auto">
            <div className="flex flex-wrap gap-2">
              {/* Bouton Export Excel */}
             

              {/* Bouton Export CV */}
              <button
                onClick={getZip}
                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all shadow-md"
              >
                <Download className="w-4 h-4" />
                CV ZIP
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              {/* Filtre Année */}
              <div className="relative">
                <button
                  onClick={() => setDropdownYearOpen(!dropdownYearOpen)}
                  className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 text-sm font-medium text-gray-700 shadow-sm"
                >
                  <Calendar className="w-4 h-4" />
                  {currentYearLabel}
                  <ChevronDown className={`w-4 h-4 transition-transform ${dropdownYearOpen ? 'rotate-180' : ''}`} />
                </button>
                {dropdownYearOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-20">
                    {/* <button
                      onClick={() => handleYearChange('')}
                      className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 ${
                        selectedYear === '' ? 'bg-indigo-50 text-indigo-700 font-medium' : 'text-gray-700'
                      }`}
                    >
                    </button> */}
                    {years.map(year => (
                      <button
                        key={year}
                        onClick={() => handleYearChange(year.toString())}
                        className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 ${
                          selectedYear === year.toString() ? 'bg-indigo-50 text-indigo-700 font-medium' : 'text-gray-700'
                        }`}
                      >
                        Année {year}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Filtre Semestre */}
              <div className="relative">
                <button
                  onClick={() => setDropdownSemesterOpen(!dropdownSemesterOpen)}
                  className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 text-sm font-medium text-gray-700 shadow-sm"
                >
                  <Filter className="w-4 h-4" />
                  {currentSemesterLabel}
                  <ChevronDown className={`w-4 h-4 transition-transform ${dropdownSemesterOpen ? 'rotate-180' : ''}`} />
                </button>
                {dropdownSemesterOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-20">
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
                  className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 text-sm font-medium text-gray-700 shadow-sm"
                >
                  <Filter className="w-4 h-4" />
                  {currentSpecialiteLabel}
                  <ChevronDown className={`w-4 h-4 transition-transform ${dropdownSpecialiteOpen ? 'rotate-180' : ''}`} />
                </button>
                {dropdownSpecialiteOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-20">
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
        </div>
      </header>

      {/* Banner info année */}
      {/* {currentYearFromData && (
        <div className="px-6 pt-4">
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-3">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-600" />
                <span className="font-medium text-blue-800">Année académique :</span>
                <span className="font-bold text-blue-900">{currentYearFromData}</span>
              </div>
              <div className="text-sm text-blue-700">
                {responseData.data.length} groupe(s) trouvé(s) • 
              </div>
            </div>
          </div>
        </div>
      )} */}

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
          <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-lg">
            <p className="text-red-700 font-medium">{error}</p>
          </div>
        ) : (
          <>
            {/* Statistiques globales */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500 uppercase font-medium">Total Étudiants</p>
                    <p className="text-2xl font-bold text-gray-900 mt-1">{globalStats.totalEtudiants}</p>
                  </div>
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Users className="w-5 h-5 text-blue-600" />
                  </div>
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500 uppercase font-medium">Avec Stage</p>
                    <p className="text-2xl font-bold text-green-600 mt-1">{globalStats.avecStage}</p>
                  </div>
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  </div>
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500 uppercase font-medium">Sans Stage</p>
                    <p className="text-2xl font-bold text-red-600 mt-1">{globalStats.sansStage}</p>
                  </div>
                  <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                    <XCircle className="w-5 h-5 text-red-600" />
                  </div>
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500 uppercase font-medium">Taux En Stage</p>
                    <p className="text-2xl font-bold text-indigo-600 mt-1">{globalPercentage}%</p>
                  </div>
                  <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
                    <BarChart3 className="w-5 h-5 text-indigo-600" />
                  </div>
                </div>
              </div>
            </div>

            {/* Si aucun semestre sélectionné */}
            {!selectedSemester && responseData.data.length > 0 && (
              <div className="overflow-hidden bg-white border border-gray-200 rounded-xl shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-gray-50">
                        <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Semestre</th>
                        <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Spécialité</th>
                        <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">Total</th>
                        <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">Avec Stage</th>
                        <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">Sans Stage</th>
                        <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">Taux (%)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {responseData.data.map((item, idx) => (
                        <tr key={idx} className="hover:bg-gray-50 transition-colors">
                          <td className="px-4 py-3 text-sm font-medium text-gray-900">{item.semestre}</td>
                          <td className="px-4 py-3 text-sm text-gray-900">{item.specialite}</td>
                          <td className="px-4 py-3 text-center text-sm font-semibold">{item.total_etudiants}</td>
                          <td className="px-4 py-3 text-center">
                            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700 border border-green-200">
                              <CheckCircle className="w-3 h-3" />
                              {item.avec_stage}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-center">
                            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-700 border border-red-200">
                              <XCircle className="w-3 h-3" />
                              {item.sans_stage}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-center">
                            <div className="relative">
                              <div className="w-full bg-gray-200 rounded-full h-2">
                                <div 
                                  className="bg-indigo-600 h-2 rounded-full" 
                                  style={{ width: `${item.pourcentage_avec_stage}%` }}
                                ></div>
                              </div>
                              <span className="text-sm font-semibold text-indigo-600 ml-2">
                                {item.pourcentage_avec_stage}%
                              </span>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot className="bg-gray-50">
                      <tr>
                        <td colSpan={2} className="px-4 py-3 font-bold text-gray-900">Total global</td>
                        <td className="px-4 py-3 text-center font-bold text-gray-900">{globalStats.totalEtudiants}</td>
                        <td className="px-4 py-3 text-center">
                          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-bold bg-green-100 text-green-700 border border-green-200">
                            <CheckCircle className="w-3 h-3" />
                            {globalStats.avecStage}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-bold bg-red-100 text-red-700 border border-red-200">
                            <XCircle className="w-3 h-3" />
                            {globalStats.sansStage}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-center font-bold text-indigo-600">{globalPercentage}%</td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              </div>
            )}

            {/* Si semestre sélectionné */}
            {selectedSemester && responseData.data.length > 0 && (
              <div className="flex flex-wrap gap-6">
                {responseData.data.map((specialite, idx) => (
                  <div key={idx} className="bg-white border border-gray-200 rounded-xl w-full md:w-1/2 lg:w-1/3 shadow-sm">
                    {/* Header spécialité */}
                    <div className="px-4 py-3 border-b border-gray-200 bg-gradient-to-r from-gray-50 to-white">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="text-lg font-bold text-gray-900">{specialite.specialite}</h3>
                          <p className="text-sm text-gray-500">{specialite.semestre}</p>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-indigo-600">{specialite.pourcentage_avec_stage}%</div>
                          <div className="text-xs text-gray-500">Taux En stage</div>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-3 gap-2 mt-3">
                        <div className="text-center p-2 bg-blue-50 rounded-lg">
                          <p className="text-xs text-gray-500 uppercase">Total</p>
                          <p className="text-lg font-bold text-gray-900">{specialite.total_etudiants}</p>
                        </div>
                        <div className="text-center p-2 bg-green-50 rounded-lg">
                          <p className="text-xs text-gray-500 uppercase">Avec Stage</p>
                          <p className="text-lg font-bold text-green-600">{specialite.avec_stage}</p>
                        </div>
                        <div className="text-center p-2 bg-red-50 rounded-lg">
                          <p className="text-xs text-gray-500 uppercase">Sans Stage</p>
                          <p className="text-lg font-bold text-red-600">{specialite.sans_stage}</p>
                        </div>
                      </div>
                    </div>

                    {/* Tableau étudiants */}
                    {specialite.etudiants && (
                      <div className="p-4 overflow-x-auto">
                        <table className="w-full">
                          <thead>
                            <tr className="bg-gray-50">
                              <th className="px-3 py-2 text-left text-xs font-semibold text-gray-600 uppercase">Matricule</th>
                              <th className="px-3 py-2 text-center text-xs font-semibold text-gray-600 uppercase">Statut Stage</th>
                            </tr>
                          </thead>
                          <tbody>
                            {specialite.etudiants.map((etu, i) => (
                              <tr key={i} className="hover:bg-gray-50 border-b border-gray-100 last:border-b-0">
                                <td className="px-3 py-2 text-sm font-medium text-gray-900">{etu.matricule}</td>
                                <td className="px-3 py-2 text-center">
                                  {etu.has_stage ? (
                                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700 border border-green-200">
                                      <CheckCircle className="w-3 h-3" />
                                      Avec stage
                                    </span>
                                  ) : (
                                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-red-100 text-red-700 border border-red-200">
                                      <XCircle className="w-3 h-3" />
                                      Sans stage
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

            {/* Message si pas de données */}
            {responseData.data.length === 0 && !loading && !error && (
              <div className="text-center py-12 bg-white border border-gray-200 rounded-xl">
                <BarChart3 className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-500">Aucune donnée disponible</h3>
                <p className="text-gray-400 mt-1">
                  Aucune statistique trouvée pour les filtres sélectionnés.
                </p>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}