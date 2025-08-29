import React, { useState } from 'react';
import { Button } from './Button';
import { useEtudiantCrud } from '../../hooks/useEtudiantCrud';
import { EtudiantCreateData } from '../../services/adminEtudiantCrudApi';

interface SimpleEtudiantFormProps {
  onSuccess?: (user: any) => void;
  onCancel?: () => void;
}

export const SimpleEtudiantForm: React.FC<SimpleEtudiantFormProps> = ({ 
  onSuccess, 
  onCancel 
}) => {
  const { createSimpleEtudiant, saving, error, success } = useEtudiantCrud();
  
  const [formData, setFormData] = useState<EtudiantCreateData>({
    prenom: '',
    nom: '',
    email: '',
    telephone: '',
    password: ''
  });

  const [passwordConfirmation, setPasswordConfirmation] = useState('');

  const [errors, setErrors] = useState<Partial<EtudiantCreateData & { passwordConfirmation: string }>>({});

  const validateForm = (): boolean => {
    const newErrors: Partial<EtudiantCreateData & { passwordConfirmation: string }> = {};
    
    if (!formData.prenom.trim()) {
      newErrors.prenom = 'Le prénom est requis';
    }
    
    if (!formData.nom.trim()) {
      newErrors.nom = 'Le nom est requis';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'L\'email est requis';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Format d\'email invalide';
    }

    if (!formData.password?.trim()) {
      newErrors.password = 'Le mot de passe est requis';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Le mot de passe doit contenir au moins 6 caractères';
    }

    if (!passwordConfirmation.trim()) {
      newErrors.passwordConfirmation = 'La confirmation du mot de passe est requise';
    } else if (formData.password !== passwordConfirmation) {
      newErrors.passwordConfirmation = 'Les mots de passe ne correspondent pas';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    // Ajouter la confirmation du mot de passe pour Laravel
    const dataToSend: EtudiantCreateData = {
      ...formData,
      password_confirmation: passwordConfirmation
    };

    const result = await createSimpleEtudiant(dataToSend);
    
    if (result.success && result.user) {
      onSuccess?.(result.user);
    }
  };

  const handleInputChange = (field: keyof EtudiantCreateData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Supprimer l'erreur du champ quand l'utilisateur commence à taper
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }

    // Si on modifie le mot de passe, vérifier aussi la confirmation
    if (field === 'password' && passwordConfirmation && value !== passwordConfirmation) {
      setErrors(prev => ({ ...prev, passwordConfirmation: 'Les mots de passe ne correspondent pas' }));
    } else if (field === 'password' && passwordConfirmation && value === passwordConfirmation) {
      setErrors(prev => ({ ...prev, passwordConfirmation: undefined }));
    }
  };

  const handlePasswordConfirmationChange = (value: string) => {
    setPasswordConfirmation(value);
    
    // Supprimer l'erreur quand l'utilisateur commence à taper
    if (errors.passwordConfirmation) {
      setErrors(prev => ({ ...prev, passwordConfirmation: undefined }));
    }

    // Vérifier si les mots de passe correspondent
    if (formData.password && value !== formData.password) {
      setErrors(prev => ({ ...prev, passwordConfirmation: 'Les mots de passe ne correspondent pas' }));
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
        Créer un Étudiant
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="prenom" className="block text-sm font-medium text-gray-700 mb-1">
            Prénom *
          </label>
          <input
            type="text"
            id="prenom"
            value={formData.prenom}
            onChange={(e) => handleInputChange('prenom', e.target.value)}
            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.prenom ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Entrez le prénom"
          />
          {errors.prenom && (
            <p className="text-red-500 text-sm mt-1">{errors.prenom}</p>
          )}
        </div>

        <div>
          <label htmlFor="nom" className="block text-sm font-medium text-gray-700 mb-1">
            Nom *
          </label>
          <input
            type="text"
            id="nom"
            value={formData.nom}
            onChange={(e) => handleInputChange('nom', e.target.value)}
            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.nom ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Entrez le nom"
          />
          {errors.nom && (
            <p className="text-red-500 text-sm mt-1">{errors.nom}</p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
            Email *
          </label>
          <input
            type="email"
            id="email"
            value={formData.email}
            onChange={(e) => handleInputChange('email', e.target.value)}
            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.email ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="exemple@email.com"
          />
          {errors.email && (
            <p className="text-red-500 text-sm mt-1">{errors.email}</p>
          )}
        </div>

        <div>
          <label htmlFor="telephone" className="block text-sm font-medium text-gray-700 mb-1">
            Téléphone
          </label>
          <input
            type="tel"
            id="telephone"
            value={formData.telephone || ''}
            onChange={(e) => handleInputChange('telephone', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Entrez le numéro de téléphone"
          />
        </div>

        <div>
          <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
            Mot de passe *
          </label>
          <input
            type="password"
            id="password"
            value={formData.password || ''}
            onChange={(e) => handleInputChange('password', e.target.value)}
            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.password ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Entrez le mot de passe (min. 6 caractères)"
          />
          {errors.password && (
            <p className="text-red-500 text-sm mt-1">{errors.password}</p>
          )}
        </div>

        <div>
          <label htmlFor="passwordConfirmation" className="block text-sm font-medium text-gray-700 mb-1">
            Confirmer le mot de passe *
          </label>
          <input
            type="password"
            id="passwordConfirmation"
            value={passwordConfirmation}
            onChange={(e) => handlePasswordConfirmationChange(e.target.value)}
            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.passwordConfirmation ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Confirmez le mot de passe"
          />
          {errors.passwordConfirmation && (
            <p className="text-red-500 text-sm mt-1">{errors.passwordConfirmation}</p>
          )}
        </div>

        {error && (
          <div className="p-3 bg-red-100 border border-red-400 text-red-700 rounded">
            {error}
          </div>
        )}

        {success && (
          <div className="p-3 bg-green-100 border border-green-400 text-green-700 rounded">
            {success}
          </div>
        )}

        <div className="flex gap-3 pt-4">
          <Button
            type="submit"
            disabled={saving}
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md disabled:opacity-50"
          >
            {saving ? 'Création...' : 'Créer l\'Étudiant'}
          </Button>
          
          {onCancel && (
            <Button
              type="button"
              onClick={onCancel}
              variant="outline"
              className="flex-1 border border-gray-300 text-gray-700 font-medium py-2 px-4 rounded-md hover:bg-gray-50"
            >
              Annuler
            </Button>
          )}
        </div>
      </form>
      
      <div className="mt-4 text-sm text-gray-600">
        <p>* Champs obligatoires</p>
        <p className="mt-1">
          L'étudiant sera créé comme utilisateur avec le rôle "etudiant".
        </p>
      </div>
    </div>
  );
};

export default SimpleEtudiantForm;
