import React, { useEffect } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import EtudiantNavbar from './EtudiantNavbar';
// import EntrepriseNavbar from './EntrepriseNavbar';

const EtudiantLayout: React.FC = () => {
  const navigate = useNavigate();

//   useEffect(() => {
//     // Vérifier si l'utilisateur est connecté
//     const user = localStorage.getItem('user');
//     if (!user) {
//       navigate('/login');
//       return;
//     }
    
//     // Vérifier que l'utilisateur est bien une entreprise
//     const userData = JSON.parse(user);
//     if (userData.user_type !== 'entreprise') {
//       navigate('/unauthorized');
//     }
//   }, [navigate]);

  return (
    <div className="min-h-screen bg-gray-50">
      <EtudiantNavbar />
      <main className="container mx-auto px-4 py-8">
        <Outlet />
      </main>
    </div>
  );
};

export default EtudiantLayout;

