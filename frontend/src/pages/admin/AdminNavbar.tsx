import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Building2,
  Briefcase,
  FileText,
  LogOut,
  Menu,
  X,
  ChevronDown,
} from 'lucide-react';
import { useAuth } from '@/src/contexts/AuthContext';

export default function AdminNavbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);

  const navLinks = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Étudiants', path: '/admin/students', icon: Users },
    { name: 'Entreprises', path: '/admin/companies', icon: Building2 },
    { name: 'Offres', path: '/admin/offers', icon: Briefcase },
    { name: 'Stages', path: '/admin/stagiaires', icon: FileText },
    { name: 'Enseignants', path: '/admin/admin-enseignant', icon: FileText },
    { name: 'Statistiques', path: '/admin/StatistiqueStage', icon: FileText },
  ];

  const isActive = (path: string) => location.pathname === path;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <>
      {/* ================= NAVBAR ================= */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between h-16">

            {/* ================= LOGO ================= */}
            <div className="flex items-center gap-8">
              <Link to="/admin/dashboard" className="flex items-center gap-2">
                <div className="w-9 h-9 bg-primary-600 rounded-xl flex items-center justify-center shadow">
                  <span className="text-white font-bold text-lg">S</span>
                </div>
                <span className="hidden sm:block text-xl font-bold text-gray-900">
                  Gestion Stages
                </span>
              </Link>

              {/* ================= NAV LINKS DESKTOP ================= */}
              <div className="hidden md:flex items-center gap-2">
                {navLinks.map((link) => {
                  const Icon = link.icon;
                  return (
                    <Link
                      key={link.path}
                      to={link.path}
                      className={`relative flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all
                        ${
                          isActive(link.path)
                            ? 'bg-primary-50 text-primary-700'
                            : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                        }`}
                    >
                      <Icon className="w-5 h-5 opacity-80" />
                      {link.name}

                      {isActive(link.path) && (
                        <span className="absolute left-3 right-3 -bottom-1 h-0.5 bg-primary-600 rounded-full" />
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* ================= PROFILE DESKTOP ================= */}
            <div className="hidden md:flex items-center gap-4">
              <div className="relative">
                <button
                  onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                  className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-gray-100 transition"
                >
                  <div className="w-9 h-9 bg-primary-600 rounded-full flex items-center justify-center ring-2 ring-primary-200">
                    <span className="text-white font-bold text-sm">A</span>
                  </div>

                  <div className="hidden lg:block text-left">
                    <p className="text-sm font-semibold text-gray-700">
                      Administrateur
                    </p>
                    <p className="text-xs text-gray-500">Admin</p>
                  </div>

                  <ChevronDown className="w-4 h-4 text-gray-500" />
                </button>

                {/* ================= DROPDOWN ================= */}
                {isProfileDropdownOpen && (
                  <div className="absolute right-0 mt-3 w-52 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden animate-in fade-in zoom-in">
                    <Link
                      to="/admin/profile"
                      className="flex items-center gap-2 px-4 py-3 text-sm text-gray-700 hover:bg-gray-50"
                      onClick={() => setIsProfileDropdownOpen(false)}
                    >
                      Mon profil
                    </Link>

                    <div className="border-t" />

                    <button
                      onClick={handleLogout}
                      className="flex items-center gap-2 w-full px-4 py-3 text-sm text-red-600 hover:bg-red-50"
                    >
                      <LogOut className="w-4 h-4" />
                      Déconnexion
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* ================= MOBILE BUTTON ================= */}
            <div className="flex items-center md:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded-lg hover:bg-gray-100"
              >
                {isMobileMenuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </div>

        {/* ================= MOBILE MENU ================= */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t shadow-inner">
            <div className="px-3 py-3 space-y-1">
              {navLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg text-base font-medium transition
                      ${
                        isActive(link.path)
                          ? 'bg-primary-50 text-primary-700'
                          : 'text-gray-600 hover:bg-gray-100'
                      }`}
                  >
                    <Icon className="w-5 h-5" />
                    {link.name}
                  </Link>
                );
              })}
            </div>

            <div className="border-t px-3 py-3">
              <button
                onClick={handleLogout}
                className="flex items-center gap-3 w-full px-4 py-3 rounded-lg text-red-600 hover:bg-red-50 font-medium"
              >
                <LogOut className="w-5 h-5" />
                Déconnexion
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Click outside dropdown */}
      {isProfileDropdownOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setIsProfileDropdownOpen(false)}
        />
      )}
    </>
  );
}
