// import React, { useState } from 'react';
// import { Link, useNavigate, useLocation } from 'react-router-dom';
// import { Building2, FileText, Users, User, LogOut, Menu, X } from 'lucide-react';

// const EntrepriseNavbar: React.FC = () => {
//   const navigate = useNavigate();
//   const location = useLocation();
//   const [isMenuOpen, setIsMenuOpen] = useState(false);

//   const handleLogout = () => {
//     localStorage.removeItem('user');
//     localStorage.removeItem('token');
//     navigate('/login');
//   };

//   const navItems = [
//     { path: '/entreprise/profil', label: 'Profil', icon: User },
//     { path: '/entreprise/offres', label: 'Mes Offres', icon: FileText },
//     { path: '/entreprise/stagiaires', label: 'Stagiaires', icon: Users },
//   ];

//   const isActive = (path: string) => location.pathname === path;

//   return (
//     <nav className="bg-white shadow-md">
//       <div className="container mx-auto px-4">
//         <div className="flex justify-between items-center h-16">
//           {/* Logo */}
//           <Link to="/entreprise" className="flex items-center space-x-2">
//             <Building2 className="h-8 w-8 text-blue-600" />
//             <span className="text-xl font-bold text-gray-800">Espace Entreprise</span>
//           </Link>

//           {/* Desktop Navigation */}
//           <div className="hidden md:flex items-center space-x-1">
//             {navItems.map((item) => {
//               const Icon = item.icon;
//               return (
//                 <Link
//                   key={item.path}
//                   to={item.path}
//                   className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
//                     isActive(item.path)
//                       ? 'bg-blue-50 text-blue-600'
//                       : 'text-gray-600 hover:bg-gray-100'
//                   }`}
//                 >
//                   <Icon className="h-5 w-5" />
//                   <span className="font-medium">{item.label}</span>
//                 </Link>
//               );
//             })}
            
//             <button
//               onClick={handleLogout}
//               className="flex items-center space-x-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors ml-4"
//             >
//               <LogOut className="h-5 w-5" />
//               <span className="font-medium">Déconnexion</span>
//             </button>
//           </div>

//           {/* Mobile Menu Button */}
//           <button
//             onClick={() => setIsMenuOpen(!isMenuOpen)}
//             className="md:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
//           >
//             {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
//           </button>
//         </div>

//         {/* Mobile Menu */}
//         {isMenuOpen && (
//           <div className="md:hidden py-4 border-t">
//             {navItems.map((item) => {
//               const Icon = item.icon;
//               return (
//                 <Link
//                   key={item.path}
//                   to={item.path}
//                   onClick={() => setIsMenuOpen(false)}
//                   className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
//                     isActive(item.path)
//                       ? 'bg-blue-50 text-blue-600'
//                       : 'text-gray-600 hover:bg-gray-100'
//                   }`}
//                 >
//                   <Icon className="h-5 w-5" />
//                   <span className="font-medium">{item.label}</span>
//                 </Link>
//               );
//             })}
            
//             <button
//               onClick={handleLogout}
//               className="flex items-center space-x-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg transition-colors w-full mt-2"
//             >
//               <LogOut className="h-5 w-5" />
//               <span className="font-medium">Déconnexion</span>
//             </button>
//           </div>
//         )}
//       </div>
//     </nav>
//   );
// };

// export default EntrepriseNavbar;


import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FileText, User, Users, Briefcase, LogOut, Bell, Home } from 'lucide-react';

const EntrepriseNavbar: React.FC = () => {
  const location = useLocation();
  
  const navItems = [
    // { path: '/etudiant', label: 'Dashboard', icon: Home },
    // { path: '/etudiant/profil', label: 'Profil', icon: User },
    // { path: '/entreprise/profil', label: 'Profil', icon: User },
    { path: '/entreprise/offres', label: 'Mes Offres', icon: FileText },
    // { path: '/entreprise/stagiaires', label: 'Stagiaires', icon: Users },
    // { path: '/etudiant/offres', label: 'Offres', icon: Briefcase },
    // { path: '/etudiant/stages', label: 'Mes Stages', icon: FileText },
  ];
  const navigate = useNavigate();

 const handleLogout = () => {
  localStorage.clear();       
  console.log('Déconnexion');

  navigate('/login'); // Redirection immédiate
};

  return (
    <nav className="bg-white shadow-lg border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo et navigation principale */}
          <div className="flex items-center">
            {/* <Link to="/etudiant" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <Briefcase className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">StageFlow</span>
              <span className="text-sm text-blue-600 font-medium bg-blue-50 px-2 py-1 rounded">
                Étudiant
              </span>
            </Link> */}
            
            {/* Navigation desktop */}
            <div className="hidden md:ml-10 md:flex md:space-x-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path || 
                                location.pathname.startsWith(item.path + '/');
                
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`inline-flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-blue-50 text-blue-700'
                        : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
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
            {/* Bouton notifications */}
            {/* <button className="relative p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button> */}

            {/* Menu profil */}
            <div className="relative group">
              <button className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-100">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                  {/* <span className="text-white font-semibold text-sm">JD</span> */}
                </div>
                <div className="hidden md:block text-left">
                  {/* <p className="text-sm font-medium text-gray-900">John Doe</p> */}
                  <p className="text-xs text-gray-500">Entreprise</p>
                </div>
              </button>
              
              {/* Dropdown menu */}
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <Link
                  to="/entreprise/profil"
                  className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  <User className="w-4 h-4 mr-3" />
                  Mon profil
                </Link>
                <div className="border-t border-gray-200 my-1"></div>
                <button
                  onClick={handleLogout}
                  className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                >
                  <LogOut className="w-4 h-4 mr-3" />
                  Déconnexion
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation mobile */}
        <div className="md:hidden border-t border-gray-200 py-2">
          <div className="flex justify-around">
            {navItems.slice(0, 4).map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex flex-col items-center p-2 rounded-lg ${
                    isActive ? 'text-blue-600' : 'text-gray-600'
                  }`}
                >
                  <Icon className="w-5 h-5 mb-1" />
                  <span className="text-xs">{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default EntrepriseNavbar;