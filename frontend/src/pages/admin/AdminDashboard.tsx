/**
 * Page Dashboard Admin
 * Vue d'ensemble pour l'administrateur
 */
import React from 'react';
import { Link } from 'react-router-dom';
import { Users, Building2, Briefcase, GraduationCap } from 'lucide-react';

const AdminDashboard: React.FC = () => {
  const stats = [
    {
      title: 'Étudiants',
      value: '0',
      icon: Users,
      color: 'bg-blue-500',
      link: '/admin/students',
    },
    {
      title: 'Entreprises',
      value: '0',
      icon: Building2,
      color: 'bg-green-500',
      link: '/admin/companies',
    },
    {
      title: 'Offres de Stage',
      value: '0',
      icon: Briefcase,
      color: 'bg-purple-500',
      link: '/admin/offers',
    },
    {
      title: 'Stagiaires',
      value: '0',
      icon: GraduationCap,
      color: 'bg-orange-500',
      link: '/admin/stagiaires',
    },
  ];

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Tableau de Bord</h1>
        <p className="text-gray-600 mt-2">Vue d'ensemble de la plateforme</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <Link
            key={index}
            to={stat.link}
            className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">{stat.title}</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
              </div>
              <div className={`${stat.color} p-4 rounded-xl`}>
                <stat.icon className="w-8 h-8 text-white" />
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Actions Rapides</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link
            to="/admin/students-specialite"
            className="p-4 border border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors"
          >
            <h3 className="font-semibold text-gray-900">Étudiants par Spécialité</h3>
            <p className="text-sm text-gray-600 mt-1">Voir les étudiants par spécialité</p>
          </Link>
          <Link
            to="/admin/companies"
            className="p-4 border border-gray-200 rounded-lg hover:border-green-500 hover:bg-green-50 transition-colors"
          >
            <h3 className="font-semibold text-gray-900">Gérer les Entreprises</h3>
            <p className="text-sm text-gray-600 mt-1">Ajouter ou modifier des entreprises</p>
          </Link>
          <Link
            to="/admin/offers"
            className="p-4 border border-gray-200 rounded-lg hover:border-purple-500 hover:bg-purple-50 transition-colors"
          >
            <h3 className="font-semibold text-gray-900">Gérer les Offres</h3>
            <p className="text-sm text-gray-600 mt-1">Valider ou modifier les offres</p>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
