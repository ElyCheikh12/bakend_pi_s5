
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import MainLayout from './AdminComponnents/MainLayout';
import AdminStudents from './AdminComponnents/AdminStudnets';
import AdminCompany from './AdminComponnents/AdminCompany';
import AdminOffre from './AdminComponnents/AdminOffre';
import AdminStagaire from './AdminComponnents/AdminStagaire';

import EntrepriseLayout from './EntrepriseComponnents/EntrepriseLayout';
import EntrepriseOffres from './EntrepriseComponnents/EntrepriseOffres';
import EntrepriseStagaire from './EntrepriseComponnents/EntrepriseStagaire';
import EntrepriseProfil from './EntrepriseComponnents/EntrepriseProfil';

import EtudiantLayout from './EtudiantComponnents/EtudiantLayout';
import EtudiantOffres from './EtudiantComponnents/EtudiantOffres';
import Etudiantstages from './EtudiantComponnents/Etudiantstages';
import EtudiantProfil from './EtudiantComponnents/EtudiantProfil';
import PartageProfil from './EtudiantComponnents/profilPartage/PartageProfil';

import SignInForm from './Login';
import AdminStudentsSpecialite from './AdminComponnents/AdminStudentsSpecialtite';

// Fonction pour vérifier auth depuis localStorage
const useAuthFromLocalStorage = () => {
  const access = localStorage.getItem('access_token');
  const userType = localStorage.getItem('user_type');
  const isAuthenticated = !!access;
  return { isAuthenticated, userType };
};

// ProtectedRoute simplifié
const ProtectedRoute: React.FC<{ allowedTypes: string[], children: React.ReactNode }> = ({ allowedTypes, children }) => {
  const { isAuthenticated, userType } = useAuthFromLocalStorage();
  
  if (!isAuthenticated || !userType || !allowedTypes.includes(userType)) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};

const App: React.FC = () => {
  const { isAuthenticated, userType } = useAuthFromLocalStorage();

  return (
    <Router>
      <Routes>

        {/* Public */}
        <Route path="/login" element={isAuthenticated ? <Navigate to="/" /> : <SignInForm />} />
      
      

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
          <Route path="students-specialite" element={ <AdminStudentsSpecialite />} />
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
        </Route>

        {/* ETUDIANT */}
        <Route path="/etudiant" element={
          <ProtectedRoute allowedTypes={['etudiant']}>
            <EtudiantLayout />
          </ProtectedRoute>
        }>
          <Route path="offres" element={<EtudiantOffres />} />
          <Route path="stages" element={<Etudiantstages />} />
          <Route path="profil" element={<EtudiantProfil />} />
          <Route path="PartageProfil" element={<PartageProfil />} />
        </Route>

        {/* Fallback */}

        <Route path="*" element={<Navigate to={isAuthenticated ? "/login" : "/login"} replace />} />
        {/* <Route path='partage' element={<PartageProfil />} /> */}
      </Routes>

    </Router>

  );
};

export default App;
