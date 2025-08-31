import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar, 
  Shield, 
  Edit3, 
  Save, 
  X,
  Camera,
  Settings,
  Award,
  Clock,
  Users,
  FileText,
  Lock
} from 'lucide-react';
import type { RootState } from '../../store/store';
import { Button } from '../ui/Button';
import { profileApi, ProfileData, ProfileUpdateData } from '../../services/profileApi';
import ChangePasswordForm from './ChangePasswordForm';
import { getProfilePictureUrl } from '../../utils/fileUtils';
import FileDisplay from './FileDisplay';

interface UserProfileProps {
  userId?: string;
  viewMode?: 'self' | 'admin'; // Mode de vue : soi-même ou vue admin
}

const UserProfile: React.FC<UserProfileProps> = ({ 
  userId, 
  viewMode = 'self' 
}) => {
  const { t } = useTranslation();
  const [isEditing, setIsEditing] = useState(false);
  const [userInfo, setUserInfo] = useState<ProfileData | null>(null);
  const [editedInfo, setEditedInfo] = useState<ProfileUpdateData>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [stats, setStats] = useState<any>({});
  const [showChangePassword, setShowChangePassword] = useState(false);
  
  const currentUser = useSelector((state: RootState) => state.auth.user);
  
  // Utiliser l'utilisateur actuel si aucun ID spécifique n'est fourni
  const targetUserId = userId || currentUser?.id;

  useEffect(() => {
    const fetchUserData = async () => {
      if (!targetUserId) return;
      
      setLoading(true);
      try {
        let userData: ProfileData;
        
        if (viewMode === 'self' || !userId) {
          // Récupérer le profil de l'utilisateur actuel
          userData = await profileApi.getCurrentUserProfile();
        } else {
          // Récupérer le profil d'un autre utilisateur (mode admin)
          userData = await profileApi.getUserProfile(userId);
        }
        
        setUserInfo(userData);
        setEditedInfo({
          first_name: userData.first_name,
          last_name: userData.last_name,
          email: userData.email,
          tel: userData.tel || userData.phone,
          phone: userData.tel || userData.phone, // Compatibilité
          address: userData.address,
          position: userData.position
        });

        // Charger les statistiques
        if (viewMode === 'self') {
          const userStats = await profileApi.getProfileStats();
          setStats(userStats);
        }
        
      } catch (error) {
        console.error('Erreur lors du chargement du profil:', error);
        // Fallback avec les données de Redux si l'API échoue
        if (currentUser && viewMode === 'self') {
          const fallbackData: ProfileData = {
            id: currentUser.id || '1',
            first_name: currentUser.first_name || 'John',
            last_name: currentUser.last_name || 'Doe',
            email: currentUser.email || 'john.doe@example.com',
            phone: '+212 6 12 34 56 78',
            address: 'Casablanca, Maroc',
            role: currentUser.role || 'etudiant',
            created_at: currentUser.created_at || new Date().toISOString(),
            status: 'active',
            position: currentUser.role === 'employee' ? 'Conseiller' : undefined,
            last_login: new Date().toISOString(),
            tel: '+212 6 12 34 56 78',
          };
          setUserInfo(fallbackData);
          setEditedInfo({
            first_name: fallbackData.first_name,
            last_name: fallbackData.last_name,
            email: fallbackData.email,
            tel: fallbackData.tel,
            phone: fallbackData.phone,
            address: fallbackData.address
          });
        }
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, [targetUserId, currentUser, viewMode, userId]);

  const getRoleBadgeColor = (role: string) => {
    const colors = {
      admin: 'bg-red-100 text-red-800 border-red-200',
      secretaire: 'bg-blue-100 text-blue-800 border-blue-200',
      employee: 'bg-green-100 text-green-800 border-green-200',
      etudiant: 'bg-purple-100 text-purple-800 border-purple-200'
    };
    return colors[role as keyof typeof colors] || 'bg-gray-100 text-gray-800 border-gray-200';
  };

  const getRoleLabel = (role: string) => {
    const labels = {
      admin: 'Administrateur',
      secretaire: 'Secrétaire',
      employee: 'Employé',
      etudiant: 'Étudiant'
    };
    return labels[role as keyof typeof labels] || role;
  };

  const getStatusBadgeColor = (status: string) => {
    const colors = {
      active: 'bg-green-100 text-green-800 border-green-200',
      inactive: 'bg-red-100 text-red-800 border-red-200',
      pending: 'bg-yellow-100 text-yellow-800 border-yellow-200'
    };
    return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800 border-gray-200';
  };

  const getStatusLabel = (status: string) => {
    const labels = {
      active: 'Actif',
      inactive: 'Inactif',
      pending: 'En attente'
    };
    return labels[status as keyof typeof labels] || status;
  };

  const handleSave = async () => {
    if (!userInfo) return;
    
    setSaving(true);
    try {
      let result;
      if (viewMode === 'self' || !userId) {
        result = await profileApi.updateCurrentUserProfile(editedInfo);
      } else {
        result = await profileApi.updateUserProfile(userId, editedInfo);
      }
      
      if (result.status) {
        setUserInfo(result.user);
        setIsEditing(false);
        // Notification de succès (vous pouvez utiliser un toast ici)
        console.log('Profil mis à jour avec succès');
      }
    } catch (error) {
      console.error('Erreur lors de la sauvegarde:', error);
      // Notification d'erreur
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    // Réinitialiser les changements
    if (userInfo) {
      setEditedInfo({
        first_name: userInfo.first_name,
        last_name: userInfo.last_name,
        email: userInfo.email,
        tel: userInfo.tel || userInfo.phone,
        phone: userInfo.tel || userInfo.phone,
        address: userInfo.address,
        position: userInfo.position
      });
    }
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file || viewMode !== 'self') return;

    try {
      const result = await profileApi.uploadProfilePicture(file);
      if (result.status && userInfo) {
        setUserInfo({
          ...userInfo,
          profile_picture: result.profile_picture_url
        });
        // Notification de succès
        console.log('Photo de profil mise à jour');
      }
    } catch (error) {
      console.error('Erreur lors du téléchargement de la photo:', error);
      // Notification d'erreur
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-8">
            <div className="animate-pulse">
              <div className="flex items-center space-x-4">
                <div className="w-24 h-24 bg-gray-300 rounded-full"></div>
                <div className="space-y-2">
                  <div className="h-6 bg-gray-300 rounded w-48"></div>
                  <div className="h-4 bg-gray-300 rounded w-32"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!userInfo) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
          <div className="text-center">
            <User className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Utilisateur non trouvé
            </h3>
            <p className="text-gray-500">
              Les informations de cet utilisateur ne sont pas disponibles.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      {/* Header avec photo et informations principales */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 h-32"></div>
        <div className="px-8 pb-8">
          <div className="flex items-end justify-between -mt-16">
            <div className="flex items-end space-x-4">
              <div className="relative">
                <div className="w-24 h-24 rounded-full bg-white p-1 shadow-lg">
                  {getProfilePictureUrl(userInfo.profile_picture) ? (
                    <img
                      src={getProfilePictureUrl(userInfo.profile_picture)!}
                      alt={`${userInfo.first_name} ${userInfo.last_name}`}
                      className="w-full h-full rounded-full object-cover"
                      onError={(e) => {
                        // En cas d'erreur de chargement, afficher l'icône par défaut
                        console.error('Erreur de chargement de la photo de profil:', userInfo.profile_picture);
                        e.currentTarget.style.display = 'none';
                        e.currentTarget.nextElementSibling?.classList.remove('hidden');
                      }}
                    />
                  ) : null}
                  <div className={`w-full h-full rounded-full bg-gray-100 flex items-center justify-center ${getProfilePictureUrl(userInfo.profile_picture) ? 'hidden' : ''}`}>
                    <User className="h-10 w-10 text-gray-400" />
                  </div>
                </div>
                {viewMode === 'self' && (
                  <>
                    <button 
                      className="absolute bottom-0 right-0 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white shadow-lg hover:bg-blue-600 transition-colors"
                      onClick={() => document.getElementById('profilePictureInput')?.click()}
                    >
                      <Camera className="h-4 w-4" />
                    </button>
                    <input
                      id="profilePictureInput"
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleFileUpload}
                    />
                  </>
                )}
              </div>
              <div className="pb-2">
                <h1 className="text-2xl font-bold text-gray-900">
                  {userInfo.first_name} {userInfo.last_name}
                </h1>
                <div className="flex items-center space-x-3 mt-1">
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${getRoleBadgeColor(userInfo.role)}`}>
                    <Shield className="h-3 w-3 mr-1" />
                    {getRoleLabel(userInfo.role)}
                  </span>
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${getStatusBadgeColor(userInfo.status || 'active')}`}>
                    {getStatusLabel(userInfo.status || 'active')}
                  </span>
                </div>
              </div>
            </div>
            
            {viewMode === 'self' && (
              <div className="pb-2">
                {isEditing ? (
                  <div className="flex space-x-2">
                    <Button
                      onClick={handleSave}
                      disabled={saving}
                      className="bg-green-600 hover:bg-green-700 text-white"
                      size="sm"
                    >
                      <Save className="h-4 w-4 mr-2" />
                      {saving ? t('common.loading') : t('profile.save_changes')}
                    </Button>
                    <Button
                      onClick={handleCancel}
                      disabled={saving}
                      variant="outline"
                      size="sm"
                    >
                      <X className="h-4 w-4 mr-2" />
                      {t('profile.cancel_changes')}
                    </Button>
                  </div>
                ) : (
                  <Button
                    onClick={() => setIsEditing(true)}
                    variant="outline"
                    size="sm"
                  >
                    <Edit3 className="h-4 w-4 mr-2" />
                    {t('profile.edit_profile')}
                  </Button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Grille d'informations */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Informations personnelles */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center mb-6">
              <User className="h-5 w-5 mr-2 text-blue-500" />
              {t('profile.personal_info')}
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email
                </label>
                <div className="flex items-center text-gray-900">
                  <Mail className="h-4 w-4 mr-2 text-gray-400" />
                  {isEditing ? (
                    <input
                      type="email"
                      value={editedInfo.email || ''}
                      onChange={(e) => setEditedInfo({...editedInfo, email: e.target.value})}
                      className="flex-1 border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  ) : (
                    <span>{userInfo.email}</span>
                  )}
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Téléphone
                </label>
                <div className="flex items-center text-gray-900">
                  <Phone className="h-4 w-4 mr-2 text-gray-400" />
                  {isEditing ? (
                    <input
                      type="tel"
                      value={editedInfo.tel || editedInfo.phone || ''}
                      onChange={(e) => setEditedInfo({...editedInfo, tel: e.target.value, phone: e.target.value})}
                      className="flex-1 border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  ) : (
                    <span>{userInfo.tel || userInfo.phone || t('profile.not_specified')}</span>
                  )}
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Adresse
                </label>
                <div className="flex items-center text-gray-900">
                  <MapPin className="h-4 w-4 mr-2 text-gray-400" />
                  {isEditing ? (
                    <input
                      type="text"
                      value={editedInfo.address || ''}
                      onChange={(e) => setEditedInfo({...editedInfo, address: e.target.value})}
                      className="flex-1 border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  ) : (
                    <span>{userInfo.address || t('profile.not_specified')}</span>
                  )}
                </div>
              </div>
              
              {userInfo.role === 'employee' && userInfo.position && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {t('profile.position')}
                  </label>
                  <div className="flex items-center text-gray-900">
                    <Users className="h-4 w-4 mr-2 text-gray-400" />
                    <span>{userInfo.position}</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Statistiques et activité */}
        <div className="space-y-6">
          {/* Informations du compte */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <Settings className="h-5 w-5 mr-2 text-blue-500" />
              Compte
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Date d'inscription
                </label>
                <div className="flex items-center text-gray-900">
                  <Calendar className="h-4 w-4 mr-2 text-gray-400" />
                  <span className="text-sm">
                    {new Date(userInfo.created_at).toLocaleDateString('fr-FR', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </span>
                </div>
              </div>
              
              {userInfo.last_login && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Dernière connexion
                  </label>
                  <div className="flex items-center text-gray-900">
                    <Clock className="h-4 w-4 mr-2 text-gray-400" />
                    <span className="text-sm">
                      {new Date(userInfo.last_login).toLocaleDateString('fr-FR', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </span>
                  </div>
                </div>
              )}
            </div>
            
            {/* Bouton pour changer le mot de passe */}
            {viewMode === 'self' && (
              <div className="pt-4 border-t border-gray-200">
                <Button
                  onClick={() => setShowChangePassword(true)}
                  variant="outline"
                  size="sm"
                  className="w-full"
                >
                  <Lock className="h-4 w-4 mr-2" />
                  Changer le mot de passe
                </Button>
              </div>
            )}
          </div>

          {/* Statistiques spécifiques au rôle */}
          {userInfo.role === 'etudiant' && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <Award className="h-5 w-5 mr-2 text-blue-500" />
                {t('profile.progress')}
              </h3>
              
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-700">{t('profile.profile_completion')}</span>
                    <span className="text-gray-900">{stats.profile_completion || 85}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-500 h-2 rounded-full" style={{ width: `${stats.profile_completion || 85}%` }}></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-700">{t('profile.applications')}</span>
                    <span className="text-gray-900">{stats.applications || 3}/5</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{ width: `${((stats.applications || 3) / 5) * 100}%` }}></div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {(userInfo.role === 'employee' || userInfo.role === 'secretaire') && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <FileText className="h-5 w-5 mr-2 text-blue-500" />
                {t('profile.activity')}
              </h3>
              
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-700">{t('profile.assigned_students')}</span>
                  <span className="text-sm font-medium text-gray-900">{stats.assigned_students || 12}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-700">{t('profile.processed_files')}</span>
                  <span className="text-sm font-medium text-gray-900">{stats.processed_files || 48}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-700">{t('profile.sent_messages')}</span>
                  <span className="text-sm font-medium text-gray-900">{stats.sent_messages || 126}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Modal de changement de mot de passe */}
      {showChangePassword && (
        <ChangePasswordForm
          showModal={true}
          onCancel={() => setShowChangePassword(false)}
          onSuccess={() => {
            setShowChangePassword(false);
            // Vous pouvez ajouter une notification de succès ici
            console.log('Mot de passe modifié avec succès');
          }}
        />
      )}
    </div>
  );
};

export default UserProfile;
