// @ts-nocheck
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { 
  User, Bell, MessageSquare, Calendar, 
  TrendingUp, CheckCircle, AlertCircle, Clock 
} from 'lucide-react';
import { fetchNotifications } from '../../store/slices/notificationSlice';
import { fetchEvents } from '../../store/slices/eventSlice';
import ProgressBar from '../../components/ui/ProgressBar.tsx';
import { CompactProfileCompletion } from '../../components/ui/CompactProfileCompletion';
import { etudiantApi } from '../../services/etudiantApi';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/Button';

const Dashboard = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { user } = useSelector(state => state.auth);
  const { items: notifications } = useSelector(state => state.notification) || { items: [] };
  const { items: events } = useSelector(state => state.event) || { items: [] };
  const { items: candidatures } = useSelector(state => state.candidature) || { items: [] };
  
  const [etudiantData, setEtudiantData] = useState(null);
  const [loadingEtudiant, setLoadingEtudiant] = useState(true);

  useEffect(() => {
    dispatch(fetchNotifications());
    dispatch(fetchEvents());
    loadEtudiantData();
  }, [dispatch, user?.id]);

  const loadEtudiantData = async () => {
    if (!user?.id) return;
    
    try {
      setLoadingEtudiant(true);
      console.log('🔄 Chargement des données étudiant pour user_id:', user.id);
      const response = await etudiantApi.fetchByUserId(user.id.toString());
      console.log('📥 Réponse étudiant:', response);
      setEtudiantData(response.etudiant);
    } catch (error) {
      console.error('❌ Erreur lors du chargement des données étudiant:', error);
    } finally {
      setLoadingEtudiant(false);
    }
  };

  const safeCandidatures = Array.isArray(candidatures) ? candidatures : [];
  const safeNotifications = Array.isArray(notifications) ? notifications : [];
  const safeEvents = Array.isArray(events) ? events : [];

  const recentNotifications = safeNotifications.slice(0, 5);
  const upcomingEvents = safeEvents
    .filter(event => new Date(event.dateDebut) > new Date())
    .slice(0, 3);

  const stats = [
    {
      title: 'Candidatures soumises',
      value: safeCandidatures.length,
      icon: TrendingUp,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      title: 'Candidatures acceptées',
      value: safeCandidatures.filter(c => c.statut === 'Acceptée').length,
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      title: 'En attente',
      value: safeCandidatures.filter(c => c.statut === 'En attente').length,
      icon: Clock,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-100'
    },
    {
      title: 'Notifications non lues',
      value: safeNotifications.filter(n => !n.lu).length,
      icon: Bell,
      color: 'text-red-600',
      bgColor: 'bg-red-100'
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
              Bienvenue sur votre tableau de bord TAWJIH BA3D LBAC
            </p>
          </div>
          <div className="hidden md:block">
            <User className="h-16 w-16 text-primary-200" />
          </div>
        </div>
      </div>

      {/* Profile Completion - Version compacte */}
      {!loadingEtudiant && etudiantData && etudiantData.id && (
        <CompactProfileCompletion 
          etudiantId={etudiantData.id.toString()}
          onRefresh={loadEtudiantData}
        />
      )}

      {/* Fallback si pas de données étudiant */}
      {!loadingEtudiant && !etudiantData && (
        <Card className="p-4 border-red-200 bg-red-50">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 text-red-600">
              <AlertCircle className="h-4 w-4" />
              <p className="text-sm">Profil étudiant non trouvé</p>
            </div>
            <Button 
              onClick={loadEtudiantData}
              variant="outline"
              size="sm"
              className="text-xs py-1 px-2"
            >
              Réessayer
            </Button>
          </div>
        </Card>
      )}

      {/* Loading state compact */}
      {loadingEtudiant && (
        <Card className="p-4">
          <div className="animate-pulse space-y-3">
            <div className="h-4 bg-gray-200 rounded w-2/3"></div>
            <div className="h-2 bg-gray-200 rounded"></div>
            <div className="h-3 bg-gray-200 rounded w-1/2"></div>
          </div>
        </Card>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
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
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Notifications */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center">
              <Bell className="h-5 w-5 mr-2" />
              Notifications récentes
            </h2>
            <Link 
              to="/notifications" 
              className="text-sm text-primary hover:text-primary-600 font-medium"
            >
              Voir tout
            </Link>
          </div>
          
          <div className="space-y-3">
            {recentNotifications.map((notification) => (
              <div 
                key={notification.id} 
                className={`p-3 rounded-md border-l-4 ${
                  notification.type === 'success' ? 'border-green-400 bg-green-50' :
                  notification.type === 'warning' ? 'border-yellow-400 bg-yellow-50' :
                  notification.type === 'error' ? 'border-red-400 bg-red-50' :
                  'border-blue-400 bg-blue-50'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">
                      {notification.titre}
                    </p>
                    <p className="text-xs text-gray-600 mt-1">
                      {notification.message}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      {new Date(notification.date).toLocaleDateString('fr-FR')}
                    </p>
                  </div>
                  {!notification.lu && (
                    <div className="w-2 h-2 bg-red-500 rounded-full ml-2 flex-shrink-0" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Events */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center">
              <Calendar className="h-5 w-5 mr-2" />
              Événements à venir
            </h2>
            <Link 
              to="/calendrier" 
              className="text-sm text-primary hover:text-primary-600 font-medium"
            >
              Voir calendrier
            </Link>
          </div>
          
          <div className="space-y-3">
            {upcomingEvents.length > 0 ? (
              upcomingEvents.map((event) => (
                <div key={event.id} className="p-3 border border-gray-200 rounded-md">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">
                        {event.titre}
                      </p>
                      <p className="text-xs text-gray-600 mt-1">
                        {event.description}
                      </p>
                      <div className="flex items-center mt-2 text-xs text-gray-500">
                        <Calendar className="h-3 w-3 mr-1" />
                        {new Date(event.dateDebut).toLocaleString('fr-FR')}
                      </div>
                    </div>
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      event.statut === 'Confirmé' ? 'bg-green-100 text-green-800' :
                      event.statut === 'Planifié' ? 'bg-blue-100 text-blue-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {event.statut}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-sm text-gray-500 text-center py-4">
                Aucun événement à venir
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Actions rapides
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link
            to="/candidatures/create"
            className="flex items-center p-4 border border-gray-200 rounded-md hover:bg-gray-50 transition-colors"
          >
            <div className="p-2 bg-primary-100 rounded-md mr-3">
              <TrendingUp className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="font-medium text-gray-900">Nouvelle candidature</p>
              <p className="text-sm text-gray-600">Postuler à une université</p>
            </div>
          </Link>

          <Link
            to="/documents"
            className="flex items-center p-4 border border-gray-200 rounded-md hover:bg-gray-50 transition-colors"
          >
            <div className="p-2 bg-blue-100 rounded-md mr-3">
              <User className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <p className="font-medium text-gray-900">Gérer documents</p>
              <p className="text-sm text-gray-600">Télécharger vos fichiers</p>
            </div>
          </Link>

          <Link
            to="/messagerie"
            className="flex items-center p-4 border border-gray-200 rounded-md hover:bg-gray-50 transition-colors"
          >
            <div className="p-2 bg-green-100 rounded-md mr-3">
              <MessageSquare className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <p className="font-medium text-gray-900">Contacter conseiller</p>
              <p className="text-sm text-gray-600">Poser une question</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;