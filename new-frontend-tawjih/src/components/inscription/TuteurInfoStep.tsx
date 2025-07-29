import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { X } from 'lucide-react';
import { createTuteurInfo, setTuteurInfo } from '../../store/slices/inscriptionSlice';
import { TuteurInfo, FormStepProps, FileUpload } from '../../models/Etudiant';
import { RootState, AppDispatch } from '../../store';

interface TuteurInfoStepProps extends FormStepProps {
  data: TuteurInfo;
}

const TuteurInfoStep: React.FC<TuteurInfoStepProps> = ({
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
  } = useForm<TuteurInfo>({
    defaultValues: data
  });

  useEffect(() => {
    reset(data);
  }, [data, reset]);

  const handleInputChange = (field: keyof TuteurInfo, value: any) => {
    const updatedData = { ...data, [field]: value };
    onDataChange(updatedData);
    dispatch(setTuteurInfo(updatedData));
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

  const onSubmit = async (formData: TuteurInfo) => {
    try {
      const dataToSend = new FormData();
      
      // Ajouter l'ID de l'étudiant
      if (etudiantId) {
        dataToSend.append('etudiant_id', etudiantId.toString());
      }

      // Ajouter les données du formulaire
      Object.keys(formData).forEach(key => {
        const value = formData[key as keyof TuteurInfo];
        if (value !== null && value !== undefined) {
          dataToSend.append(key, value.toString());
        }
      });

      // Ajouter les fichiers
      files.forEach(fileUpload => {
        dataToSend.append(fileUpload.type, fileUpload.file);
      });

      const result = await dispatch(createTuteurInfo(dataToSend as any)).unwrap();
      
      if (result) {
        onNext();
      }
    } catch (error) {
      console.error('Erreur lors de l\'enregistrement:', error);
    }
  };

  const fileOptions = [
    { value: 'certificat_travail_tuteur', label: 'Certificat de travail du tuteur' },
    { value: 'cin_tuteur', label: 'CIN du tuteur' }
  ];

  const availableFileOptions = fileOptions.filter(
    opt => !files.some(file => file.type === opt.value)
  );

  const isLoading = stepLoading[2] || false;

  return (
    <div className="bg-white p-6 rounded-lg border border-gray-200">
      <h3 className="text-lg font-semibold mb-6">Informations du tuteur</h3>
      
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Informations du tuteur */}
        <div className="border border-gray-200 rounded-lg p-4">
          <h4 className="text-md font-medium text-gray-700 mb-4">Informations personnelles du tuteur</h4>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nom du tuteur *
              </label>
              <input
                type="text"
                {...register('tuteur_nom', { required: 'Ce champ est obligatoire' })}
                onChange={(e) => handleInputChange('tuteur_nom', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
              {errors.tuteur_nom && (
                <p className="text-red-500 text-xs mt-1">{errors.tuteur_nom.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Prénom du tuteur *
              </label>
              <input
                type="text"
                {...register('tuteur_prenom', { required: 'Ce champ est obligatoire' })}
                onChange={(e) => handleInputChange('tuteur_prenom', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
              {errors.tuteur_prenom && (
                <p className="text-red-500 text-xs mt-1">{errors.tuteur_prenom.message}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nom du tuteur en arabe *
              </label>
              <input
                type="text"
                dir="rtl"
                {...register('tuteur_nom_ar', { required: 'هذا الحقل إلزامي' })}
                onChange={(e) => handleInputChange('tuteur_nom_ar', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
              {errors.tuteur_nom_ar && (
                <p className="text-red-500 text-xs mt-1">{errors.tuteur_nom_ar.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Prénom du tuteur en arabe *
              </label>
              <input
                type="text"
                dir="rtl"
                {...register('tuteur_prenom_ar', { required: 'هذا الحقل إلزامي' })}
                onChange={(e) => handleInputChange('tuteur_prenom_ar', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
              {errors.tuteur_prenom_ar && (
                <p className="text-red-500 text-xs mt-1">{errors.tuteur_prenom_ar.message}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                CIN du tuteur *
              </label>
              <input
                type="text"
                {...register('tuteur_cin', { required: 'Ce champ est obligatoire' })}
                onChange={(e) => handleInputChange('tuteur_cin', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
              {errors.tuteur_cin && (
                <p className="text-red-500 text-xs mt-1">{errors.tuteur_cin.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Date de naissance du tuteur *
              </label>
              <input
                type="date"
                {...register('tuteur_date_naissance', { required: 'Ce champ est obligatoire' })}
                onChange={(e) => handleInputChange('tuteur_date_naissance', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
              {errors.tuteur_date_naissance && (
                <p className="text-red-500 text-xs mt-1">{errors.tuteur_date_naissance.message}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Relation avec l'étudiant *
              </label>
              <select
                {...register('tuteur_relation', { required: 'Ce champ est obligatoire' })}
                onChange={(e) => handleInputChange('tuteur_relation', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="">Sélectionner...</option>
                <option value="oncle">Oncle</option>
                <option value="tante">Tante</option>
                <option value="grand_pere">Grand-père</option>
                <option value="grand_mere">Grand-mère</option>
                <option value="frere">Frère</option>
                <option value="soeur">Sœur</option>
                <option value="autre">Autre</option>
              </select>
              {errors.tuteur_relation && (
                <p className="text-red-500 text-xs mt-1">{errors.tuteur_relation.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Téléphone du tuteur *
              </label>
              <input
                type="tel"
                {...register('tuteur_tel', { required: 'Ce champ est obligatoire' })}
                onChange={(e) => handleInputChange('tuteur_tel', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
              {errors.tuteur_tel && (
                <p className="text-red-500 text-xs mt-1">{errors.tuteur_tel.message}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email du tuteur
              </label>
              <input
                type="email"
                {...register('tuteur_email')}
                onChange={(e) => handleInputChange('tuteur_email', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
              {errors.tuteur_email && (
                <p className="text-red-500 text-xs mt-1">{errors.tuteur_email.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Profession du tuteur *
              </label>
              <input
                type="text"
                {...register('tuteur_profession', { required: 'Ce champ est obligatoire' })}
                onChange={(e) => handleInputChange('tuteur_profession', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
              {errors.tuteur_profession && (
                <p className="text-red-500 text-xs mt-1">{errors.tuteur_profession.message}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Profession du tuteur en arabe *
              </label>
              <input
                type="text"
                dir="rtl"
                {...register('tuteur_profession_ar', { required: 'هذا الحقل إلزامي' })}
                onChange={(e) => handleInputChange('tuteur_profession_ar', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
              {errors.tuteur_profession_ar && (
                <p className="text-red-500 text-xs mt-1">{errors.tuteur_profession_ar.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Lieu de travail *
              </label>
              <input
                type="text"
                {...register('tuteur_lieu_travail', { required: 'Ce champ est obligatoire' })}
                onChange={(e) => handleInputChange('tuteur_lieu_travail', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
              {errors.tuteur_lieu_travail && (
                <p className="text-red-500 text-xs mt-1">{errors.tuteur_lieu_travail.message}</p>
              )}
            </div>
          </div>

          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Lieu de travail en arabe *
            </label>
            <input
              type="text"
              dir="rtl"
              {...register('tuteur_lieu_travail_ar', { required: 'هذا الحقل إلزامي' })}
              onChange={(e) => handleInputChange('tuteur_lieu_travail_ar', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            />
            {errors.tuteur_lieu_travail_ar && (
              <p className="text-red-500 text-xs mt-1">{errors.tuteur_lieu_travail_ar.message}</p>
            )}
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

export default TuteurInfoStep;
