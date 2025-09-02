// @ts-nocheck
import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { 
  Users, School, FileText, Settings,
  BarChart3, Send, CreditCard, Home,
  GraduationCap, Plus, ArrowRight, TrendingUp
} from 'lucide-react';

const Dashboard = () => {
  const { user } = useSelector(state => state.auth);

  // Cartes d'accès rapide aux fonctionnalités principales
  const quickAccessCards = [
    {
      title: 'Gestion des utilisateurs',
      description: 'Voir et gérer tous les utilisateurs',
      icon: Users,
      link: '/admin/utilisateurs',
      color: 'blue',
      actions: ['Voir', 'Ajouter', 'Modifier']
    },
    {
      title: 'Gestion des étudiants',
      description: 'Administration des profils étudiants',
      icon: GraduationCap,
      link: '/admin/etudiants',
      color: 'green',
      actions: ['Consulter', 'Nouveau', 'Éditer']
    },
    {
      title: 'Gestion des universités',
      description: 'Configuration des établissements',
      icon: School,
      link: '/admin/universites',
      color: 'purple',
      actions: ['Voir', 'Ajouter', 'Configurer']
    },
    {
      title: 'Candidatures',
      description: 'Suivi des candidatures étudiantes',
      icon: Send,
      link: '/admin/candidatures',
      color: 'orange',
      actions: ['Examiner', 'Approuver', 'Rejeter']
    }
  ];

  // Configuration système
  const configCards = [
    {
      title: 'Villes',
      icon: Home,
      link: '/admin/villes',
      count: 'Config'
    },
    {
      title: 'Branches',
      icon: BarChart3,
      link: '/admin/branches',
      count: 'Gérer'
    },
    {
      title: 'Options',
      icon: Settings,
      link: '/admin/options',
      count: 'Définir'
    },
    {
      title: 'Offres',
      icon: CreditCard,
      link: '/admin/offres',
      count: 'Créer'
    }
  ];

  // Autres fonctionnalités
  const otherFeatures = [
    {
      title: 'Articles & Actualités',
      description: 'Gestion du contenu éditorial',
      icon: FileText,
      link: '/admin/articles',
      color: 'indigo'
    },
    {
      title: 'Transactions',
      description: 'Suivi des paiements et abonnements',
      icon: CreditCard,
      link: '/admin/transactions',
      color: 'emerald'
    },
    {
      title: 'Statistiques',
      description: 'Rapports et analyses',
      icon: BarChart3,
      link: '/admin/statistiques',
      color: 'rose'
    }
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      blue: 'bg-blue-500 text-white border-blue-200 hover:bg-blue-600',
      green: 'bg-green-500 text-white border-green-200 hover:bg-green-600',
      purple: 'bg-purple-500 text-white border-purple-200 hover:bg-purple-600',
      orange: 'bg-orange-500 text-white border-orange-200 hover:bg-orange-600',
      indigo: 'bg-indigo-500 text-white border-indigo-200 hover:bg-indigo-600',
      emerald: 'bg-emerald-500 text-white border-emerald-200 hover:bg-emerald-600',
      rose: 'bg-rose-500 text-white border-rose-200 hover:bg-rose-600'
    };
    return colors[color] || colors.blue;
  };

  return (
    <div className="space-y-4">
      {/* Welcome Header - Plus compact */}
      <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-lg p-4 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold mb-1">
              Bonjour, {user?.first_name || user?.prenom} !
            </h1>
            <p className="text-orange-100">
              Tableau de bord administrateur
            </p>
          </div>
          <div className="hidden md:block">
            <div className="bg-white/20 backdrop-blur-sm rounded-full p-3">
              <BarChart3 className="h-8 w-8 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Fonctionnalités principales - Plus compactes */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
          <TrendingUp className="h-4 w-4 mr-2 text-orange-600" />
          Fonctionnalités principales
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {quickAccessCards.map((card, index) => (
            <Link key={index} to={card.link} className="group">
              <div className={`${getColorClasses(card.color)} rounded-lg p-4 transition-all duration-200 transform group-hover:scale-105 shadow-md`}>
                <div className="flex items-center justify-between mb-3">
                  <card.icon className="h-6 w-6 text-white" />
                  <ArrowRight className="h-4 w-4 text-white/70 group-hover:text-white group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="text-lg font-bold mb-2">{card.title}</h3>
                <p className="text-white/90 mb-3 text-sm">{card.description}</p>
                <div className="flex flex-wrap gap-1">
                  {card.actions.map((action, actionIndex) => (
                    <span key={actionIndex} className="px-2 py-0.5 bg-white/20 rounded text-xs font-medium">
                      {action}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Configuration système - Plus compact */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
          <Settings className="h-4 w-4 mr-2 text-orange-600" />
          Configuration système
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {configCards.map((card, index) => (
            <Link key={index} to={card.link} className="group">
              <div className="bg-white rounded-lg border-2 border-gray-200 p-3 hover:border-orange-300 hover:shadow-md transition-all duration-200 group-hover:scale-105">
                <div className="flex items-center justify-between mb-2">
                  <card.icon className="h-5 w-5 text-gray-600 group-hover:text-orange-600 transition-colors" />
                  <span className="text-xs font-medium text-orange-600 bg-orange-100 px-1.5 py-0.5 rounded">
                    {card.count}
                  </span>
                </div>
                <h3 className="text-sm font-semibold text-gray-900 group-hover:text-orange-600 transition-colors">
                  {card.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Autres fonctionnalités - Plus compactes */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
          <FileText className="h-4 w-4 mr-2 text-orange-600" />
          Gestion avancée
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {otherFeatures.map((feature, index) => (
            <Link key={index} to={feature.link} className="group">
              <div className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-lg transition-all duration-200 group-hover:scale-105">
                <div className="flex items-center mb-3">
                  <div className={`p-2 rounded-lg ${getColorClasses(feature.color).replace('text-white', 'text-white')}`}>
                    <feature.icon className="h-5 w-5" />
                  </div>
                  <ArrowRight className="h-4 w-4 text-gray-400 ml-auto group-hover:text-orange-600 group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="text-base font-semibold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm">
                  {feature.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Actions rapides - Plus compactes */}
      <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg p-4 border border-gray-200">
        <h2 className="text-base font-semibold text-gray-900 mb-3">Actions rapides</h2>
        <div className="flex flex-wrap gap-2">
          <Link
            to="/admin/etudiants/create"
            className="inline-flex items-center px-3 py-1.5 bg-orange-600 text-white rounded-md hover:bg-orange-700 transition-colors text-sm"
          >
            <Plus className="h-3 w-3 mr-1" />
            Nouvel étudiant
          </Link>
          <Link
            to="/admin/universites"
            className="inline-flex items-center px-3 py-1.5 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors text-sm"
          >
            <School className="h-3 w-3 mr-1" />
            Ajouter université
          </Link>
          <Link
            to="/admin/articles"
            className="inline-flex items-center px-3 py-1.5 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors text-sm"
          >
            <FileText className="h-3 w-3 mr-1" />
            Nouvel article
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
