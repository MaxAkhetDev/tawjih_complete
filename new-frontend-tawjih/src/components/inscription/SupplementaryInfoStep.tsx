import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { X } from 'lucide-react';
import { createSupplementaryInfo, setSupplementaryInfo } from '../../store/slices/inscriptionSlice';
import { SupplementaryFormInfo, FormStepProps, FileUpload } from '../../models/Etudiant';
import { RootState, AppDispatch } from '../../store';

interface SupplementaryInfoStepProps extends FormStepProps {
  data: SupplementaryFormInfo;
}

const SupplementaryInfoStep: React.FC<SupplementaryInfoStepProps> = ({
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
  } = useForm<SupplementaryFormInfo>({
    defaultValues: data
  });

  useEffect(() => {
    reset(data);
  }, [data, reset]);

  const handleInputChange = (field: keyof SupplementaryFormInfo, value: any) => {
    const updatedData = { ...data, [field]: value };
    onDataChange(updatedData);
    dispatch(setSupplementaryInfo(updatedData));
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

  const onSubmit = async (formData: SupplementaryFormInfo) => {
    try {
      const dataToSend = new FormData();
      
      // Ajouter l'ID de l'étudiant
      if (etudiantId) {
        dataToSend.append('etudiant_id', etudiantId.toString());
      }

      // Ajouter les données du formulaire
      Object.keys(formData).forEach(key => {
        const value = formData[key as keyof SupplementaryFormInfo];
        if (value !== null && value !== undefined) {
          dataToSend.append(key, value.toString());
        }
      });

      // Ajouter les fichiers
      files.forEach(fileUpload => {
        dataToSend.append(fileUpload.type, fileUpload.file);
      });

      const result = await dispatch(createSupplementaryInfo(dataToSend as any)).unwrap();
      
      if (result) {
        onNext();
      }
    } catch (error) {
      console.error('Erreur lors de l\'enregistrement:', error);
    }
  };

  const fileOptions = [
    { value: 'certificat_medical', label: 'Certificat médical' },
    { value: 'attestation_logement', label: 'Attestation de logement' },
    { value: 'acte_naissance', label: 'Acte de naissance' },
    { value: 'certificat_scolarite', label: 'Certificat de scolarité' },
    { value: 'autre_document', label: 'Autre document' }
  ];

  const availableFileOptions = fileOptions.filter(
    opt => !files.some(file => file.type === opt.value)
  );

  const isLoading = stepLoading[4] || false;

  return (
    <div className="bg-white p-6 rounded-lg border border-gray-200">
      <h3 className="text-lg font-semibold mb-6">Informations complémentaires</h3>
      
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Situation particulière */}
        <div className="border border-gray-200 rounded-lg p-4">
          <h4 className="text-md font-medium text-gray-700 mb-4">Situation particulière</h4>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  {...register('handicap')}
                  onChange={(e) => handleInputChange('handicap', e.target.checked)}
                  className="rounded border-gray-300 text-primary focus:border-primary focus:ring focus:ring-primary focus:ring-opacity-50"
                />
                <span className="text-sm font-medium text-gray-700">Situation de handicap</span>
              </label>
            </div>

            <div>
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  {...register('boursier')}
                  onChange={(e) => handleInputChange('boursier', e.target.checked)}
                  className="rounded border-gray-300 text-primary focus:border-primary focus:ring focus:ring-primary focus:ring-opacity-50"
                />
                <span className="text-sm font-medium text-gray-700">Bénéficiaire d'une bourse</span>
              </label>
            </div>
          </div>

          {watch('handicap') && (
            <div className="mt-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Type de handicap
              </label>
              <input
                type="text"
                {...register('type_handicap')}
                onChange={(e) => handleInputChange('type_handicap', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Précisez le type de handicap"
              />
            </div>
          )}

          {watch('boursier') && (
            <div className="mt-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Type de bourse
              </label>
              <select
                {...register('type_bourse')}
                onChange={(e) => handleInputChange('type_bourse', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="">Sélectionner...</option>
                <option value="excellence">Bourse d'excellence</option>
                <option value="merite">Bourse de mérite</option>
                <option value="sociale">Bourse sociale</option>
                <option value="autre">Autre</option>
              </select>
            </div>
          )}
        </div>

        {/* Sport et activités */}
        <div className="border border-gray-200 rounded-lg p-4">
          <h4 className="text-md font-medium text-gray-700 mb-4">Sport et activités</h4>
          
          <div className="space-y-4">
            <div>
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  {...register('pratique_sport')}
                  onChange={(e) => handleInputChange('pratique_sport', e.target.checked)}
                  className="rounded border-gray-300 text-primary focus:border-primary focus:ring focus:ring-primary focus:ring-opacity-50"
                />
                <span className="text-sm font-medium text-gray-700">Pratique sportive</span>
              </label>
            </div>

            {watch('pratique_sport') && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Type de sport
                  </label>
                  <input
                    type="text"
                    {...register('type_sport')}
                    onChange={(e) => handleInputChange('type_sport', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Football, Basketball, etc."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Niveau
                  </label>
                  <select
                    {...register('niveau_sport')}
                    onChange={(e) => handleInputChange('niveau_sport', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="">Sélectionner...</option>
                    <option value="debutant">Débutant</option>
                    <option value="amateur">Amateur</option>
                    <option value="confirme">Confirmé</option>
                    <option value="competition">Compétition</option>
                    <option value="professionnel">Professionnel</option>
                  </select>
                </div>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Activités extrascolaires
              </label>
              <textarea
                {...register('activites_extrascolaires')}
                onChange={(e) => handleInputChange('activites_extrascolaires', e.target.value)}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Décrivez vos activités extrascolaires (musique, théâtre, bénévolat, etc.)"
              />
            </div>
          </div>
        </div>

        {/* Logement */}
        <div className="border border-gray-200 rounded-lg p-4">
          <h4 className="text-md font-medium text-gray-700 mb-4">Logement</h4>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Type de logement souhaité *
              </label>
              <select
                {...register('type_logement', { required: 'Ce champ est obligatoire' })}
                onChange={(e) => handleInputChange('type_logement', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="">Sélectionner...</option>
                <option value="campus">Résidence universitaire (campus)</option>
                <option value="familial">Logement familial</option>
                <option value="prive">Logement privé</option>
                <option value="colocation">Colocation</option>
                <option value="autre">Autre</option>
              </select>
              {errors.type_logement && (
                <p className="text-red-500 text-xs mt-1">{errors.type_logement.message}</p>
              )}
            </div>

            <div>
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  {...register('besoin_transport')}
                  onChange={(e) => handleInputChange('besoin_transport', e.target.checked)}
                  className="rounded border-gray-300 text-primary focus:border-primary focus:ring focus:ring-primary focus:ring-opacity-50"
                />
                <span className="text-sm font-medium text-gray-700">Besoin de transport</span>
              </label>
            </div>

            {watch('besoin_transport') && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Type de transport
                </label>
                <select
                  {...register('type_transport')}
                  onChange={(e) => handleInputChange('type_transport', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="">Sélectionner...</option>
                  <option value="bus_universitaire">Bus universitaire</option>
                  <option value="transport_public">Transport public</option>
                  <option value="personnel">Transport personnel</option>
                  <option value="covoiturage">Covoiturage</option>
                </select>
              </div>
            )}
          </div>
        </div>

        {/* Projet professionnel */}
        <div className="border border-gray-200 rounded-lg p-4">
          <h4 className="text-md font-medium text-gray-700 mb-4">Projet professionnel</h4>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Motivation pour cette formation *
              </label>
              <textarea
                {...register('motivation', { required: 'Ce champ est obligatoire' })}
                onChange={(e) => handleInputChange('motivation', e.target.value)}
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Expliquez votre motivation pour cette formation..."
              />
              {errors.motivation && (
                <p className="text-red-500 text-xs mt-1">{errors.motivation.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Projet professionnel
              </label>
              <textarea
                {...register('projet_professionnel')}
                onChange={(e) => handleInputChange('projet_professionnel', e.target.value)}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Décrivez votre projet professionnel..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Secteur d'activité visé
              </label>
              <input
                type="text"
                {...register('secteur_activite')}
                onChange={(e) => handleInputChange('secteur_activite', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Informatique, Santé, Enseignement, etc."
              />
            </div>
          </div>
        </div>

        {/* Documents complémentaires */}
        <div>
          <h4 className="text-md font-medium text-gray-700 mb-4">Documents complémentaires</h4>
          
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

        {/* Commentaires additionnels */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Commentaires ou informations additionnelles
          </label>
          <textarea
            {...register('commentaires')}
            onChange={(e) => handleInputChange('commentaires', e.target.value)}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Toute information que vous jugez utile pour votre candidature..."
          />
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

export default SupplementaryInfoStep;
