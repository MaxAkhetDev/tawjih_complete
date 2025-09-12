// @ts-nocheck
import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import { NavLink, useLocation } from 'react-router-dom';
import {
  Home, User, Users, GraduationCap, FileText, Award,
  Languages, Heart, FolderOpen, CreditCard, Send,
  School, Bell, MessageSquare, Calendar,
  BarChart3, Settings, X, ChevronDown, ChevronRight,
  Menu, ChevronLeft
} from 'lucide-react';

const Sidebar = ({ isOpen, onClose, onCollapseChange, onHoverChange }) => {
  const { t } = useTranslation();
  const { role, user } = useSelector(state => state.auth);
  const location = useLocation();

  const [openSubmenus, setOpenSubmenus] = useState<string[]>([]);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  // Notifier le parent quand l'état collapsed change
  useEffect(() => {
    if (onCollapseChange) {
      onCollapseChange(isCollapsed);
    }
  }, [isCollapsed, onCollapseChange]);

  // Notifier le parent quand l'état hover change
  useEffect(() => {
    if (onHoverChange) {
      onHoverChange(isHovered);
    }
  }, [isHovered, onHoverChange]);

  // Messages de bienvenue par rôle
  const messages = {
    'etudiant': '🎓 Espace Étudiant',
    'admin': '⚙️ Administration',
    'secretaire': '📋 Secrétariat',
    'employee': '👨‍💼 Conseiller'
  };

  const toggleSubmenu = (menuLabel: string) => {
    setOpenSubmenus(prev => 
      prev.includes(menuLabel) 
        ? prev.filter(item => item !== menuLabel)
        : [...prev, menuLabel]
    );
  };

  const getMenuItems = () => {
    const baseItems = [
      { path: '/dashboard', icon: Home, label: t('navigation.dashboard') }
    ];

    switch (role) {
      case 'etudiant':
        return [
          ...baseItems,
          { path: '/profil', icon: User, label: t('navigation.profile') },
          {
            label: 'Informations étudiant',
            icon: GraduationCap,
            submenu: [
              { path: '/famille', icon: Users, label: t('navigation.family') },
              { path: '/tuteur', icon: User, label: t('navigation.tutor') },
              { path: '/baccalaureat', icon: GraduationCap, label: t('navigation.baccalaureate') },
              //{ path: '/notes', icon: FileText, label: t('navigation.grades') },
              { path: '/certificats', icon: Award, label: t('navigation.certificates') },
              { path: '/langues', icon: Languages, label: t('navigation.languages') },
              { path: '/documents', icon: FolderOpen, label: t('navigation.documents') },
              { path: '/loisirs', icon: Heart, label: t('navigation.hobbies') },
            ]
          },
         
          { path: '/abonnement', icon: CreditCard, label: t('navigation.subscription') },
          { path: '/paiements', icon: CreditCard, label: t('navigation.payments') },
          { path: '/candidatures', icon: Send, label: t('navigation.applications') },
          { path: '/universites', icon: School, label: t('navigation.universities') },
          { path: '/notifications', icon: Bell, label: t('navigation.notifications') },
          { path: '/messagerie', icon: MessageSquare, label: t('navigation.messaging') },
          { path: '/calendrier', icon: Calendar, label: t('navigation.calendar') }
        ];

      case 'employee':
        return [
          { path: 'employee/dashboard', icon: Home, label: t('navigation.dashboard') },
          { path: '/employee/etudiants', icon: Users, label: t('navigation.students') },
          { path: '/employee/candidatures', icon: Send, label: t('navigation.applications') },
          { path: '/employee/documents', icon: FolderOpen, label: t('navigation.documents') },
          { path: '/employee/paiements', icon: CreditCard, label: t('navigation.payments') },
          { path: '/employee/messagerie', icon: MessageSquare, label: t('navigation.messaging') }
        ];

      case 'secretaire':
        return [
          { path: 'secretaire/dashboard', icon: Home, label: t('navigation.dashboard') },
          { path: '/secretaire/etudiants/gestion', icon: Users, label: t('navigation.students') },
          { path: '/secretaire/candidatures', icon: Send, label: t('navigation.applications') },
          { path: '/secretaire/documents', icon: FolderOpen, label: t('navigation.documents') },
          { path: '/secretaire/paiements', icon: CreditCard, label: t('navigation.payments') },
          { path: '/secretaire/messagerie', icon: MessageSquare, label: t('navigation.messaging') },
          { path: '/secretaire/affectations', icon: Settings, label: t('navigation.assignments') }
        ];

      case 'admin':
        return [
          { path: 'admin/dashboard', icon: Home, label: t('navigation.dashboard') },
          { path: '/admin/utilisateurs', icon: Users, label: t('navigation.users') },
          { path: '/admin/etudiants', icon: Users, label: t('navigation.students') },
          {
            label: 'Configuration',
            icon: Settings,
            submenu: [
              { path: '/admin/universites', icon: School, label: t('navigation.universities') },
              { path: '/admin/villes', icon: Home, label: t('navigation.cities') },
              { path: '/admin/branches', icon: BarChart3, label: t('navigation.branches') },
              { path: '/admin/options', icon: Settings, label: t('navigation.options') },
              { path: '/admin/offres', icon: CreditCard, label: t('navigation.offers') },
            ]
          },
          { path: '/admin/articles', icon: FileText, label: t('navigation.articles') },
          { path: '/admin/candidatures', icon: Send, label: t('navigation.applications') },
          { path: '/admin/transactions', icon: CreditCard, label: t('navigation.transactions') },
          { path: '/admin/statistiques', icon: BarChart3, label: t('navigation.statistics') },
        ];

      default:
        return baseItems;
    }
  };

  const menuItems = getMenuItems();

  return (
    <>
      {/* Overlay pour mobile */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={onClose}
        />
      )}
      
      {/* Sidebar fixe avec défilement interne */}
      <div 
        className={`
          fixed left-0 top-0 h-screen bg-white shadow-lg transform transition-all duration-300 ease-in-out z-50
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
          ${isCollapsed && !isHovered ? 'w-16' : 'w-72'}
          md:translate-x-0 flex flex-col border-r border-gray-200 group
        `}
        onMouseEnter={() => isCollapsed && setIsHovered(true)}
        onMouseLeave={() => isCollapsed && setIsHovered(false)}
      >
        {/* Header avec gradient orange */}
        <div className="bg-gradient-to-r from-orange-500 via-orange-600 to-red-500 p-4 relative overflow-hidden">
          {/* Décorations subtiles */}
          <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -translate-y-12 translate-x-12"></div>
          <div className="absolute bottom-0 left-0 w-20 h-20 bg-white/5 rounded-full translate-y-10 -translate-x-10"></div>
          
          <div className="relative z-10">
            {/* Logo compact */}
            <div className="flex items-center space-x-3 mb-3">
              <div className="p-2 bg-white/20 backdrop-blur-sm rounded-xl border border-white/20">
                <GraduationCap className="h-6 w-6 text-white" />
              </div>
              {(!isCollapsed || isHovered) && (
                <div className="text-white">
                  <h2 className="text-lg font-bold">Tawjih Pro</h2>
                  <p className="text-orange-100 text-xs">Orientation académique</p>
                </div>
              )}
            </div>
            
            {/* Message de bienvenue compact */}
            {(!isCollapsed || isHovered) && (
              <div className="bg-white/20 backdrop-blur-sm rounded-lg p-2 border border-white/20">
                <p className="text-white text-sm font-medium">
                  {messages[user?.role as keyof typeof messages] || '👋 Bienvenue'}
                </p>
                {user?.nom && (
                  <p className="text-orange-100 text-xs mt-0.5 truncate">
                    {user.prenom} {user.nom}
                  </p>
                )}
              </div>
            )}
            
            {/* Bouton de collapse - visible uniquement sur desktop */}
            <button
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="hidden md:flex absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-white text-orange-600 rounded-full items-center justify-center shadow-md hover:shadow-lg transition-all duration-200 border border-orange-200 hover:bg-orange-50"
              title={isCollapsed ? 'Développer la sidebar' : 'Réduire la sidebar'}
            >
              <ChevronLeft className={`h-3 w-3 transition-transform duration-200 ${isCollapsed ? 'rotate-180' : ''}`} />
            </button>
          </div>
        </div>

        {/* Navigation avec défilement interne */}
        <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-orange-300 scrollbar-track-gray-100">
          <nav className={`p-3 space-y-1 ${isCollapsed && !isHovered ? 'px-2' : ''}`}>
            {getMenuItems().map((item) => (
              <div key={item.path || item.label}>
                {item.submenu ? (
                  <div className="relative group">
                    <button
                      onClick={() => (!isCollapsed || isHovered) && toggleSubmenu(item.label)}
                      className={`w-full flex items-center justify-between p-2.5 text-gray-700 hover:bg-gradient-to-r hover:from-orange-50 hover:to-red-50 hover:text-orange-600 rounded-lg transition-all duration-200 group ${
                        isCollapsed && !isHovered ? 'justify-center' : ''
                      }`}
                      title={isCollapsed && !isHovered ? item.label : ''}
                    >
                      <div className={`flex items-center ${isCollapsed && !isHovered ? 'justify-center' : 'space-x-2.5'}`}>
                        <div className="p-1.5 bg-gradient-to-r from-orange-100 to-red-100 rounded-md group-hover:from-orange-200 group-hover:to-red-200 transition-all duration-200">
                          <item.icon className="h-4 w-4" />
                        </div>
                        {(!isCollapsed || isHovered) && <span className="font-medium text-sm">{item.label}</span>}
                      </div>
                      {(!isCollapsed || isHovered) && (
                        <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${
                          openSubmenus.includes(item.label) ? 'rotate-180' : ''
                        }`} />
                      )}
                    </button>
                    
                    {/* Tooltip pour mode collapsed */}
                    {isCollapsed && !isHovered && (
                      <div className="absolute left-full top-0 ml-2 px-3 py-2 bg-gray-900 text-white text-sm rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 whitespace-nowrap z-50 shadow-lg">
                        {item.label}
                        <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1 w-2 h-2 bg-gray-900 rotate-45"></div>
                      </div>
                    )}
                    
                    {(!isCollapsed || isHovered) && openSubmenus.includes(item.label) && (
                      <div className="mt-1 ml-3 space-y-0.5">
                        {item.submenu.map((subItem) => (
                          <NavLink
                            key={subItem.path}
                            to={subItem.path}
                            className={({ isActive }) => `
                              flex items-center space-x-2.5 p-2 rounded-md transition-all duration-200 group text-sm
                              border-l-2 pl-3
                              ${isActive 
                                ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white border-orange-500 shadow-md' 
                                : 'text-gray-600 hover:bg-gradient-to-r hover:from-orange-50 hover:to-red-50 hover:text-orange-600 border-gray-200 hover:border-orange-300'
                              }
                            `}
                          >
                            <div className="p-1 bg-current/10 rounded-sm">
                              <subItem.icon className="h-3.5 w-3.5" />
                            </div>
                            <span>{subItem.label}</span>
                          </NavLink>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="relative group">
                    <NavLink
                      to={item.path!}
                      className={({ isActive }) => `
                        flex items-center rounded-lg transition-all duration-200 group
                        ${isCollapsed && !isHovered ? 'justify-center p-2.5' : 'space-x-2.5 p-2.5'}
                        ${isActive 
                          ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-md' 
                          : 'text-gray-700 hover:bg-gradient-to-r hover:from-orange-50 hover:to-red-50 hover:text-orange-600'
                        }
                      `}
                      title={isCollapsed && !isHovered ? item.label : ''}
                    >
                      <div className={`p-1.5 rounded-md transition-all duration-200 ${
                        location.pathname === item.path 
                          ? 'bg-white/20' 
                          : 'bg-gradient-to-r from-orange-100 to-red-100 group-hover:from-orange-200 group-hover:to-red-200'
                      }`}>
                        <item.icon className="h-4 w-4" />
                      </div>
                      {(!isCollapsed || isHovered) && <span className="font-medium text-sm">{item.label}</span>}
                    </NavLink>
                    
                    {/* Tooltip pour mode collapsed */}
                    {isCollapsed && !isHovered && (
                      <div className="absolute left-full top-0 ml-2 px-3 py-2 bg-gray-900 text-white text-sm rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 whitespace-nowrap z-50 shadow-lg">
                        {item.label}
                        <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1 w-2 h-2 bg-gray-900 rotate-45"></div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </nav>
        </div>

        {/* Footer compact */}
        <div className="p-3 border-t border-gray-200 bg-gray-50/50">
          <div className={`text-center ${isCollapsed && !isHovered ? 'px-0' : ''}`}>
            {(!isCollapsed || isHovered) ? (
              <>
                <p className="text-xs text-gray-500 font-medium">Tawjih Pro v2.0</p>
                <p className="text-xs text-gray-400">© 2025</p>
              </>
            ) : (
              <div className="flex justify-center">
                <div className="p-1.5 bg-gradient-to-r from-orange-100 to-red-100 rounded-md">
                  <GraduationCap className="h-3 w-3 text-orange-600" />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Bouton de fermeture mobile */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg bg-white/20 text-white hover:bg-white/30 transition-colors md:hidden"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </>
  );
};

export default Sidebar;