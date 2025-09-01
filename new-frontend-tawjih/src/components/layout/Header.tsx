import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState, AppDispatch } from '../../store/store';
import { Bell, User, LogOut, Menu, Settings, ChevronDown, Search } from 'lucide-react';
import { logoutUser } from '../../store/slices/authSlice';
import LangSwitcher from './LangSwitcher.tsx';
import FileDisplay from '../shared/FileDisplay';
import Avatar from '../ui/Avatar';
import { useUserData, useUserProfilePicture } from '../../hooks/useUserData';
import { MessageNotificationBadge } from '../messaging/MessageNotificationBadge';
import logoImage from '../../images/logo.png';

interface HeaderProps {
  onMenuClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onMenuClick }) => {
  const { t } = useTranslation();
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { user } = useSelector((state: RootState) => state.auth);
  const userData = useUserData();
  const profilePicture = useUserProfilePicture();
  const { unreadCount: notificationCount } = useSelector((state: RootState) => state.notification);
  
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleLogout = () => {
    dispatch(logoutUser());
  };

  const handleSettings = () => {
    let etuV = '/profil';
    let admV = '/admin/profil';
    let secV = '/secretaire/profil';
    let empV = '/employee/profil';
    if(userData?.role === 'etudiant')
    {
      navigate(etuV);
    }
    else if(userData?.role === 'admin')
    {
      navigate(admV);
    }
    else if(userData?.role === 'secretaire')
    {
      navigate(secV);
    }
    else if(userData?.role === 'employee')
    {
      navigate(empV);
    }
    else
    {
      navigate('/'); // Default route if no specific role matches
    }
  };

  const getRoleDisplayName = (role: string) => {
    const roleNames = {
      'etudiant': 'Étudiant',
      'admin': 'Administrateur',
      'secretaire': 'Secrétaire',
      'employee': 'Employé'
    };
    return roleNames[role as keyof typeof roleNames] || role;
  };

  const getRoleBadgeColor = (role: string) => {
    const colors = {
      'etudiant': 'bg-blue-100 text-blue-800',
      'admin': 'bg-red-100 text-red-800',
      'secretaire': 'bg-green-100 text-green-800',
      'employee': 'bg-purple-100 text-purple-800'
    };
    return colors[role as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (isUserMenuOpen && !(event.target as Element).closest('.user-menu')) {
        setIsUserMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isUserMenuOpen]);

  return (
    <header className="bg-white border-b border-gray-200 shadow-sm mx-4 mt-4 mb-4 rounded-lg sticky top-4 z-50">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo et titre avec gradient orange */}
          <div className="flex items-center space-x-4">
            {/* Bouton menu mobile */}
            <button
              onClick={onMenuClick}
              className="p-2 rounded-lg text-gray-600 hover:bg-orange-100 hover:text-orange-600 transition-colors md:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>

            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gradient-to-r from-orange-300 to-orange-400 rounded-xl shadow-lg">
                <img 
                  src={logoImage} 
                  alt="Logo" 
                  className="h-8 w-8 object-contain"
                />
              </div>
              
            </div>
          </div>

          {/* Center section - Search */}
                    {/* Barre de recherche centrale */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder={t('header.search')}
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200"
              />
            </div>
          </div>

          {/* Right section */}
          <div className="flex items-center space-x-2">
            {/* Language Switcher */}
            <div className="hidden sm:block">
              <LangSwitcher />
            </div>
            
            {/* Notifications */}
            <div className="relative">
              <button className="p-2 rounded-xl hover:bg-orange-100 hover:text-orange-600 transition-all duration-200 active:scale-95 relative">
                <Bell className="h-5 w-5 text-gray-600" />
                {notificationCount > 0 && (
                  <div className="absolute -top-1 -right-1">
                    <span className="bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center animate-pulse shadow-lg">
                      {notificationCount > 9 ? '9+' : notificationCount}
                    </span>
                  </div>
                )}
              </button>
            </div>

            {/* Messages */}
            <div className="relative">
              <button 
                onClick={() => {
                  const role = userData?.role;
                  if (role === 'etudiant') {
                    navigate('/messagerie');
                  } else if (role === 'employee') {
                    navigate('/employee/messagerie');
                  } else if (role === 'secretaire') {
                    navigate('/secretaire/messagerie');
                  } else if (role === 'admin') {
                    navigate('/admin/messagerie');
                  }
                }}
                className="p-2 rounded-xl hover:bg-orange-100 hover:text-orange-600 transition-all duration-200 active:scale-95 relative"
              >
                <MessageNotificationBadge className="text-gray-600 hover:text-orange-600" />
              </button>
            </div>

            {/* User Menu */}
            <div className="relative user-menu">
              <button 
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                className="flex items-center space-x-3 p-2 rounded-xl hover:bg-orange-100 transition-all duration-200 active:scale-95"
              >
                <div className="flex items-center space-x-3">
                  <Avatar
                    imagePath={profilePicture}
                    alt={`${userData?.firstName} ${userData?.lastName}`}
                    size="sm"
                    className="ring-2 ring-gray-200 hover:ring-orange-300 transition-all duration-200 rounded-full"
                  />
                  <div className="hidden xl:block text-left">
                    <p className="text-sm font-semibold text-gray-900">
                      {userData?.firstName} {userData?.lastName}
                    </p>
                    <p className={`text-xs px-2 py-0.5 rounded-full ${getRoleBadgeColor(userData?.role || '')}`}>
                      {getRoleDisplayName(userData?.role || '')}
                    </p>
                  </div>
                  <ChevronDown className={`h-4 w-4 text-gray-500 transition-transform duration-200 ${isUserMenuOpen ? 'rotate-180' : ''}`} />
                </div>
              </button>
              
              {/* Dropdown Menu */}
              {isUserMenuOpen && (
                <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-gray-100 z-50 overflow-hidden">
                  {/* User Info Header */}
                  <div className="px-4 py-3 bg-gradient-to-r from-orange-50 to-orange-100 border-b border-gray-100">
                    <div className="flex items-center space-x-3">
                      <Avatar
                        imagePath={profilePicture}
                        alt={`${userData?.firstName} ${userData?.lastName}`}
                        size="lg"
                        className="ring-2 ring-white"
                      />
                      <div>
                        <p className="font-semibold text-gray-900">
                          {userData?.firstName} {userData?.lastName}
                        </p>
                        <p className="text-sm text-gray-600">{userData?.email}</p>
                        <span className={`inline-block text-xs px-2 py-0.5 rounded-full mt-1 ${getRoleBadgeColor(userData?.role || '')}`}>
                          {getRoleDisplayName(userData?.role || '')}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Menu Items */}
                  <div className="py-2">
                    <button
                      onClick={() => {
                        handleSettings();
                        setIsUserMenuOpen(false);
                      }}
                      className="flex items-center w-full px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                      <Settings className="h-4 w-4 mr-3 text-gray-500" />
                      Mon profil
                    </button>
                    
                    <div className="border-t border-gray-100 my-1"></div>
                    
                    <button
                      onClick={() => {
                        handleLogout();
                        setIsUserMenuOpen(false);
                      }}
                      className="flex items-center w-full px-4 py-3 text-sm text-red-600 hover:bg-red-50 transition-colors"
                    >
                      <LogOut className="h-4 w-4 mr-3" />
                      Se déconnecter
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;