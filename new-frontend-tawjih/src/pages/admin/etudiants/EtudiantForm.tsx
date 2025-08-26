import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Save, User, Users, FileText, CheckCircle } from 'lucide-react';
import { Card, CardContent } from '../../../components/ui/card';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/input';
import { adminEtudiantApi, AdminEtudiantFormData, EtudiantWithRelations } from '../../../services/adminEtudiantApi';
import { NotificationToast } from '../../../components/ui/NotificationToast';

const EtudiantForm: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const [loading, setLoading] = useState(false);
  const [etudiant, setEtudiant] = useState<EtudiantWithRelations | null>(null);
  const [currentStep, setCurrentStep] = useState(1);
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  
  // Formulaire data
  const [formData, setFormData] = useState<Partial<AdminEtudiantFormData>>({
    genre: 'masculin',
    carte_postal: 0,
    compte_bancaire: 0,
    date_creation: new Date().toISOString().split('T')[0]
  });

  const isEditMode = !!id;
  const isViewMode = window.location.pathname.includes('/view/');

  // Charger les données si en mode édition
  useEffect(() => {
    if (isEditMode && id) {
      loadEtudiantData(id);
    }
  }, [id, isEditMode]);

  const loadEtudiantData = async (etudiantId: string) => {
    setLoading(true);
    try {
      const data = await adminEtudiantApi.fetchById(etudiantId);
      setEtudiant(data);
      
      // Transformer les données pour correspondre au type AdminEtudiantFormData
      const { photo, cin_recto, cin_verso, offres, parentmps, tuteur, conseiller, baccalaureats, langues, abonnements, created_at, updated_at, ...cleanData } = data;
      
      const transformedData: Partial<AdminEtudiantFormData> = {
        ...cleanData,
        date_naissance: cleanData.date_naissance || '',
        lieu_naissance_fr: cleanData.lieu_naissance_fr || '',
        lieu_naissance_ar: cleanData.lieu_naissance_ar || '',
        ville_fr: cleanData.ville_fr || '',
        ville_ar: cleanData.ville_ar || '',
        adresse_fr: cleanData.adresse_fr || '',
        adresse_ar: cleanData.adresse_ar || '',
        tel: cleanData.tel || '',
        tel_fixe: cleanData.tel_fixe || '',
        tel_sec: cleanData.tel_sec || '',
        cin: cleanData.cin || '',
        email: cleanData.email || '',
        email_aca: cleanData.email_aca || '',
        nom: cleanData.nom || '',
        prenom: cleanData.prenom || '',
        nom_ar: cleanData.nom_ar || '',
        prenom_ar: cleanData.prenom_ar || '',
        cne: cleanData.cne || '',
        dfv_cin: cleanData.dfv_cin || '',
        email_mdp: cleanData.email_mdp || '',
        email_aca_mdp: cleanData.email_aca_mdp || '',
        tel_verf: cleanData.tel_verf || '',
        couverture_medicale: cleanData.couverture_medicale || '',
        identifiant_digitale_cs: cleanData.identifiant_digitale_cs || '',
        // Gérer les valeurs numériques
        taille_poids: cleanData.taille_poids ?? 0,
        taille_longueure: cleanData.taille_longueure ?? 0,
        code_postale: cleanData.code_postale ?? 0,
        carte_postal: cleanData.carte_postal ?? 0,
        compte_bancaire: cleanData.compte_bancaire ?? 0,
        handicap: cleanData.handicap || null,
        user_id: cleanData.user_id || null,
        date_creation: cleanData.date_creation || new Date().toISOString().split('T')[0]
      };
      
      setFormData(transformedData);
    } catch (error) {
      console.error('Erreur lors du chargement des données:', error);
      setNotification({
        type: 'error',
        message: 'Erreur lors du chargement des données de l\'étudiant'
      });
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field: keyof AdminEtudiantFormData, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleFileChange = (field: keyof AdminEtudiantFormData, file: File | null) => {
    setFormData(prev => ({
      ...prev,
      [field]: file
    }));
  };

  const validateStep = (step: number): boolean => {
    switch (step) {
      case 1: // Informations personnelles
        return !!(formData.nom && formData.prenom && formData.email && formData.cin && formData.date_naissance);
      case 2: // Informations supplémentaires
        return !!(formData.cne && formData.tel);
      case 3: // Documents
        return true; // Optionnel
      case 4: // Informations complémentaires
        return true; // Optionnel
      case 4: // Informations supplémentaires
        return true; // Optionnel
      default:
        return false;
    }
  };

  const handleNextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, 4));
    } else {
      setNotification({
        type: 'error',
        message: 'Veuillez remplir tous les champs obligatoires'
      });
    }
  };

  const handlePrevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const handleSubmit = async () => {
    if (!validateStep(currentStep)) {
      setNotification({
        type: 'error',
        message: 'Veuillez remplir tous les champs obligatoires'
      });
      return;
    }

    setLoading(true);
    try {
      let result;
      if (isEditMode && id) {
        result = await adminEtudiantApi.update(id, formData);
        setNotification({
          type: 'success',
          message: 'Étudiant modifié avec succès'
        });
      } else {
        // Pour la création, nous devons nous assurer que tous les champs requis sont présents
        const completeData: AdminEtudiantFormData = {
          nom: formData.nom || '',
          prenom: formData.prenom || '',
          nom_ar: formData.nom_ar || '',
          prenom_ar: formData.prenom_ar || '',
          cne: formData.cne || '',
          cin: formData.cin || '',
          dfv_cin: formData.dfv_cin || '',
          date_naissance: formData.date_naissance || '',
          genre: formData.genre || 'masculin',
          lieu_naissance_fr: formData.lieu_naissance_fr || '',
          lieu_naissance_ar: formData.lieu_naissance_ar || '',
          ville_ar: formData.ville_ar || '',
          ville_fr: formData.ville_fr || '',
          email: formData.email || '',
          email_mdp: formData.email_mdp || '',
          email_aca: formData.email_aca || '',
          email_aca_mdp: formData.email_aca_mdp || '',
          tel: formData.tel || '',
          tel_fixe: formData.tel_fixe || '',
          tel_sec: formData.tel_sec || '',
          tel_verf: formData.tel_verf || '',
          adresse_fr: formData.adresse_fr || '',
          adresse_ar: formData.adresse_ar || '',
          taille_poids: formData.taille_poids || 0,
          taille_longueure: formData.taille_longueure || 0,
          code_postale: formData.code_postale || 0,
          couverture_medicale: formData.couverture_medicale || '',
          carte_postal: formData.carte_postal || 0,
          compte_bancaire: formData.compte_bancaire || 0,
          handicap: formData.handicap || null,
          identifiant_digitale_cs: formData.identifiant_digitale_cs || '',
          date_creation: formData.date_creation || new Date().toISOString().split('T')[0],
          user_id: formData.user_id || null,
          photo: formData.photo,
          cin_recto: formData.cin_recto,
          cin_verso: formData.cin_verso
        };
        
        result = await adminEtudiantApi.create(completeData);
        setNotification({
          type: 'success',
          message: 'Étudiant créé avec succès'
        });
        // Rediriger vers l'édition avec l'ID créé
        if (result.id) {
          navigate(`/admin/etudiants/edit/${result.id}`);
        }
      }
    } catch (error: any) {
      console.error('Erreur lors de la sauvegarde:', error);
      setNotification({
        type: 'error',
        message: error.response?.data?.message || 'Erreur lors de la sauvegarde'
      });
    } finally {
      setLoading(false);
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <User className="w-5 h-5" />
              Informations Personnelles
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Nom *
                </label>
                <Input
                  value={formData.nom || ''}
                  onChange={(e) => handleInputChange('nom', e.target.value)}
                  placeholder="Nom de famille"
                  disabled={isViewMode}
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Prénom *
                </label>
                <Input
                  value={formData.prenom || ''}
                  onChange={(e) => handleInputChange('prenom', e.target.value)}
                  placeholder="Prénom"
                  disabled={isViewMode}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Nom (Arabe)
                </label>
                <Input
                  value={formData.nom_ar || ''}
                  onChange={(e) => handleInputChange('nom_ar', e.target.value)}
                  placeholder="الاسم العائلي"
                  disabled={isViewMode}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Prénom (Arabe)
                </label>
                <Input
                  value={formData.prenom_ar || ''}
                  onChange={(e) => handleInputChange('prenom_ar', e.target.value)}
                  placeholder="الاسم الشخصي"
                  disabled={isViewMode}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email *
                </label>
                <Input
                  type="email"
                  value={formData.email || ''}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  placeholder="email@exemple.com"
                  disabled={isViewMode}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Téléphone
                </label>
                <Input
                  value={formData.tel || ''}
                  onChange={(e) => handleInputChange('tel', e.target.value)}
                  placeholder="0612345678"
                  disabled={isViewMode}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  CIN *
                </label>
                <Input
                  value={formData.cin || ''}
                  onChange={(e) => handleInputChange('cin', e.target.value)}
                  placeholder="AB123456"
                  disabled={isViewMode}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Date de naissance *
                </label>
                <Input
                  type="date"
                  value={formData.date_naissance || ''}
                  onChange={(e) => handleInputChange('date_naissance', e.target.value)}
                  disabled={isViewMode}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Lieu de naissance
                </label>
                <Input
                  value={formData.lieu_naissance_fr || ''}
                  onChange={(e) => handleInputChange('lieu_naissance_fr', e.target.value)}
                  placeholder="Ville de naissance"
                  disabled={isViewMode}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  CNE *
                </label>
                <Input
                  value={formData.cne || ''}
                  onChange={(e) => handleInputChange('cne', e.target.value)}
                  placeholder="Code National Étudiant"
                  disabled={isViewMode}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Genre
                </label>
                <select
                  value={formData.genre || 'masculin'}
                  onChange={(e) => handleInputChange('genre', e.target.value)}
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  disabled={isViewMode}
                >
                  <option value="masculin">Masculin</option>
                  <option value="feminin">Féminin</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Ville
                </label>
                <Input
                  value={formData.ville_fr || ''}
                  onChange={(e) => handleInputChange('ville_fr', e.target.value)}
                  placeholder="Ville de résidence"
                  disabled={isViewMode}
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Adresse
                </label>
                <Input
                  value={formData.adresse_fr || ''}
                  onChange={(e) => handleInputChange('adresse_fr', e.target.value)}
                  placeholder="Adresse complète"
                  disabled={isViewMode}
                />
              </div>
            </div>

            {!isEditMode && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Mot de passe Email *
                  </label>
                  <Input
                    type="password"
                    value={formData.email_mdp || ''}
                    onChange={(e) => handleInputChange('email_mdp', e.target.value)}
                    placeholder="Mot de passe pour email"
                    disabled={isViewMode}
                    required={!isEditMode}
                  />
                </div>
              </div>
            )}

            {/* Documents */}
            <div className="space-y-4">
              <h4 className="font-medium text-gray-900">Documents</h4>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Photo
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileChange('photo', e.target.files?.[0] || null)}
                    className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                    disabled={isViewMode}
                  />
                  {etudiant?.photo && (
                    <img src={etudiant.photo} alt="Photo" className="mt-2 w-20 h-20 object-cover rounded" />
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    CIN Recto
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileChange('cin_recto', e.target.files?.[0] || null)}
                    className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                    disabled={isViewMode}
                  />
                  {etudiant?.cin_recto && (
                    <img src={etudiant.cin_recto} alt="CIN Recto" className="mt-2 w-20 h-20 object-cover rounded" />
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    CIN Verso
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileChange('cin_verso', e.target.files?.[0] || null)}
                    className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                    disabled={isViewMode}
                  />
                  {etudiant?.cin_verso && (
                    <img src={etudiant.cin_verso} alt="CIN Verso" className="mt-2 w-20 h-20 object-cover rounded" />
                  )}
                </div>
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <Users className="w-5 h-5" />
              Informations Complémentaires
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email Académique
                </label>
                <Input
                  type="email"
                  value={formData.email_aca || ''}
                  onChange={(e) => handleInputChange('email_aca', e.target.value)}
                  placeholder="email.academique@exemple.com"
                  disabled={isViewMode}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Téléphone Fixe
                </label>
                <Input
                  value={formData.tel_fixe || ''}
                  onChange={(e) => handleInputChange('tel_fixe', e.target.value)}
                  placeholder="0512345678"
                  disabled={isViewMode}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Téléphone Secondaire
                </label>
                <Input
                  value={formData.tel_sec || ''}
                  onChange={(e) => handleInputChange('tel_sec', e.target.value)}
                  placeholder="0612345678"
                  disabled={isViewMode}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Couverture Médicale
                </label>
                <Input
                  value={formData.couverture_medicale || ''}
                  onChange={(e) => handleInputChange('couverture_medicale', e.target.value)}
                  placeholder="CNOPS, CNSS, etc."
                  disabled={isViewMode}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Code Postal
                </label>
                <Input
                  type="number"
                  value={formData.code_postale || ''}
                  onChange={(e) => handleInputChange('code_postale', e.target.value)}
                  placeholder="20000"
                  disabled={isViewMode}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Identifiant Digital CS
                </label>
                <Input
                  value={formData.identifiant_digitale_cs || ''}
                  onChange={(e) => handleInputChange('identifiant_digitale_cs', e.target.value)}
                  placeholder="ID Digital"
                  disabled={isViewMode}
                />
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <FileText className="w-5 h-5" />
              Documents et Fichiers
            </h3>
            
            {/* Documents */}
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Photo
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileChange('photo', e.target.files?.[0] || null)}
                    className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                    disabled={isViewMode}
                  />
                  {etudiant?.photo && (
                    <img src={etudiant.photo} alt="Photo" className="mt-2 w-20 h-20 object-cover rounded" />
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    CIN Recto
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileChange('cin_recto', e.target.files?.[0] || null)}
                    className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                    disabled={isViewMode}
                  />
                  {etudiant?.cin_recto && (
                    <img src={etudiant.cin_recto} alt="CIN Recto" className="mt-2 w-20 h-20 object-cover rounded" />
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    CIN Verso
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileChange('cin_verso', e.target.files?.[0] || null)}
                    className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                    disabled={isViewMode}
                  />
                  {etudiant?.cin_verso && (
                    <img src={etudiant.cin_verso} alt="CIN Verso" className="mt-2 w-20 h-20 object-cover rounded" />
                  )}
                </div>
              </div>
            </div>

            {/* Informations supplémentaires */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  DFV CIN
                </label>
                <Input
                  value={formData.dfv_cin || ''}
                  onChange={(e) => handleInputChange('dfv_cin', e.target.value)}
                  placeholder="Document de validation CIN"
                  disabled={isViewMode}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Téléphone de vérification
                </label>
                <Input
                  value={formData.tel_verf || ''}
                  onChange={(e) => handleInputChange('tel_verf', e.target.value)}
                  placeholder="0612345678"
                  disabled={isViewMode}
                />
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <FileText className="w-5 h-5" />
              Informations Supplémentaires
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Taille/Poids
                </label>
                <Input
                  value={formData.taille_poids || ''}
                  onChange={(e) => handleInputChange('taille_poids', e.target.value)}
                  placeholder="Ex: 70kg"
                  disabled={isViewMode}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Taille/Longueur
                </label>
                <Input
                  value={formData.taille_longueure || ''}
                  onChange={(e) => handleInputChange('taille_longueure', e.target.value)}
                  placeholder="Ex: 170cm"
                  disabled={isViewMode}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Carte Postale
                </label>
                <Input
                  type="number"
                  value={formData.carte_postal || 0}
                  onChange={(e) => handleInputChange('carte_postal', parseInt(e.target.value) || 0)}
                  placeholder="20000"
                  disabled={isViewMode}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Compte Bancaire
                </label>
                <Input
                  type="number"
                  value={formData.compte_bancaire || 0}
                  onChange={(e) => handleInputChange('compte_bancaire', parseInt(e.target.value) || 0)}
                  placeholder="123456789"
                  disabled={isViewMode}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Handicap
                </label>
                <select
                  value={formData.handicap || ''}
                  onChange={(e) => handleInputChange('handicap', e.target.value || null)}
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  disabled={isViewMode}
                >
                  <option value="">Aucun</option>
                  <option value="visuel">Visuel</option>
                  <option value="auditif">Auditif</option>
                  <option value="moteur">Moteur</option>
                  <option value="autre">Autre</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email (Mot de passe)
                </label>
                <Input
                  type="password"
                  value={formData.email_mdp || ''}
                  onChange={(e) => handleInputChange('email_mdp', e.target.value)}
                  placeholder="Mot de passe email"
                  disabled={isViewMode}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email Académique (Mot de passe)
                </label>
                <Input
                  type="password"
                  value={formData.email_aca_mdp || ''}
                  onChange={(e) => handleInputChange('email_aca_mdp', e.target.value)}
                  placeholder="Mot de passe email académique"
                  disabled={isViewMode}
                />
              </div>

              {/* Champs en arabe */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Lieu de naissance (Arabe)
                </label>
                <Input
                  value={formData.lieu_naissance_ar || ''}
                  onChange={(e) => handleInputChange('lieu_naissance_ar', e.target.value)}
                  placeholder="مكان الولادة"
                  disabled={isViewMode}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Ville (Arabe)
                </label>
                <Input
                  value={formData.ville_ar || ''}
                  onChange={(e) => handleInputChange('ville_ar', e.target.value)}
                  placeholder="المدينة"
                  disabled={isViewMode}
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Adresse (Arabe)
                </label>
                <Input
                  value={formData.adresse_ar || ''}
                  onChange={(e) => handleInputChange('adresse_ar', e.target.value)}
                  placeholder="العنوان الكامل"
                  disabled={isViewMode}
                />
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Chargement...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            onClick={() => navigate('/admin/etudiants')}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Retour à la liste
          </Button>
          <h1 className="text-2xl font-bold text-gray-900">
            {isViewMode ? 'Consulter' : isEditMode ? 'Modifier' : 'Créer'} un étudiant
          </h1>
        </div>
        
        {!isViewMode && (
          <Button
            onClick={handleSubmit}
            disabled={loading}
            className="flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            {loading ? 'Enregistrement...' : 'Enregistrer'}
          </Button>
        )}
      </div>

      {/* Progress Bar */}
      <div className="bg-white rounded-lg shadow-sm border p-4">
        <div className="flex justify-between items-center mb-4">
          {[1, 2, 3, 4].map((step) => (
            <div
              key={step}
              className={`flex items-center ${step < 4 ? 'flex-1' : ''}`}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  step <= currentStep
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-600'
                }`}
              >
                {step <= currentStep ? (
                  step === currentStep ? step : <CheckCircle className="w-4 h-4" />
                ) : (
                  step
                )}
              </div>
              {step < 4 && (
                <div
                  className={`flex-1 h-1 mx-2 ${
                    step < currentStep ? 'bg-blue-600' : 'bg-gray-200'
                  }`}
                />
              )}
            </div>
          ))}
        </div>
        
        <div className="flex justify-between text-xs text-gray-600">
          <span>Personnel</span>
          <span>Complémentaire</span>
          <span>Documents</span>
          <span>Supplémentaire</span>
        </div>
      </div>

      {/* Form Content */}
      <Card>
        <CardContent className="p-6">
          {renderStepContent()}
        </CardContent>
      </Card>

      {/* Navigation Buttons */}
      {!isViewMode && (
        <div className="flex justify-between">
          <Button
            variant="outline"
            onClick={handlePrevStep}
            disabled={currentStep === 1}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Précédent
          </Button>
          
          {currentStep < 4 ? (
            <Button
              onClick={handleNextStep}
              className="flex items-center gap-2"
            >
              Suivant
              <ArrowLeft className="w-4 h-4 rotate-180" />
            </Button>
          ) : (
            <Button
              onClick={handleSubmit}
              disabled={loading}
              className="flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              {loading ? 'Enregistrement...' : isEditMode ? 'Modifier' : 'Créer'}
            </Button>
          )}
        </div>
      )}

      {/* Notifications */}
      {notification && (
        <NotificationToast
          type={notification.type}
          message={notification.message}
          title={notification.type === 'success' ? 'Succès' : 'Erreur'}
          onClose={() => setNotification(null)}
        />
      )}
    </div>
  );
};

export default EtudiantForm;
