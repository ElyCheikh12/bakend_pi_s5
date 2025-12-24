// import React, { useState, useEffect } from 'react';
// import { UserRole, Student, Company, InternshipOffer, InternshipRecord, InternshipStatus } from './types';
// import { MOCK_RECORDS } from './constants';
// import { Button, Card, Badge } from './components/SharedUI';
// import AdminDashboard from './views/AdminDashboard';
// import CompanyDashboard from './views/CompanyDashboard';
// import StudentDashboard from './views/StudentDashboard';
// import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// import StudentListIntersed from './views/StudentListIntersed';
// import { Login } from './views/Login'; // Import séparé

// const App: React.FC = () => {
//   const [currentRole, setCurrentRole] = useState<UserRole | null>(null);
//   const [students, setStudents] = useState<Student[]>([]);
//   const [companies, setCompanies] = useState<Company[]>([]);
//   const [offers, setOffers] = useState<InternshipOffer[]>([]);
//   const [records, setRecords] = useState<InternshipRecord[]>(MOCK_RECORDS);
//   const [notifications, setNotifications] = useState<any[]>([]);

//   // Simple authentication simulation
//   // const currentUser = currentRole === 'STUDENT' ? students[0] : (currentRole === 'COMPANY' ? companies[0] : null);

//   const addOffer = (newOffer: InternshipOffer) => setOffers(prev => [newOffer, ...prev]);
  
//   const updateRecord = (recordId: string, updates: Partial<InternshipRecord>) => {
//     setRecords(prev => prev.map(r => r.id === recordId ? { ...r, ...updates } : r));
    
//     // Auto-archive logic if attestation is submitted
//     if (updates.attestationUrl) {
//       setRecords(prev => prev.map(r => r.id === recordId ? { ...r, status: InternshipStatus.ARCHIVED } : r));
//     }
//   };

//   const createRecord = (newRecord: InternshipRecord) => {
//     setRecords(prev => [newRecord, ...prev]);
//     // Mark student as having internship
//     setStudents(prev => prev.map(s => s.id === newRecord.studentId ? { ...s, hasInternship: true } : s));
//   };

//   // Écran de sélection du rôle (page d'accueil)
//   // const RoleSelectionScreen = () => (
//   //   <div className="min-h-screen flex items-center justify-center bg-slate-900 p-6">
//   //     <div className="max-w-4xl w-full">
//   //       <div className="text-center mb-12">
//   //         <h1 className="text-5xl font-extrabold text-white mb-4 tracking-tight">StageFlow</h1>
//   //         <p className="text-slate-400 text-xl">Plateforme Intégrée de Gestion des Stages Académiques</p>
//   //       </div>
        
//   //       <div className="grid md:grid-cols-3 gap-6">
//   //         {[
//   //           { role: 'STUDENT' as UserRole, icon: 'fa-user-graduate', title: 'Étudiant', color: 'bg-sky-500', desc: 'Gérez votre profil, trouvez un stage et soumettez vos documents.' },
//   //           { role: 'COMPANY' as UserRole, icon: 'fa-building', title: 'Entreprise', color: 'bg-emerald-500', desc: 'Publiez des offres, recrutez des talents et évaluez vos stagiaires.' },
//   //           { role: 'ADMIN' as UserRole, icon: 'fa-user-shield', title: 'Administrateur', color: 'bg-indigo-500', desc: 'Pilotez l\'ensemble du cursus de stage et gérez les conventions.' },
//   //         ].map((item) => (
//   //           <button
//   //             key={item.role}
//   //             onClick={() => setCurrentRole(item.role)}
//   //             className="group relative bg-slate-800 border border-slate-700 p-8 rounded-3xl hover:border-white/20 transition-all hover:-translate-y-2 hover:shadow-2xl text-left"
//   //           >
//   //             <div className={`${item.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-lg transform transition-transform group-hover:scale-110`}>
//   //               <i className={`fas ${item.icon} text-white text-2xl`}></i>
//   //             </div>
//   //             <h2 className="text-2xl font-bold text-white mb-2">{item.title}</h2>
//   //             <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
//   //             <div className="mt-6 flex items-center text-white font-medium opacity-0 group-hover:opacity-100 transition-opacity">
//   //               Entrer <i className="fas fa-arrow-right ml-2"></i>
//   //             </div>
//   //           </button>
//   //         ))}
//   //       </div>
//   //     </div>
//   //   </div>
//   // );

//   // Layout commun pour les dashboards
//   const DashboardLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => (
//     <div className="min-h-screen bg-slate-50 flex">
//       {/* Sidebar navigation */}
//       <aside className="w-72 bg-white border-r border-slate-200 hidden lg:flex flex-col sticky top-0 h-screen">
//         <div className="p-6 border-b border-slate-100 flex items-center gap-3">
//           <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-indigo-200 shadow-lg">
//             <i className="fas fa-graduation-cap"></i>
//           </div>
//           <span className="text-xl font-bold tracking-tight">StageFlow</span>
//         </div>
        
