import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { X } from 'lucide-react';
import { createParentInfo, setParentInfo } from '../../store/slices/inscriptionSlice';
import { ParentInfo, FormStepProps, FileUpload } from '../../models/Etudiant';
import { RootState, AppDispatch } from '../../store';

interface ParentInfoStepProps extends FormStepProps {
  data: ParentInfo;
}

const ParentInfoStep: React.FC<ParentInfoStepProps> = ({
  data,
  onDataChange,
  onNext,
  onPrevious
}) => {
  const { t } = useTranslation();
  const dispatch = useDispatch<AppDispatch>();
  const { etudiantId, stepLoading } = useSelector((state: RootState) => state.inscription);

  const [files, setFiles] = useState<FileUpload[]>([]);
  const [selectedFileType, setSelectedFileType] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    reset
  } = useForm<ParentInfo>({
    defaultValues: data
  });

  const watchPereStatutTravail = watch('pere_statut_travail');
  const watchMereStatutTravail = watch('mere_statut_travail');
  const watchNombreFrères = watch('nombre_freres');
  const watchNombreSœurs = watch('nombre_soeurs');

  useEffect(() => {
    reset(data);
  }, [data, reset]);

  const handleInputChange = (field: keyof ParentInfo, value: any) => {
    const updatedData = { ...data, [field]: value };
    onDataChange(updatedData);
    dispatch(setParentInfo(updatedData));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0 && selectedFileType) {
      const newFile: FileUpload = {
        type: selectedFileType,
        file: e.target.files[0]
      };
      setFiles(prev => [...prev.filter(f => f.type !== selectedFileType), newFile]);
      setSelectedFileType('');
    }
  };

  const removeFile = (type: string) => {
    setFiles(prev => prev.filter(f => f.type !== type));
  };

  const onSubmit = async (formData: ParentInfo) => {
    try {
      const dataToSend = new FormData();
      
      // Ajouter l'ID de l'étudiant
      if (etudiantId) {
        dataToSend.append('etudiant_id', etudiantId.toString());
      }

      // Ajouter les données du formulaire
      Object.keys(formData).forEach(key => {
        const value = formData[key as keyof ParentInfo];
        if (value !== null && value !== undefined) {
          dataToSend.append(key, value.toString());
        }
      });

      // Ajouter les fichiers
      files.forEach(fileUpload => {
        dataToSend.append(fileUpload.type, fileUpload.file);
      });

      const result = await dispatch(createParentInfo(dataToSend)).unwrap();
      
      if (result) {
        onNext();
      }
    } catch (error) {
      console.error('Erreur lors de l\'enregistrement:', error);
    }
  };

  const fileOptions = [
    { value: 'certificat_travail_pere', label: 'Certificat de travail du père' },
    { value: 'certificat_travail_mere', label: 'Certificat de travail de la mère' },
    { value: 'acte_deces_pere', label: 'Acte de décès du père' },
    { value: 'acte_deces_mere', label: 'Acte de décès de la mère' },
    { value: 'attestation_pension_pere', label: 'Attestation de pension du père' },
    { value: 'attestation_pension_mere', label: 'Attestation de pension de la mère' }
  ];

  const availableFileOptions = fileOptions.filter(
    opt => !files.some(file => file.type === opt.value)
  );

  const isLoading = stepLoading[1] || false;

  return (
    <div className="bg-white p-6 rounded-lg border border-gray-200">
      <h3 className="text-lg font-semibold mb-6">{t('profile.parent_info')}</h3>
      
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Informations du père */}
        <div className="border border-gray-200 rounded-lg p-4">
          <h4 className="text-md font-medium text-gray-700 mb-4">Informations du père</h4>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nom du père *
              </label>
              <input
                type="text"
                {...register('pere_nom', { required: 'Ce champ est obligatoire' })}
                onChange={(e) => handleInputChange('pere_nom', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
              {errors.pere_nom && (
                <p className="text-red-500 text-xs mt-1">{errors.pere_nom.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Prénom du père *
              </label>
              <input
                type="text"
                {...register('pere_prenom', { required: 'Ce champ est obligatoire' })}
                onChange={(e) => handleInputChange('pere_prenom', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
              {errors.pere_prenom && (
                <p className="text-red-500 text-xs mt-1">{errors.pere_prenom.message}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nom du père en arabe *
              </label>
              <input
                type="text"
                dir="rtl"
                {...register('pere_nom_ar', { required: 'هذا الحقل إلزامي' })}
                onChange={(e) => handleInputChange('pere_nom_ar', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
              {errors.pere_nom_ar && (
                <p className="text-red-500 text-xs mt-1">{errors.pere_nom_ar.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Prénom du père en arabe *
              </label>
              <input
                type="text"
                dir="rtl"
                {...register('pere_prenom_ar', { required: 'هذا الحقل إلزامي' })}
                onChange={(e) => handleInputChange('pere_prenom_ar', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
              {errors.pere_prenom_ar && (
                <p className="text-red-500 text-xs mt-1">{errors.pere_prenom_ar.message}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                CIN du père *
              </label>
              <input
                type="text"
                {...register('pere_cin', { required: 'Ce champ est obligatoire' })}
                onChange={(e) => handleInputChange('pere_cin', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
              {errors.pere_cin && (
                <p className="text-red-500 text-xs mt-1">{errors.pere_cin.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Date de naissance du père *
              </label>
              <input
                type="date"
                {...register('pere_date_naissance', { required: 'Ce champ est obligatoire' })}
                onChange={(e) => handleInputChange('pere_date_naissance', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
              {errors.pere_date_naissance && (
                <p className="text-red-500 text-xs mt-1">{errors.pere_date_naissance.message}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Lieu de naissance du père *
              </label>
              <input
                type="text"
                {...register('pere_lieu_naissance', { required: 'Ce champ est obligatoire' })}
                onChange={(e) => handleInputChange('pere_lieu_naissance', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
              {errors.pere_lieu_naissance && (
                <p className="text-red-500 text-xs mt-1">{errors.pere_lieu_naissance.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Statut de travail du père *
              </label>
              <select
                {...register('pere_statut_travail', { required: 'Ce champ est obligatoire' })}
                onChange={(e) => handleInputChange('pere_statut_travail', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="">Sélectionner...</option>
                <option value="fonctionnaire">Fonctionnaire</option>
                <option value="secteur_prive">Secteur privé</option>
                <option value="chomeur">Chômeur</option>
                <option value="retraite">Retraité</option>
                <option value="decede">Décédé</option>
                <option value="autre">Autre</option>
              </select>
              {errors.pere_statut_travail && (
                <p className="text-red-500 text-xs mt-1">{errors.pere_statut_travail.message}</p>
              )}
            </div>
          </div>

          {watchPereStatutTravail && !['chomeur', 'decede'].includes(watchPereStatutTravail) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Profession du père *
                </label>
                <input
                  type="text"
                  {...register('pere_profession', { 
                    required: watchPereStatutTravail !== 'chomeur' && watchPereStatutTravail !== 'decede' ? 'Ce champ est obligatoire' : false 
                  })}
                  onChange={(e) => handleInputChange('pere_profession', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                />
                {errors.pere_profession && (
                  <p className="text-red-500 text-xs mt-1">{errors.pere_profession.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Salaire du père (DH) *
                </label>
                <input
                  type="number"
                  step="0.01"
                  {...register('pere_salaire', { 
                    required: watchPereStatutTravail !== 'chomeur' && watchPereStatutTravail !== 'decede' ? 'Ce champ est obligatoire' : false 
                  })}
                  onChange={(e) => handleInputChange('pere_salaire', parseFloat(e.target.value))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                />
                {errors.pere_salaire && (
                  <p className="text-red-500 text-xs mt-1">{errors.pere_salaire.message}</p>
                )}
              </div>
            </div>
          )}

          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Téléphone du père *
            </label>
            <input
              type="tel"
              {...register('pere_tel', { required: 'Ce champ est obligatoire' })}
              onChange={(e) => handleInputChange('pere_tel', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            />
            {errors.pere_tel && (
              <p className="text-red-500 text-xs mt-1">{errors.pere_tel.message}</p>
            )}
          </div>
        </div>

        {/* Informations de la mère */}
        <div className="border border-gray-200 rounded-lg p-4">
          <h4 className="text-md font-medium text-gray-700 mb-4">Informations de la mère</h4>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nom de la mère *
              </label>
              <input
                type="text"
                {...register('mere_nom', { required: 'Ce champ est obligatoire' })}
                onChange={(e) => handleInputChange('mere_nom', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
              {errors.mere_nom && (
                <p className="text-red-500 text-xs mt-1">{errors.mere_nom.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Prénom de la mère *
              </label>
              <input
                type="text"
                {...register('mere_prenom', { required: 'Ce champ est obligatoire' })}
                onChange={(e) => handleInputChange('mere_prenom', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
              {errors.mere_prenom && (
                <p className="text-red-500 text-xs mt-1">{errors.mere_prenom.message}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nom de la mère en arabe *
              </label>
              <input
                type="text"
                dir="rtl"
                {...register('mere_nom_ar', { required: 'هذا الحقل إلزامي' })}
                onChange={(e) => handleInputChange('mere_nom_ar', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
              {errors.mere_nom_ar && (
                <p className="text-red-500 text-xs mt-1">{errors.mere_nom_ar.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Prénom de la mère en arabe *
              </label>
              <input
                type="text"
                dir="rtl"
                {...register('mere_prenom_ar', { required: 'هذا الحقل إلزامي' })}
                onChange={(e) => handleInputChange('mere_prenom_ar', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
              {errors.mere_prenom_ar && (
                <p className="text-red-500 text-xs mt-1">{errors.mere_prenom_ar.message}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                CIN de la mère *
              </label>
              <input
                type="text"
                {...register('mere_cin', { required: 'Ce champ est obligatoire' })}
                onChange={(e) => handleInputChange('mere_cin', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
              {errors.mere_cin && (
                <p className="text-red-500 text-xs mt-1">{errors.mere_cin.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Date de naissance de la mère *
              </label>
              <input
                type="date"
                {...register('mere_date_naissance', { required: 'Ce champ est obligatoire' })}
                onChange={(e) => handleInputChange('mere_date_naissance', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
              {errors.mere_date_naissance && (
                <p className="text-red-500 text-xs mt-1">{errors.mere_date_naissance.message}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Lieu de naissance de la mère *
              </label>
              <input
                type="text"
                {...register('mere_lieu_naissance', { required: 'Ce champ est obligatoire' })}
                onChange={(e) => handleInputChange('mere_lieu_naissance', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
              {errors.mere_lieu_naissance && (
                <p className="text-red-500 text-xs mt-1">{errors.mere_lieu_naissance.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Statut de travail de la mère *
              </label>
              <select
                {...register('mere_statut_travail', { required: 'Ce champ est obligatoire' })}
                onChange={(e) => handleInputChange('mere_statut_travail', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="">Sélectionner...</option>
                <option value="fonctionnaire">Fonctionnaire</option>
                <option value="secteur_prive">Secteur privé</option>
                <option value="femme_au_foyer">Femme au foyer</option>
                <option value="chomeur">Chômeuse</option>
                <option value="retraite">Retraitée</option>
                <option value="decede">Décédée</option>
                <option value="autre">Autre</option>
              </select>
              {errors.mere_statut_travail && (
                <p className="text-red-500 text-xs mt-1">{errors.mere_statut_travail.message}</p>
              )}
            </div>
          </div>

          {watchMereStatutTravail && !['femme_au_foyer', 'chomeur', 'decede'].includes(watchMereStatutTravail) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Profession de la mère *
                </label>
                <input
                  type="text"
                  {...register('mere_profession', { 
                    required: !['femme_au_foyer', 'chomeur', 'decede'].includes(watchMereStatutTravail) ? 'Ce champ est obligatoire' : false 
                  })}
                  onChange={(e) => handleInputChange('mere_profession', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                />
                {errors.mere_profession && (
                  <p className="text-red-500 text-xs mt-1">{errors.mere_profession.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Salaire de la mère (DH) *
                </label>
                <input
                  type="number"
                  step="0.01"
                  {...register('mere_salaire', { 
                    required: !['femme_au_foyer', 'chomeur', 'decede'].includes(watchMereStatutTravail) ? 'Ce champ est obligatoire' : false 
                  })}
                  onChange={(e) => handleInputChange('mere_salaire', parseFloat(e.target.value))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                />
                {errors.mere_salaire && (
                  <p className="text-red-500 text-xs mt-1">{errors.mere_salaire.message}</p>
                )}
              </div>
            </div>
          )}

          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Téléphone de la mère *
            </label>
            <input
              type="tel"
              {...register('mere_tel', { required: 'Ce champ est obligatoire' })}
              onChange={(e) => handleInputChange('mere_tel', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            />
            {errors.mere_tel && (
              <p className="text-red-500 text-xs mt-1">{errors.mere_tel.message}</p>
            )}
          </div>
        </div>

        {/* Informations famille */}
        <div className="border border-gray-200 rounded-lg p-4">
          <h4 className="text-md font-medium text-gray-700 mb-4">Informations sur la famille</h4>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nombre de frères *
              </label>
              <input
                type="number"
                min="0"
                {...register('nombre_freres', { required: 'Ce champ est obligatoire' })}
                onChange={(e) => handleInputChange('nombre_freres', parseInt(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
              {errors.nombre_freres && (
                <p className="text-red-500 text-xs mt-1">{errors.nombre_freres.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nombre de sœurs *
              </label>
              <input
                type="number"
                min="0"
                {...register('nombre_soeurs', { required: 'Ce champ est obligatoire' })}
                onChange={(e) => handleInputChange('nombre_soeurs', parseInt(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
              {errors.nombre_soeurs && (
                <p className="text-red-500 text-xs mt-1">{errors.nombre_soeurs.message}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nombre de frères qui étudient *
              </label>
              <input
                type="number"
                min="0"
                max={watchNombreFrères || 0}
                {...register('nombre_freres_etudient', { 
                  required: 'Ce champ est obligatoire',
                  max: {
                    value: watchNombreFrères || 0,
                    message: 'Ne peut pas dépasser le nombre total de frères'
                  }
                })}
                onChange={(e) => handleInputChange('nombre_freres_etudient', parseInt(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
              {errors.nombre_freres_etudient && (
                <p className="text-red-500 text-xs mt-1">{errors.nombre_freres_etudient.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nombre de sœurs qui étudient *
              </label>
              <input
                type="number"
                min="0"
                max={watchNombreSœurs || 0}
                {...register('nombre_soeurs_etudient', { 
                  required: 'Ce champ est obligatoire',
                  max: {
                    value: watchNombreSœurs || 0,
                    message: 'Ne peut pas dépasser le nombre total de sœurs'
                  }
                })}
                onChange={(e) => handleInputChange('nombre_soeurs_etudient', parseInt(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
              {errors.nombre_soeurs_etudient && (
                <p className="text-red-500 text-xs mt-1">{errors.nombre_soeurs_etudient.message}</p>
              )}
            </div>
          </div>
        </div>

        {/* Documents optionnels */}
        <div>
          <h4 className="text-md font-medium text-gray-700 mb-4">Documents (optionnels)</h4>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Type de document
              </label>
              <select
                value={selectedFileType}
                onChange={(e) => setSelectedFileType(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="">Sélectionner un document...</option>
                {availableFileOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Fichier
              </label>
              <input
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={handleFileChange}
                disabled={!selectedFileType}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          {/* Fichiers ajoutés */}
          {files.length > 0 && (
            <div className="space-y-2">
              <h5 className="text-sm font-medium text-gray-700">Documents ajoutés :</h5>
              {files.map((fileUpload, index) => (
                <div key={index} className="flex items-center justify-between bg-gray-50 p-2 rounded">
                  <span className="text-sm">
                    {fileOptions.find(opt => opt.value === fileUpload.type)?.label}: {fileUpload.file.name}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeFile(fileUpload.type)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Boutons de navigation */}
        <div className="flex justify-between">
          <button
            type="button"
            onClick={onPrevious}
            className="px-6 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 transition-colors"
          >
            Précédent
          </button>
          
          <button
            type="submit"
            disabled={isLoading}
            className="px-6 py-2 bg-primary text-white rounded-md hover:bg-primary-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isLoading ? 'Enregistrement...' : 'Suivant'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ParentInfoStep;
