import React, { useEffect, useState } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';

import MainLayout from './AdminComponnents/MainLayout';
import AdminStudents from './AdminComponnents/AdminStudnets';
import AdminCompany from './AdminComponnents/AdminCompany';
import AdminOffre from './AdminComponnents/AdminOffre';
import AdminStagaire from './AdminComponnents/AdminStagaire';
import AdminStudentsSpecialite from './AdminComponnents/AdminStudentsSpecialtite';

import EntrepriseLayout from './EntrepriseComponnents/EntrepriseLayout';
import EntrepriseOffres from './EntrepriseComponnents/EntrepriseOffres';
import EntrepriseStagaire from './EntrepriseComponnents/EntrepriseStagaire';
import EntrepriseProfil from './EntrepriseComponnents/EntrepriseProfil';

import EtudiantLayout from './EtudiantComponnents/EtudiantLayout';
import EtudiantOffres from './EtudiantComponnents/EtudiantOffres';
import EtudiantStages from './EtudiantComponnents/Etudiantstages';
import EtudiantProfil from './EtudiantComponnents/EtudiantProfil';
import PartageProfil from './EtudiantComponnents/profilPartage/PartageProfil';

import Login from './Login';
import EntrepriseStudentsOffre from './EntrepriseComponnents/EntrepriseStudentsOffre';

/** Hook centralisé pour auth */
const useAuth = () => {
  const accessToken = localStorage.getItem('access_token');
  const userType = localStorage.getItem('user_type');
  const isAuthenticated = !!accessToken && !!userType;
  return { accessToken, userType, isAuthenticated };
};

/** ProtectedRoute component */
const ProtectedRoute: React.FC<{ allowedTypes: string[], children: React.ReactNode }> = ({ allowedTypes, children }) => {
  const { isAuthenticated, userType } = useAuth();

  if (!isAuthenticated || !userType || !allowedTypes.includes(userType)) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};

/** Redirection automatique depuis la racine selon le rôle */
const RootRedirect: React.FC = () => {
  const { isAuthenticated, userType } = useAuth();

  if (!isAuthenticated) return <Navigate to="/login" replace />;

  switch (userType) {
    case 'admin': return <Navigate to="/admin/students" replace />;
    case 'entreprise': return <Navigate to="/entreprise/offres" replace />;
    case 'etudiant': return <Navigate to="/etudiant/profil" replace />;
    default: return <Navigate to="/login" replace />;
  }
};

/** LoginRoute pour empêcher l'accès à login si déjà connecté */
const LoginRoute: React.FC = () => {
  const { isAuthenticated, userType } = useAuth();

  if (isAuthenticated) {
    switch (userType) {
      case 'admin': return <Navigate to="/admin/students" replace />;
      case 'entreprise': return <Navigate to="/entreprise/offres" replace />;
      case 'etudiant': return <Navigate to="/etudiant/profil" replace />;
      default: return <Navigate to="/login" replace />;
    }
  }

  return <Login />;
};

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simuler une vérification initiale d'authentification
    setIsLoading(false);
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement...</p>
        </div>
      </div>
    );
  }

  return (
    <HashRouter>
      <Routes>
        {/* Racine */}
        <Route path="/" element={<RootRedirect />} />

        {/* Public */}
        <Route path="/login" element={<LoginRoute />} />
        <Route path="/PartageProfil" element={<PartageProfil />} />

        {/* ADMIN */}
        <Route path="/admin" element={
          <ProtectedRoute allowedTypes={['admin']}>
            <MainLayout />
          </ProtectedRoute>
        }>
          <Route index element={<AdminStudents />} />
          <Route path="students" element={<AdminStudents />} />
          <Route path="companies" element={<AdminCompany />} />
          <Route path="offers" element={<AdminOffre />} />
          <Route path="stagiaires" element={<AdminStagaire />} />
          <Route path="students-specialite" element={<AdminStudentsSpecialite />} />
        </Route>

        {/* ENTREPRISE */}
        <Route path="/entreprise" element={
          <ProtectedRoute allowedTypes={['entreprise']}>
            <EntrepriseLayout />
          </ProtectedRoute>
        }>
          <Route index element={<EntrepriseProfil />} />
          <Route path="offres" element={<EntrepriseOffres />} />
          <Route path="stagiaires" element={<EntrepriseStagaire />} />
          <Route path="profil" element={<EntrepriseProfil />} />
          <Route path="students-offre" element={<EntrepriseStudentsOffre />} />
        </Route>

        {/* ETUDIANT */}
        <Route path="/etudiant" element={
          <ProtectedRoute allowedTypes={['etudiant']}>
            <EtudiantLayout />
          </ProtectedRoute>
        }>
          <Route index element={<EtudiantProfil />} />
          <Route path="offres" element={<EtudiantOffres />} />
          <Route path="stages" element={<EtudiantStages />} />
          <Route path="profil" element={<EtudiantProfil />} />
        </Route>

        {/* Fallback pour toutes les autres URL */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </HashRouter>
  );
};

export default App;
