import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState, AppDispatch } from '../../store/store';
import { Bell, MessageSquare, User, LogOut, Menu } from 'lucide-react';
import { logoutUser } from '../../store/slices/authSlice';
import LangSwitcher from './LangSwitcher.tsx';

interface HeaderProps {
  onMenuClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onMenuClick }) => {
  const { t } = useTranslation();
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { user } = useSelector((state: RootState) => state.auth);
  const { unreadCount: notificationCount } = useSelector((state: RootState) => state.notification);
  const { unreadCount: messageCount } = useSelector((state: RootState) => state.message);

  const handleLogout = () => {
    dispatch(logoutUser());
  };

  const handleSettings = () => {
    let etuV = '/profil';
    let admV = '/admin/profil';
    let secV = '/secretaire/profil';
    let empV = '/employee/profil';
    if(user.role === 'etudiant')
    {
      navigate(etuV);
    }
    else if(user.role === 'admin')
    {
      navigate(admV);
    }
    else if(user.role === 'secretaire')
    {
      navigate(secV);
    }
    else if(user.role === 'employee')
    {
      navigate(empV);
    }
    else
    {
      navigate('/'); // Default route if no specific role matches
    }
  };

  useEffect(() => {
    // Any additional setup can be done here
    console.log('Header mounted', user);
  }, []);

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 px-4 py-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={onMenuClick}
            className="lg:hidden p-2 rounded-md hover:bg-gray-100 transition-colors"
          >
            <Menu className="h-5 w-5 text-gray-600" />
          </button>
          <div className="hidden lg:block">
            <h1 className="text-xl font-semibold text-primary">
              {/* TAWJIH BA3D LBAC */}
            </h1>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <LangSwitcher />
          
          {/* Notifications */}
          <div className="relative">
            <button className="p-2 rounded-full hover:bg-gray-100 transition-colors">
              <Bell className="h-5 w-5 text-gray-600" />
              {notificationCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {notificationCount > 9 ? '9+' : notificationCount}
                </span>
              )}
            </button>
          </div>

          {/* Messages */}
          <div className="relative">
            <button className="p-2 rounded-full hover:bg-gray-100 transition-colors">
              <MessageSquare className="h-5 w-5 text-gray-600" />
              {messageCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-blue-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {messageCount > 9 ? '9+' : messageCount}
                </span>
              )}
            </button>
          </div>

          {/* User Menu */}
          <div className="relative group">
            <button className="flex items-center space-x-2 p-2 rounded-md hover:bg-gray-100 transition-colors">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <User className="h-4 w-4 text-white" />
              </div>
              <span className="hidden md:block text-sm font-medium text-gray-700">
                {user?.last_name} {user?.first_name}
              </span>
            </button>
            
            <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg border border-gray-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
              <div className="py-1">
                <button
                  onClick={handleSettings}
                  className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                >
                  <Menu className="h-4 w-4 mr-3" />
                  {t('settings.profile', 'Paramètres du profil')}
                </button>
                <button
                  onClick={handleLogout}
                  className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                >
                  <LogOut className="h-4 w-4 mr-3" />
                  {t('auth.logout')}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;