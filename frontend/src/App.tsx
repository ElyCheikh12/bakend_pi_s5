/**
 * Composant principal de l'application
 * Gère le routing et l'authentification
 */
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import ProtectedRoute from './components/common/ProtectedRoute';
import LoadingSpinner from './components/common/LoadingSpinner';

// Pages publiques
import LoginPage from './pages/auth/LoginPage';
import UnauthorizedPage from './pages/UnauthorizedPage';

// Pages Admin
import AdminDashboard from './pages/admin/AdminDashboard';
import PartageProfil from './pages/Etudiant/profilPartage/PartageProfil';
import MainLayout from './pages/admin/MainLayout';
import AdminStudents from './pages/admin/AdminStudents';
import AdminCompany from './pages/admin/AdminCompany';
import AdminOffre from './pages/admin/AdminOffre';
import AdminStagaire from './pages/admin/AdminStagaire';
import AdminStudentsSpecialite from './pages/admin/AdminStudentsSpecialtite';
import EntrepriseLayout from './pages/Entreprise/EntrepriseLayout';
import EntrepriseOffres from './pages/Entreprise/EntrepriseOffres';
import EntrepriseStagaire from './pages/Entreprise/EntrepriseStagaire';
import EntrepriseProfil from './pages/Entreprise/EntrepriseProfil';
import EntrepriseStudentsOffre from './pages/Entreprise/EntrepriseStudentsOffre';
import EtudiantLayout from './pages/Etudiant/EtudiantLayout';
import EtudiantOffres from './pages/Etudiant/EtudiantOffres';
import Etudiantstages from './pages/Etudiant/Etudiantstages';
import EtudiantProfil from './pages/Etudiant/EtudiantProfil';
import StatistiqueStage from './pages/admin/StatistiqueStage';
import AdminEnseignant from './pages/admin/AdminEnseignant';
import { EntrepriseCreateOffre } from './pages/admin/EntrepriseCreateOffre';
// Importez vos autres composants admin depuis les anciens dossiers

// Pages Entreprise

// Pages Étudiant

/** Redirection automatique depuis la racine selon le rôle */
// const RootRedirect: React.FC = () => {
//   const { isAuthenticated, userType, isLoading } = useAuth();

//   if (isLoading) {
//     return <LoadingSpinner />;
//   }

//   if (!isAuthenticated) {
//     return <Navigate to="/login" replace />;
//   }

//   switch (userType.user_type) {
//     case 'admin':
//       return <Navigate to="/admin/dashboard" replace />;
//     case 'entreprise':
//       return <Navigate to="/entreprise/offres" replace />;
//     case 'etudiant':
//       return <Navigate to="/etudiant/profil" replace />;
//     default:
//       return <Navigate to="/login" replace />;
//   }
// };

const RootRedirect: React.FC = () => {
  const { isAuthenticated, userType, isLoading } = useAuth();

 if (isLoading) return <LoadingSpinner />;

  if (!isAuthenticated || !userType || !userType.user_type) {
    return <Navigate to="/login" replace />;
  }

  switch (userType.user_type) {
    case 'admin':
      return <Navigate to="/admin/dashboard" replace />;
    case 'entreprise':
      return <Navigate to="/entreprise/offres" replace />;
    case 'etudiant':
      return <Navigate to="/etudiant/profil" replace />;
    default:
      return <Navigate to="/login" replace />;
  }
  
};


/** Route de login qui redirige si déjà connecté */
const LoginRoute: React.FC = () => {
  const { isAuthenticated, userType, isLoading } = useAuth();

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (isAuthenticated && userType) {
    switch (userType.user_type) {
      case 'admin':
        return <Navigate to="/admin/dashboard" replace />;
      case 'entreprise':
        return <Navigate to="/entreprise/offres" replace />;
      case 'etudiant':
        return <Navigate to="/etudiant/profil" replace />;
    }
  }

  return <LoginPage />;
};

const AppRoutes: React.FC = () => {
  return (

    
    <>
    <Routes>
      {/* Racine */}
      <Route path="/" element={<RootRedirect />} />

      {/* Public */}
      <Route path="/login" element={<LoginRoute />} />
      <Route path="/unauthorized" element={<UnauthorizedPage />} />
      <Route path="/partage-profil/:std" element={<PartageProfil />} />

      {/* ADMIN */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute allowedTypes={['admin']}>
            <MainLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="dashboard" replace />} />
         
          <Route path="StatistiqueStage" element={<StatistiqueStage />} />
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="students" element={<AdminStudents />} />
        <Route path="companies" element={<AdminCompany />} />
        <Route path="offers" element={<AdminOffre />} />
        <Route path="stagiaires" element={<AdminStagaire />} />
        <Route path="students-specialite" element={<AdminStudentsSpecialite />} />
         <Route path="admin-enseignant" element={<AdminEnseignant />} />
        <Route path="admin-EntrepriseCreateOffre/:idEntreprise" element={<EntrepriseCreateOffre />} />
         
        
      </Route>

      {/* ENTREPRISE */}
      <Route
        path="/entreprise"
        element={
          <ProtectedRoute allowedTypes={['entreprise']}>
            <EntrepriseLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="offres" replace />} />
        <Route path="offres" element={<EntrepriseOffres />} />
        <Route path="stagiaires" element={<EntrepriseStagaire />} />
        <Route path="profil" element={<EntrepriseProfil />} />
        <Route path="students-offre" element={<EntrepriseStudentsOffre />} />
      </Route>

      {/* ETUDIANT */}
      <Route
        path="/etudiant"
        element={
          <ProtectedRoute allowedTypes={['etudiant']}>
            <EtudiantLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="profil" replace />} />
        <Route path="offres" element={<EtudiantOffres />} />
        <Route path="stages" element={<Etudiantstages />} />
        <Route path="profil" element={<EtudiantProfil />} />
      </Route>

      {/* Fallback pour toutes les autres URL */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
    </>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;
