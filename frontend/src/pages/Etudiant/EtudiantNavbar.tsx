import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { User, Briefcase, LogOut } from 'lucide-react';
import { useAuth } from '@/src/contexts/AuthContext';

const EtudiantNavbar: React.FC = () => {
  const location = useLocation();
  const { logout } = useAuth();

  const navItems = [
    // { path: '/etudiant', label: 'Dashboard', icon: Home },
    // { path: '/etudiant/profil', label: 'Profil', icon: User },
    // { path: '/etudiant/offres', label: 'Offres', icon: Briefcase },
    // { path: '/etudiant/stages', label: 'Mes Stages', icon: FileText },
  ];

  const HandelLogout = () => {
    logout();
  };

  return (
    <nav className="bg-white shadow-sm border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo et navigation principale */}
          <div className="flex items-center">
            <Link to="/etudiant/profil" className="flex items-center space-x-3 mr-8">
              <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center shadow-sm">
                <Briefcase className="w-5 h-5 text-white" />
              </div>
              <div className="hidden sm:block">
                <span className="text-xl font-bold text-slate-900">
                  StageFlow
                </span>
                <span className="block text-xs text-slate-500 font-medium">Portail Étudiant</span>
              </div>
            </Link>

            {/* Navigation desktop */}
            <div className="hidden md:flex md:space-x-1">
              {navItems.map((item: any) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path ||
                  location.pathname.startsWith(item.path + '/');

                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`inline-flex items-center px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${isActive
                        ? 'bg-blue-50 text-blue-700'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                      }`}
                  >
                    <Icon className="w-4 h-4 mr-2" />
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Actions utilisateur */}
          <div className="flex items-center space-x-4">
            {/* Menu profil */}
            <div className="relative group">
              <button className="flex items-center space-x-3 p-1.5 rounded-lg hover:bg-slate-50 transition-all duration-200 border border-transparent hover:border-slate-200">
                <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center border border-slate-200">
                  <User className="w-4 h-4 text-slate-600" />
                </div>
                <div className="hidden md:block text-left mr-1">
                  <p className="text-xs font-bold text-slate-800">Mon Compte</p>
                </div>
              </button>

              {/* Dropdown menu */}
              <div className="absolute right-0 mt-2 w-52 bg-white rounded-xl shadow-xl border border-slate-200 py-1.5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <Link
                  to="/etudiant/profil"
                  className="flex items-center px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-blue-600 transition-all duration-200 font-medium"
                >
                  <User className="w-4 h-4 mr-3 text-slate-400" />
                  Mon profil
                </Link>
                <div className="border-t border-slate-100 my-1"></div>
                <button
                  onClick={HandelLogout}
                  className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-all duration-200 font-medium"
                >
                  <LogOut className="w-4 h-4 mr-3" />
                  Déconnexion
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default EtudiantNavbar;