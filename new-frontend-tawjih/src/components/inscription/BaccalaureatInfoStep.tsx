import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { X } from 'lucide-react';
import { createBaccalaureatInfo, setBaccalaureatInfo } from '../../store/slices/inscriptionSlice';
import { BaccalaureatFormInfo, FormStepProps, FileUpload } from '../../models/Etudiant';
import { RootState, AppDispatch } from '../../store';

interface BaccalaureatInfoStepProps extends FormStepProps {
  data: BaccalaureatFormInfo;
}

const BaccalaureatInfoStep: React.FC<BaccalaureatInfoStepProps> = ({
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
  } = useForm<BaccalaureatFormInfo>({
    defaultValues: data
  });

  useEffect(() => {
    reset(data);
  }, [data, reset]);

  const handleInputChange = (field: keyof BaccalaureatFormInfo, value: any) => {
    const updatedData = { ...data, [field]: value };
    onDataChange(updatedData);
    dispatch(setBaccalaureatInfo(updatedData));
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

  const onSubmit = async (formData: BaccalaureatFormInfo) => {
    try {
      const dataToSend = new FormData();
      
      // Ajouter l'ID de l'étudiant
      if (etudiantId) {
        dataToSend.append('etudiant_id', etudiantId.toString());
      }

      // Ajouter les données du formulaire
      Object.keys(formData).forEach(key => {
        const value = formData[key as keyof BaccalaureatFormInfo];
        if (value !== null && value !== undefined) {
          dataToSend.append(key, value.toString());
        }
      });

      // Ajouter les fichiers
      files.forEach(fileUpload => {
        dataToSend.append(fileUpload.type, fileUpload.file);
      });

      const result = await dispatch(createBaccalaureatInfo(dataToSend as any)).unwrap();
      
      if (result) {
        onNext();
      }
    } catch (error) {
      console.error('Erreur lors de l\'enregistrement:', error);
    }
  };

  const fileOptions = [
    { value: 'releve_notes_bac', label: 'Relevé de notes du Baccalauréat' },
    { value: 'diplome_bac', label: 'Diplôme du Baccalauréat' },
    { value: 'attestation_reussite_bac', label: 'Attestation de réussite au Baccalauréat' }
  ];

  const availableFileOptions = fileOptions.filter(
    opt => !files.some(file => file.type === opt.value)
  );

  const isLoading = stepLoading[3] || false;

  return (
    <div className="bg-white p-6 rounded-lg border border-gray-200">
      <h3 className="text-lg font-semibold mb-6">Informations du Baccalauréat</h3>
      
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Informations générales du Baccalauréat */}
        <div className="border border-gray-200 rounded-lg p-4">
          <h4 className="text-md font-medium text-gray-700 mb-4">Informations générales</h4>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Série du Baccalauréat *
              </label>
              <select
                {...register('serie_bac', { required: 'Ce champ est obligatoire' })}
                onChange={(e) => handleInputChange('serie_bac', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="">Sélectionner...</option>
                <option value="sciences_maths">Sciences Mathématiques</option>
                <option value="sciences_physiques">Sciences Physiques</option>
                <option value="sciences_vie_terre">Sciences de la Vie et de la Terre</option>
                <option value="sciences_economiques">Sciences Économiques</option>
                <option value="lettres_modernes">Lettres Modernes</option>
                <option value="lettres_originales">Lettres Originales</option>
                <option value="sciences_humaines">Sciences Humaines</option>
                <option value="arts_appliques">Arts Appliqués</option>
                <option value="technique">Technique</option>
                <option value="autre">Autre</option>
              </select>
              {errors.serie_bac && (
                <p className="text-red-500 text-xs mt-1">{errors.serie_bac.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Année d'obtention *
              </label>
              <input
                type="number"
                min="1990"
                max={new Date().getFullYear()}
                {...register('annee_bac', { 
                  required: 'Ce champ est obligatoire',
                  min: { value: 1990, message: 'L\'année doit être supérieure à 1990' },
                  max: { value: new Date().getFullYear(), message: `L'année ne peut pas dépasser ${new Date().getFullYear()}` }
                })}
                onChange={(e) => handleInputChange('annee_bac', parseInt(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
              {errors.annee_bac && (
                <p className="text-red-500 text-xs mt-1">{errors.annee_bac.message}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Mention *
              </label>
              <select
                {...register('mention_bac', { required: 'Ce champ est obligatoire' })}
                onChange={(e) => handleInputChange('mention_bac', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="">Sélectionner...</option>
                <option value="passable">Passable</option>
                <option value="assez_bien">Assez Bien</option>
                <option value="bien">Bien</option>
                <option value="tres_bien">Très Bien</option>
                <option value="excellent">Excellent</option>
              </select>
              {errors.mention_bac && (
                <p className="text-red-500 text-xs mt-1">{errors.mention_bac.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Moyenne générale *
              </label>
              <input
                type="number"
                step="0.01"
                min="10"
                max="20"
                {...register('moyenne_bac', { 
                  required: 'Ce champ est obligatoire',
                  min: { value: 10, message: 'La moyenne doit être d\'au moins 10' },
                  max: { value: 20, message: 'La moyenne ne peut pas dépasser 20' }
                })}
                onChange={(e) => handleInputChange('moyenne_bac', parseFloat(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
              {errors.moyenne_bac && (
                <p className="text-red-500 text-xs mt-1">{errors.moyenne_bac.message}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Établissement d'obtention *
              </label>
              <input
                type="text"
                {...register('etablissement_bac', { required: 'Ce champ est obligatoire' })}
                onChange={(e) => handleInputChange('etablissement_bac', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
              {errors.etablissement_bac && (
                <p className="text-red-500 text-xs mt-1">{errors.etablissement_bac.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Ville d'obtention *
              </label>
              <input
                type="text"
                {...register('ville_bac', { required: 'Ce champ est obligatoire' })}
                onChange={(e) => handleInputChange('ville_bac', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
              {errors.ville_bac && (
                <p className="text-red-500 text-xs mt-1">{errors.ville_bac.message}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Province d'obtention *
              </label>
              <input
                type="text"
                {...register('province_bac', { required: 'Ce champ est obligatoire' })}
                onChange={(e) => handleInputChange('province_bac', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
              {errors.province_bac && (
                <p className="text-red-500 text-xs mt-1">{errors.province_bac.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Numéro d'inscription au Bac
              </label>
              <input
                type="text"
                {...register('numero_inscription_bac')}
                onChange={(e) => handleInputChange('numero_inscription_bac', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>
        </div>

        {/* Notes par matière (optionnel) */}
        <div className="border border-gray-200 rounded-lg p-4">
          <h4 className="text-md font-medium text-gray-700 mb-4">Notes par matière (optionnel)</h4>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Mathématiques
              </label>
              <input
                type="number"
                step="0.01"
                min="0"
                max="20"
                {...register('note_maths')}
                onChange={(e) => handleInputChange('note_maths', e.target.value ? parseFloat(e.target.value) : null)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Physique-Chimie
              </label>
              <input
                type="number"
                step="0.01"
                min="0"
                max="20"
                {...register('note_physique')}
                onChange={(e) => handleInputChange('note_physique', e.target.value ? parseFloat(e.target.value) : null)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                SVT
              </label>
              <input
                type="number"
                step="0.01"
                min="0"
                max="20"
                {...register('note_svt')}
                onChange={(e) => handleInputChange('note_svt', e.target.value ? parseFloat(e.target.value) : null)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Français
              </label>
              <input
                type="number"
                step="0.01"
                min="0"
                max="20"
                {...register('note_francais')}
                onChange={(e) => handleInputChange('note_francais', e.target.value ? parseFloat(e.target.value) : null)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Arabe
              </label>
              <input
                type="number"
                step="0.01"
                min="0"
                max="20"
                {...register('note_arabe')}
                onChange={(e) => handleInputChange('note_arabe', e.target.value ? parseFloat(e.target.value) : null)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Anglais
              </label>
              <input
                type="number"
                step="0.01"
                min="0"
                max="20"
                {...register('note_anglais')}
                onChange={(e) => handleInputChange('note_anglais', e.target.value ? parseFloat(e.target.value) : null)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Philosophie
              </label>
              <input
                type="number"
                step="0.01"
                min="0"
                max="20"
                {...register('note_philosophie')}
                onChange={(e) => handleInputChange('note_philosophie', e.target.value ? parseFloat(e.target.value) : null)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Histoire-Géographie
              </label>
              <input
                type="number"
                step="0.01"
                min="0"
                max="20"
                {...register('note_histoire_geo')}
                onChange={(e) => handleInputChange('note_histoire_geo', e.target.value ? parseFloat(e.target.value) : null)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Éducation Islamique
              </label>
              <input
                type="number"
                step="0.01"
                min="0"
                max="20"
                {...register('note_education_islamique')}
                onChange={(e) => handleInputChange('note_education_islamique', e.target.value ? parseFloat(e.target.value) : null)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>
        </div>

        {/* Documents */}
        <div>
          <h4 className="text-md font-medium text-gray-700 mb-4">Documents du Baccalauréat</h4>
          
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

export default BaccalaureatInfoStep;
