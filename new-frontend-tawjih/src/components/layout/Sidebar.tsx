// @ts-nocheck
import React from 'react';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import { NavLink } from 'react-router-dom';
import {
  Home, User, Users, GraduationCap, FileText, Award,
  Languages, Heart, FolderOpen, CreditCard, Send,
  School, Bell, MessageSquare, Calendar,
  BarChart3, Settings, X
} from 'lucide-react';

const Sidebar = ({ isOpen, onClose }) => {
  const { t } = useTranslation();
  const { role } = useSelector(state => state.auth);

  const [studentInfoOpen, setStudentInfoOpen] = React.useState(false);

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
            isDropdown: true,
            open: studentInfoOpen,
            onClick: () => setStudentInfoOpen((open) => !open),
            children: [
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
          ...baseItems,
          { path: '/employee/etudiants', icon: Users, label: t('navigation.students') },
          { path: '/employee/candidatures', icon: Send, label: t('navigation.applications') },
          { path: '/employee/documents', icon: FolderOpen, label: t('navigation.documents') },
          { path: '/employee/paiements', icon: CreditCard, label: t('navigation.payments') },
          { path: '/employee/messagerie', icon: MessageSquare, label: t('navigation.messaging') }
        ];

      case 'secretaire':
        return [
          ...baseItems,
          { path: '/secretaire/etudiants/gestion', icon: Users, label: t('navigation.students') },
          { path: '/secretaire/candidatures', icon: Send, label: t('navigation.applications') },
          { path: '/secretaire/documents', icon: FolderOpen, label: t('navigation.documents') },
          { path: '/secretaire/paiements', icon: CreditCard, label: t('navigation.payments') },
          { path: '/secretaire/messagerie', icon: MessageSquare, label: t('navigation.messaging') },
          { path: '/secretaire/affectations', icon: Settings, label: t('navigation.assignments') }
        ];

      case 'admin':
        return [
          ...baseItems,
          { path: '/admin/utilisateurs', icon: Users, label: t('navigation.users') },
          {path: '/admin/etudiants', icon: Users, label: t('navigation.students') },
          { path: '/admin/universites', icon: School, label: t('navigation.universities') },
          { path: '/admin/villes', icon: Home, label: t('navigation.cities') },
          { path: '/admin/branches', icon: BarChart3, label: t('navigation.branches') },
          { path: '/admin/options', icon: Settings, label: t('navigation.options') },
          { path: '/admin/offres', icon: CreditCard, label: t('navigation.offers') },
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
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed lg:static inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-primary">
            TAWJIH BA3D LBAC
          </h2>
          <button
            onClick={onClose}
            className="lg:hidden p-1 rounded-md hover:bg-gray-100 transition-colors"
          >
            <X className="h-5 w-5 text-gray-600" />
          </button>
        </div>

        <nav className="mt-4 px-2">
          <div className="space-y-1">
            {menuItems.map((item) => (
              item.isDropdown ? (
                <div key={item.label}>
                  <button
                    type="button"
                    onClick={item.onClick}
                    className="flex items-center w-full px-3 py-2 text-sm font-medium rounded-md transition-colors text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                  >
                    <item.icon className="h-5 w-5 mr-3" />
                    {item.label}
                    <span className="ml-auto">{item.open ? '▲' : '▼'}</span>
                  </button>
                  {item.open && (
                    <div className="pl-6">
                      {item.children.map((child) => (
                        <NavLink
                          key={child.path}
                          to={child.path}
                          onClick={onClose}
                          className={({ isActive }) =>
                            `flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                              isActive
                                ? 'bg-primary text-white'
                                : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                            }`
                          }
                        >
                          <child.icon className="h-5 w-5 mr-3" />
                          {child.label}
                        </NavLink>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                      isActive
                        ? 'bg-primary text-white'
                        : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                    }`
                  }
                >
                  <item.icon className="h-5 w-5 mr-3" />
                  {item.label}
                </NavLink>
              )
            ))}
          </div>
        </nav>
      </div>
    </>
  );
};

export default Sidebar;