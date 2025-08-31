import { useSelector } from 'react-redux';
import type { RootState } from '../store/store';

export interface NormalizedUser {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  role: string;
  profilePicture?: string;
  phone?: string;
  // Autres propriétés selon le besoin
}

export const useUserData = (): NormalizedUser | null => {
  const { user } = useSelector((state: RootState) => state.auth);
  
  if (!user) return null;
  
  // Normaliser les données utilisateur avec gestion des différentes structures
  return {
    id: user.id,
    firstName: user.first_name || user.prenom || '',
    lastName: user.last_name || user.nom || '',
    email: user.email || '',
    role: user.role || '',
    profilePicture: user.profile_picture || user.image || '',
    phone: user.phone || user.telephone || '',
  };
};

export const useUserProfilePicture = () => {
  const userData = useUserData();
  return userData?.profilePicture;
};
