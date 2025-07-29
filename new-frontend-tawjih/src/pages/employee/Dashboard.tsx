// @ts-nocheck
import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { 
  Users, Send, FileText, MessageSquare, 
  TrendingUp, CheckCircle, Clock, AlertCircle 
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { fetchEmployeeStats } from '../../store/slices/employeeStatsSlice';

const Dashboard = () => {
  const { t } = useTranslation();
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
  const messagesPendants = stats && stats.messagesPendants != null ? stats.messagesPendants : 0;

  // Show loading if stats is null or undefined
  if (!stats) {
    return <div className="p-8 text-center text-gray-500">Chargement des statistiques...</div>;
  }

  const statCards = [
    {
      title: 'Étudiants assignés',
      value: totalEtudiants,
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
      link: '/employee/etudiants'
    },
    {
      title: 'Candidatures en attente',
      value: candidaturesEnAttente,
      icon: Clock,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-100',
      link: '/employee/candidatures'
    },
    {
      title: 'Documents à réviser',
      value: documentsAReviser,
      icon: FileText,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
      link: '/employee/documents'
    },
    {
      title: 'Messages pendants',
      value: messagesPendants,
      icon: MessageSquare,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
      link: '/employee/messagerie'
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
              Tableau de bord employé - Gérez vos étudiants assignés
            </p>
          </div>
          <div className="hidden md:block">
            <Users className="h-16 w-16 text-primary-200" />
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Performance Chart */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center">
              <TrendingUp className="h-5 w-5 mr-2" />
              Performance mensuelle
            </h2>
          </div>
          
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={Array.isArray(stats.performanceStats) ? stats.performanceStats : []}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="mois" />
              <YAxis />
              <Tooltip />
              <Line 
                type="monotone" 
                dataKey="candidatures" 
                stroke="#3B82F6" 
                strokeWidth={2}
                name="Candidatures traitées"
              />
              <Line 
                type="monotone" 
                dataKey="acceptations" 
                stroke="#10B981" 
                strokeWidth={2}
                name="Acceptations"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Top Universities */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">
              Universités populaires
            </h2>
          </div>
          
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={Array.isArray(stats.topUniversites) ? stats.topUniversites : []}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="nom" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="candidatures" fill="#3B82F6" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Actions rapides
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link
            to="/employee/etudiants"
            className="flex items-center p-4 border border-gray-200 rounded-md hover:bg-gray-50 transition-colors"
          >
            <div className="p-2 bg-blue-100 rounded-md mr-3">
              <Users className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <p className="font-medium text-gray-900">Mes étudiants</p>
              <p className="text-sm text-gray-600">Voir les étudiants assignés</p>
            </div>
          </Link>

          <Link
            to="/employee/candidatures"
            className="flex items-center p-4 border border-gray-200 rounded-md hover:bg-gray-50 transition-colors"
          >
            <div className="p-2 bg-yellow-100 rounded-md mr-3">
              <Send className="h-5 w-5 text-yellow-600" />
            </div>
            <div>
              <p className="font-medium text-gray-900">Candidatures</p>
              <p className="text-sm text-gray-600">Traiter les candidatures</p>
            </div>
          </Link>

          <Link
            to="/employee/messagerie"
            className="flex items-center p-4 border border-gray-200 rounded-md hover:bg-gray-50 transition-colors"
          >
            <div className="p-2 bg-green-100 rounded-md mr-3">
              <MessageSquare className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <p className="font-medium text-gray-900">Messagerie</p>
              <p className="text-sm text-gray-600">Répondre aux messages</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;