// @ts-nocheck
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { loginUser } from '../../store/slices/authSlice';
import LangSwitcher from '../../components/layout/LangSwitcher';

const schema = yup.object({
  email: yup.string().email('Invalid email').required('Email is required'),
  password: yup.string().min(6, 'Password must be at least 6 characters').required('Password is required')
});

const Login = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector(state => state.auth);
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    resolver: yupResolver(schema)
  });

const onSubmit = async (data) => {
    try {
      const result = await dispatch(loginUser(data)).unwrap();
      

      // Vérifier si l'étudiant a complété son inscription
      if (result.role === 'etudiant' && !result.hasCompletedInscriptions) {
        navigate('/profil'); // Redirige vers la page de profil ou d'inscription à compléter
        return;
      }

      // Vérifier si l'utilisateur a un abonnement actif si c'est un étudiant
      if (result.role === 'etudiant' && !result.hasActiveSubscription) {
        navigate('/abonnement');
        return;
      }

      // Redirection basée sur le rôle
      switch (result.role) {
        case 'admin':
          navigate('/admin/dashboard');
          break;
        case 'employee':
          navigate('/employee/dashboard');
          break;
        case 'secretaire':
          navigate('/secretaire/dashboard');
          break;
        case 'etudiant':
          navigate('/dashboard');
          break;
        default:
          navigate('/');
      }
    } catch (error) {
      // L'erreur est déjà gérée par le slice
      console.error('Login failed:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary to-primary-700 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        {/* Language Switcher */}
        <div className="flex justify-end mb-4">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-2">
            <LangSwitcher />
          </div>
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-lg shadow-xl p-8">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-primary mb-2">
              TAWJIH BA3D LBAC
            </h1>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              {t('auth.welcome')}
            </h2>
            <p className="text-gray-600">
              {t('auth.signIn')}
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-md p-3">
                <p className="text-sm text-red-600">{error}</p>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t('auth.email')}
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  {...register('email')}
                  type="email"
                  className={`w-full pl-10 pr-4 py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent ${
                    errors.email ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="exemple@email.com"
                />
              </div>
              {errors.email && (
                <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t('auth.password')}
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  {...register('password')}
                  type={showPassword ? 'text' : 'password'}
                  className={`w-full pl-10 pr-12 py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent ${
                    errors.password ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1 text-sm text-red-600">{errors.password.message}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-4 bg-primary text-white font-medium rounded-md hover:bg-primary-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {loading ? t('common.loading') : t('auth.signIn')}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Vous n'avez pas de compte ?{' '}
              <Link to="/register" className="font-medium text-primary hover:text-primary-600">
                {t('auth.signUp')}
              </Link>
            </p>
          </div>

          {/* Demo Credentials */}
          <div className="mt-6 p-4 bg-gray-50 rounded-md">
            <p className="text-xs text-gray-600 mb-2">Comptes de démonstration :</p>
            <div className="space-y-1 text-xs">
              <code>
                  email: 'student@tawjih.ma',
                  password: 'password123',
                  role: 'etudiant',
                  hasActiveSubscription: true

                  id: 2,
                  email: 'employee@tawjih.ma',
                  password: 'password123',
                  role: 'employe',
                 
                  email: 'secretary@tawjih.ma',
                  password: 'password123',
                  role: 'secretaire',
                 
                  email: 'admin@tawjih.ma',
                  password: 'password123',
                  role: 'admin',
                 
              </code>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;