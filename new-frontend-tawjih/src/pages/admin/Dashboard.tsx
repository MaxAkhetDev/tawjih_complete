// @ts-nocheck
import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { 
  Users, School, CreditCard, TrendingUp,
  FileText, Settings, BarChart3, DollarSign
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import { fetchStatistiques } from '../../store/slices/statistiqueSlice';

const Dashboard = () => {
  const dispatch = useDispatch();
  const { user, role, isAuthenticated } = useSelector(state => state.auth);
  const { data: stats } = useSelector(state => state.statistique);

  useEffect(() => {
    dispatch(fetchStatistiques());
  }, [dispatch]);

  // Handle loading and null data

  // Handle loading and null data for all required stats
  if (
    !stats ||
    !stats.generalStats ||
    !stats.employeeStats ||
    !stats.secretaireStats
  ) {
    return <div className="p-8 text-center text-gray-500">Chargement des statistiques...</div>;
  }

  // Defensive: fallback to 0 if any property is null/undefined
  const totalEtudiants = stats.generalStats && stats.generalStats.totalEtudiants != null ? stats.generalStats.totalEtudiants : 0;
  const totalCandidatures = stats.generalStats && stats.generalStats.totalCandidatures != null ? stats.generalStats.totalCandidatures : 0;
  const totalInscriptions = stats.generalStats && stats.generalStats.totalInscriptions != null ? stats.generalStats.totalInscriptions : 0;
  const tauxReussite = stats.generalStats && stats.generalStats.tauxReussite != null ? stats.generalStats.tauxReussite : 0;

  const statCards = [
    {
      title: 'Total étudiants',
      value: totalEtudiants,
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
      link: '/admin/utilisateurs'
    },
    {
      title: 'Candidatures',
      value: totalCandidatures,
      icon: FileText,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-100',
      link: '/admin/candidatures'
    },
    {
      title: 'Inscriptions',
      value: totalInscriptions,
      icon: School,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
      link: '/admin/universites'
    },
    {
      title: 'Taux de réussite',
      value: `${tauxReussite}%`,
      icon: TrendingUp,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
      link: '/admin/statistiques'
    }
  ];

  const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444'];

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
              Tableau de bord administrateur - Vue d'ensemble du système
            </p>
          </div>
          <div className="hidden md:block">
            <BarChart3 className="h-16 w-16 text-primary-200" />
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
        {/* Monthly Growth */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center">
              <TrendingUp className="h-5 w-5 mr-2" />
              Croissance mensuelle
            </h2>
          </div>
          
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={stats.monthlyStats ?? []}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="mois" />
              <YAxis />
              <Tooltip />
              <Line 
                type="monotone" 
                dataKey="etudiants" 
                stroke="#3B82F6" 
                strokeWidth={2}
                name="Étudiants"
              />
              <Line 
                type="monotone" 
                dataKey="candidatures" 
                stroke="#10B981" 
                strokeWidth={2}
                name="Candidatures"
              />
              <Line 
                type="monotone" 
                dataKey="inscriptions" 
                stroke="#F59E0B" 
                strokeWidth={2}
                name="Inscriptions"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* University Distribution */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">
              Répartition par université
            </h2>
          </div>
          
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={stats.universiteStats ?? []}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ nom, etudiants }) => `${nom}: ${etudiants}`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="etudiants"
              >
                {(stats.universiteStats ?? []).map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center">
              <DollarSign className="h-5 w-5 mr-2" />
              Revenus mensuels
            </h2>
          </div>
          
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={stats.revenueStats ?? []}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="mois" />
              <YAxis />
              <Tooltip formatter={(value) => [`${value} DH`, 'Revenus']} />
              <Bar dataKey="revenue" fill="#3B82F6" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Actions rapides
          </h2>
          <div className="grid grid-cols-1 gap-3">
            <Link
              to="/admin/utilisateurs"
              className="flex items-center p-3 border border-gray-200 rounded-md hover:bg-gray-50 transition-colors"
            >
              <div className="p-2 bg-blue-100 rounded-md mr-3">
                <Users className="h-4 w-4 text-blue-600" />
              </div>
              <div>
                <p className="font-medium text-gray-900">Gérer les utilisateurs</p>
                <p className="text-xs text-gray-600">Ajouter/modifier utilisateurs</p>
              </div>
            </Link>

            <Link
              to="/admin/universites"
              className="flex items-center p-3 border border-gray-200 rounded-md hover:bg-gray-50 transition-colors"
            >
              <div className="p-2 bg-green-100 rounded-md mr-3">
                <School className="h-4 w-4 text-green-600" />
              </div>
              <div>
                <p className="font-medium text-gray-900">Gérer les universités</p>
                <p className="text-xs text-gray-600">Configurer les établissements</p>
              </div>
            </Link>

            <Link
              to="/admin/offres"
              className="flex items-center p-3 border border-gray-200 rounded-md hover:bg-gray-50 transition-colors"
            >
              <div className="p-2 bg-yellow-100 rounded-md mr-3">
                <CreditCard className="h-4 w-4 text-yellow-600" />
              </div>
              <div>
                <p className="font-medium text-gray-900">Gérer les offres</p>
                <p className="text-xs text-gray-600">Configurer les plans</p>
              </div>
            </Link>

            <Link
              to="/admin/statistiques"
              className="flex items-center p-3 border border-gray-200 rounded-md hover:bg-gray-50 transition-colors"
            >
              <div className="p-2 bg-purple-100 rounded-md mr-3">
                <BarChart3 className="h-4 w-4 text-purple-600" />
              </div>
              <div>
                <p className="font-medium text-gray-900">Voir les statistiques</p>
                <p className="text-xs text-gray-600">Rapports détaillés</p>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;