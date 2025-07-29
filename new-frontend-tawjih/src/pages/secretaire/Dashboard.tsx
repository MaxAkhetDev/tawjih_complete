// @ts-nocheck
import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { 
  Users, Send, FileText, MessageSquare, Settings,
  TrendingUp, CheckCircle, Clock, AlertCircle 
} from 'lucide-react';
import { fetchEmployeeStats } from '../../store/slices/employeeStatsSlice';

const Dashboard = () => {
  const dispatch = useDispatch();
  const { user } = useSelector(state => state.auth);
  const { data: stats } = useSelector(state => state.employeeStats);

  useEffect(() => {
    dispatch(fetchEmployeeStats());
  }, [dispatch]);

  // Defensive: fallback to 0 if any property is null/undefined
  const totalEtudiants = stats && stats.totalEtudiants != null ? stats.totalEtudiants : 0;
  const candidaturesEnAttente = stats && stats.candidaturesEnAttente != null ? stats.candidaturesEnAttente : 0;
  const documentsAReviser = stats && stats.documentsAReviser != null ? stats.documentsAReviser : 0;
  // Affectations: fallback to 0 if you want dynamic, or keep '24' if static
  const affectations = stats && stats.affectations != null ? stats.affectations : 0;

  // Show loading if stats is null or undefined
  if (!stats) {
    return <div className="p-8 text-center text-gray-500">Chargement des statistiques...</div>;
  }

  const statCards = [
    {
      title: 'Étudiants totaux',
      value: totalEtudiants,
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
      link: '/secretaire/etudiants'
    },
    {
      title: 'Candidatures en attente',
      value: candidaturesEnAttente,
      icon: Clock,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-100',
      link: '/secretaire/candidatures'
    },
    {
      title: 'Documents à réviser',
      value: documentsAReviser,
      icon: FileText,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
      link: '/secretaire/documents'
    },
    {
      title: 'Affectations',
      value: affectations,
      icon: Settings,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
      link: '/secretaire/affectations'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-primary to-primary-600 rounded-lg p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold mb-2">
              Bonjour, {user?.prenom} !
            </h1>
            <p className="text-primary-100">
              Tableau de bord secrétaire - Gestion administrative
            </p>
          </div>
          <div className="hidden md:block">
            <Settings className="h-16 w-16 text-primary-200" />
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => (
          <Link key={index} to={stat.link}>
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
              <div className="flex items-center">
                <div className={`p-2 rounded-md ${stat.bgColor}`}>
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Actions rapides
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link
            to="/secretaire/etudiants"
            className="flex items-center p-4 border border-gray-200 rounded-md hover:bg-gray-50 transition-colors"
          >
            <div className="p-2 bg-blue-100 rounded-md mr-3">
              <Users className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <p className="font-medium text-gray-900">Étudiants</p>
              <p className="text-sm text-gray-600">Voir tous les étudiants</p>
            </div>
          </Link>

          <Link
            to="/secretaire/candidatures"
            className="flex items-center p-4 border border-gray-200 rounded-md hover:bg-gray-50 transition-colors"
          >
            <div className="p-2 bg-yellow-100 rounded-md mr-3">
              <Send className="h-5 w-5 text-yellow-600" />
            </div>
            <div>
              <p className="font-medium text-gray-900">Candidatures</p>
              <p className="text-sm text-gray-600">Gérer les candidatures</p>
            </div>
          </Link>

          <Link
            to="/secretaire/affectations"
            className="flex items-center p-4 border border-gray-200 rounded-md hover:bg-gray-50 transition-colors"
          >
            <div className="p-2 bg-green-100 rounded-md mr-3">
              <Settings className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <p className="font-medium text-gray-900">Affectations</p>
              <p className="text-sm text-gray-600">Assigner les employés</p>
            </div>
          </Link>

          <Link
            to="/secretaire/messagerie"
            className="flex items-center p-4 border border-gray-200 rounded-md hover:bg-gray-50 transition-colors"
          >
            <div className="p-2 bg-purple-100 rounded-md mr-3">
              <MessageSquare className="h-5 w-5 text-purple-600" />
            </div>
            <div>
              <p className="font-medium text-gray-900">Messagerie</p>
              <p className="text-sm text-gray-600">Messages globaux</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;