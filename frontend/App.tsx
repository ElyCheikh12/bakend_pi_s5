import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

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

const App: React.FC = () => {
  return (
    <Router>
      <Routes>

        {/* 🔐 ADMIN */}
        <Route path="admin" element={<MainLayout />}>
          <Route index element={<AdminStudents />} />
          <Route path="students" element={<AdminStudents />} />
          <Route path="companies" element={<AdminCompany />} />
          <Route path="offers" element={<AdminOffre />} />
          <Route path="stagiaires" element={<AdminStagaire />} />
        </Route>

        {/* 🏢 ENTREPRISE */}
        <Route path="entreprise" element={<EntrepriseLayout />}>
          <Route index element={<EntrepriseProfil />} />
          <Route path="offres" element={<EntrepriseOffres />} />
          <Route path="stagiaires" element={<EntrepriseStagaire />} />
          <Route path="profil" element={<EntrepriseProfil />} />
        </Route>

        {/* 🏢 Etudiant */}

        <Route path="etudiant" element={<EtudiantLayout />}>
          {/* <Route index element={<Etud />} /> */}
          <Route path="offres" element={<EtudiantOffres />} />
          <Route path="stages" element={<Etudiantstages />} />
          <Route path="profil" element={<EtudiantProfil />} />
         <Route path="PartageProfil" element={<PartageProfil />} />
          
        </Route>
          
        <Route>
           <Route path="PartageProfil" element={<PartageProfil />} />
        </Route>


        <Route>
          <Route path='login' element={<SignInForm />} />
        </Route>

        



      </Routes>
    </Router>
  );
};

export default App;