//         <nav className="flex-1 p-4 space-y-1">
//           <p className="px-4 py-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">Espace {currentRole}</p>
//           <a href="#" className="flex items-center gap-3 px-4 py-3 text-indigo-600 bg-indigo-50 rounded-xl font-medium">
//             <i className="fas fa-chart-line"></i> Dashboard
//           </a>
//         </nav>

//         <div className="p-4 border-t border-slate-100">
//           <div className="bg-slate-50 p-4 rounded-xl mb-4">
//             <p className="text-xs text-slate-500 mb-1">Connecté en tant que</p>
//             <p className="text-sm font-bold truncate">
//               {/* {currentRole === 'ADMIN' ? 'Gestionnaire Stages' : (currentUser as any)?.name || (currentUser as any)?.firstName + ' ' + (currentUser as any)?.lastName} */}
//             </p>
//           </div>
//           <Button variant="outline" className="w-full" onClick={() => setCurrentRole(null)}>
//             <i className="fas fa-sign-out-alt"></i> Déconnexion
//           </Button>
//         </div>
//       </aside>

//       <main className="flex-1 p-6 lg:p-10">
//         <header className="flex justify-between items-center mb-10">
//           <div>
//             <h1 className="text-3xl font-bold text-slate-900">Bienvenue</h1>
//             <p className="text-slate-500">Gérez vos activités de stage en un clin d'oeil.</p>
//           </div>
//           <div className="flex gap-4 items-center">
//             <button className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center relative hover:bg-white transition-colors">
//               <i className="far fa-bell text-slate-600"></i>
//               <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
//             </button>
//             <div className="w-10 h-10 rounded-full bg-slate-200 border border-white shadow-sm overflow-hidden">
//               <img src="https://picsum.photos/40/40" alt="Avatar" />
//             </div>
//           </div>
//         </header>
//         {children}
//       </main>
//     </div>
//   );

  

//   return (
//     <Router>
//       <Routes>
//         {/* Route de login */}
//         <Route path="/login" element={<Login />} />
        
//         {/* Page d'accueil avec sélection de rôle */}
//         <Route 
//           path="/" 
//           element={!currentRole ? <Login /> : <Login />} 
//         />

//         {/* Dashboard étudiant */}
//         <Route 
//           path="/dashboard/student" 
//           element={
//             currentRole === 'etudiant' ? (
//               <DashboardLayout>
//                 <StudentDashboard 
//                   student={students[0]} 
//                   offers={offers}
//                   records={records}
//                   updateRecord={updateRecord}
//                   createRecord={createRecord}
//                 />
//               </DashboardLayout>
//             ) : (
//               <Navigate to="/" />
//             )
//           } 
//         />

//         {/* Étudiants intéressés par une offre */}
//         <Route 
//           path="/company/students-interested/:idoffre" 
//           element={
//             currentRole === 'entreprise' ? (
//               <DashboardLayout>
//                 <StudentListIntersed />
//               </DashboardLayout>
//             ) : (
//               <Navigate to="/" />
//             )
//           } 
//         />

//         {/* Dashboard entreprise */}
//         <Route 
//           path="/dashboard/company" 
//           element={
//             currentRole === 'entreprise' ? (
//               <DashboardLayout>
//                 <CompanyDashboard 
//                   company={companies[0]} 
//                   students={students} 
//                   records={records}
//                   addOffer={addOffer}
//                   updateRecord={updateRecord}
//                 />
//               </DashboardLayout>
//             ) : (
//               <Navigate to="/" />
//             )
//           } 
//         />

//         {/* Dashboard admin */}
//         <Route 
//           path="/dashboard/admin" 
//           element={
//             currentRole === 'admin' ? (
//               <DashboardLayout>
//                 <AdminDashboard 
//                   records={records}
//                   companies={companies}
//                   offers={offers}
//                   updateRecord={updateRecord}
//                 />
//               </DashboardLayout>
//             ) : (
//               <Navigate to="/" />
//             )
//           } 
//         />

//         {/* Page 404 */}
//         <Route path="*" element={
//           <div className="min-h-screen flex items-center justify-center">
//             <div className="text-center">
//               <h1 className="text-9xl font-bold text-slate-300">404</h1>
//               <p className="text-2xl mt-4 text-slate-600">Page non trouvée</p>
//               <Button 
//                 className="mt-8" 
//                 onClick={() => window.location.href = '/'}
//               >
//                 Retour à l'accueil
//               </Button>
//             </div>
//           </div>
//         } />
//       </Routes>
//     </Router>
//   );
// };

// export default App;
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { UserRole, Student, Company, InternshipOffer, InternshipRecord, InternshipStatus } from './types';
import { MOCK_RECORDS } from './constants';
import { Login } from './views/Login';
import AdminDashboard from './views/AdminDashboard';
import CompanyDashboard from './views/CompanyDashboard';
import StudentDashboard from './views/StudentDashboard';
import StudentListIntersed from './views/StudentListIntersed';
import { Button } from './components/SharedUI';

