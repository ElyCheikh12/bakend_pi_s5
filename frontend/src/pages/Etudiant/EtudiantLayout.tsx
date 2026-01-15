import React from 'react';
import { Outlet } from 'react-router-dom';
import EtudiantNavbar from './EtudiantNavbar';

const EtudiantLayout: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/20">
      <EtudiantNavbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>
    </div>
  );
};

export default EtudiantLayout;