const App: React.FC = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [companies, setCompanies] = useState<Company[]>([]);
  const [offers, setOffers] = useState<InternshipOffer[]>([]);
  const [records, setRecords] = useState<InternshipRecord[]>(MOCK_RECORDS);

  // Récupérer le rôle depuis localStorage
  const currentRole = localStorage.getItem('role') as UserRole | null;

  const addOffer = (newOffer: InternshipOffer) => setOffers(prev => [newOffer, ...prev]);

  const updateRecord = (recordId: string, updates: Partial<InternshipRecord>) => {
    setRecords(prev => prev.map(r => r.id === recordId ? { ...r, ...updates } : r));
    if (updates.attestationUrl) {
      setRecords(prev => prev.map(r => r.id === recordId ? { ...r, status: InternshipStatus.ARCHIVED } : r));
    }
  };

  const createRecord = (newRecord: InternshipRecord) => {
    setRecords(prev => [newRecord, ...prev]);
    setStudents(prev => prev.map(s => s.id === newRecord.studentId ? { ...s, hasInternship: true } : s));
  };

  const DashboardLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <div className="min-h-screen bg-slate-50 flex">
      <aside className="w-72 bg-white border-r border-slate-200 hidden lg:flex flex-col sticky top-0 h-screen">
        <div className="p-6 border-b border-slate-100 flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-indigo-200 shadow-lg">
            <i className="fas fa-graduation-cap"></i>
          </div>
          <span className="text-xl font-bold tracking-tight">StageFlow</span>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          <p className="px-4 py-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">Espace {currentRole}</p>
          <a href="#" className="flex items-center gap-3 px-4 py-3 text-indigo-600 bg-indigo-50 rounded-xl font-medium">
            <i className="fas fa-chart-line"></i> Dashboard
          </a>
        </nav>
        <div className="p-4 border-t border-slate-100">
          <div className="bg-slate-50 p-4 rounded-xl mb-4">
            <p className="text-xs text-slate-500 mb-1">Connecté en tant que</p>
            <p className="text-sm font-bold truncate">{currentRole}</p>
          </div>
          <Button variant="outline" className="w-full" onClick={() => {
            localStorage.clear();
            window.location.href = '/login';
          }}>
            <i className="fas fa-sign-out-alt"></i> Déconnexion
          </Button>
        </div>
      </aside>
      <main className="flex-1 p-6 lg:p-10">{children}</main>
    </div>
  );

  return (
    <Router>
      <Routes>
        {/* Login */}
        <Route path="/login" element={<Login />} />

        {/* Page d'accueil redirige selon le rôle */}
        <Route path="/" element={
          currentRole ? <Navigate to={`/dashboard/${currentRole}`} replace /> : <Navigate to="/login" replace />
        } />

        {/* Dashboard étudiant */}
        <Route path="/dashboard/etudiant" element={
          currentRole === 'etudiant' ? (
            <DashboardLayout>
              <StudentDashboard 
                student={students[0]} 
                offers={offers} 
                records={records} 
                updateRecord={updateRecord} 
                createRecord={createRecord} 
              />
            </DashboardLayout>
          ) : <Navigate to="/login" replace />
        } />

        {/* Dashboard entreprise */}
        <Route path="/dashboard/entreprise" element={
          currentRole === 'entreprise' ? (
            <DashboardLayout>
              <CompanyDashboard 
                company={companies[0]} 
                students={students} 
                records={records} 
                addOffer={addOffer} 
                updateRecord={updateRecord} 
              />
            </DashboardLayout>
          ) : <Navigate to="/login" replace />
        } />

        {/* Étudiants intéressés */}
        <Route path="/company/students-interested/:idoffre" element={
          currentRole === 'entreprise' ? (
            <DashboardLayout>
              <StudentListIntersed />
            </DashboardLayout>
          ) : <Navigate to="/login" replace />
        } />

        {/* Dashboard admin */}
        <Route path="/dashboard/admin" element={
          currentRole === 'admin' ? (
            <DashboardLayout>
              <AdminDashboard 
                records={records} 
                companies={companies} 
                offers={offers} 
                updateRecord={updateRecord} 
              />
            </DashboardLayout>
          ) : <Navigate to="/login" replace />
        } />

        {/* Page 404 */}
        <Route path="*" element={
          <div className="min-h-screen flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-9xl font-bold text-slate-300">404</h1>
              <p className="text-2xl mt-4 text-slate-600">Page non trouvée</p>
              <Button className="mt-8" onClick={() => window.location.href = '/'}>
                Retour à l'accueil
              </Button>
            </div>
          </div>
        } />
      </Routes>
    </Router>
  );
};

export default App;
