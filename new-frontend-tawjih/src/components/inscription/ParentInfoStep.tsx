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
  // Champs vivant
  const [pereVivant, setPereVivant] = useState(true);
  const [mereVivant, setMereVivant] = useState(true);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    reset
  } = useForm<ParentInfo>({
    defaultValues: {
      ...data,
      pere_vivant: data.pere_vivant ?? true,
      mere_vivant: data.mere_vivant ?? true,
      profession_pere: data.profession_pere ?? '',
      profession_mere: data.profession_mere ?? '',
      lieu_travail_pere: data.lieu_travail_pere ?? '',
      lieu_travail_mere: data.lieu_travail_mere ?? '',
    }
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
    if (field === 'pere_vivant') {
      setPereVivant(value);
      updatedData.pere_statut_travail = value ? updatedData.pere_statut_travail : 'decede';
    }
    if (field === 'mere_vivant') {
      setMereVivant(value);
      updatedData.mere_statut_travail = value ? updatedData.mere_statut_travail : 'decede';
    }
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
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nom du père *</label>
                  <input type="text" {...register('nom_pere', { required: 'Ce champ est obligatoire' })} onChange={(e) => handleInputChange('nom_pere', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary" />
                  {errors.nom_pere && (<p className="text-red-500 text-xs mt-1">{errors.nom_pere.message}</p>)}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">الإسم العائلي *</label>
                  <input type="text" dir="rtl" {...register('nom_ar_pere', { required: 'هذا الحقل إلزامي' })} onChange={(e) => handleInputChange('nom_ar_pere', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary" />
                  {errors.nom_ar_pere && (<p className="text-red-500 text-xs mt-1">{errors.nom_ar_pere.message}</p>)}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Prénom du père *</label>
                  <input type="text" {...register('prenom_pere', { required: 'Ce champ est obligatoire' })} onChange={(e) => handleInputChange('prenom_pere', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary" />
                  {errors.prenom_pere && (<p className="text-red-500 text-xs mt-1">{errors.prenom_pere.message}</p>)}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">الإسم الشخصي *</label>
                  <input type="text" dir="rtl" {...register('prenom_ar_pere', { required: 'هذا الحقل إلزامي' })} onChange={(e) => handleInputChange('prenom_ar_pere', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary" />
                  {errors.prenom_ar_pere && (<p className="text-red-500 text-xs mt-1">{errors.prenom_ar_pere.message}</p>)}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Profession *</label>
                  <input type="text" {...register('profession_pere', { required: 'Ce champ est obligatoire' })} onChange={(e) => handleInputChange('profession_pere', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary" />
                  {errors.profession_pere && (<p className="text-red-500 text-xs mt-1">{errors.profession_pere.message}</p>)}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Lieu de travail *</label>
                  <input type="text" {...register('lieu_travail_pere', { required: 'Ce champ est obligatoire' })} onChange={(e) => handleInputChange('lieu_travail_pere', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary" />
                  {errors.lieu_travail_pere && (<p className="text-red-500 text-xs mt-1">{errors.lieu_travail_pere.message}</p>)}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Date de naissance *</label>
                  <input type="date" {...register('date_naiss_pere', { required: 'Ce champ est obligatoire' })} onChange={(e) => handleInputChange('date_naiss_pere', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary" />
                  {errors.date_naiss_pere && (<p className="text-red-500 text-xs mt-1">{errors.date_naiss_pere.message}</p>)}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">CIN *</label>
                  <input type="text" {...register('cin_pere', { required: 'Ce champ est obligatoire' })} onChange={(e) => handleInputChange('cin_pere', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary" />
                  {errors.cin_pere && (<p className="text-red-500 text-xs mt-1">{errors.cin_pere.message}</p>)}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Téléphone *</label>
                  <input type="number" {...register('tel_pere', { required: 'Ce champ est obligatoire' })} onChange={(e) => handleInputChange('tel_pere', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary" />
                  {errors.tel_pere && (<p className="text-red-500 text-xs mt-1">{errors.tel_pere.message}</p>)}
                </div>
                <div>
                  <label className="form-label">Vivant</label>
                  <ul className="flex flex-wrap gap-2">
                    <li>
                      <input type="radio" name="pere_vivant" checked={pereVivant === true} onChange={() => handleInputChange('pere_vivant', true)} /> Oui
                    </li>
                    <li>
                      <input type="radio" name="pere_vivant" checked={pereVivant === false} onChange={() => handleInputChange('pere_vivant', false)} /> Non
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            {/* ...existing code... */}

        {/* Informations de la mère */}
        <div className="border border-gray-200 rounded-lg p-4">
          <h4 className="text-md font-medium text-gray-700 mb-4">Informations de la mère</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Nom de la mère *</label>
              <input type="text" {...register('nom_mere', { required: 'Ce champ est obligatoire' })} onChange={(e) => handleInputChange('nom_mere', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary" />
              {errors.nom_mere && (<p className="text-red-500 text-xs mt-1">{errors.nom_mere.message}</p>)}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">الإسم العائلي *</label>
              <input type="text" dir="rtl" {...register('nom_ar_mere', { required: 'هذا الحقل إلزامي' })} onChange={(e) => handleInputChange('nom_ar_mere', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary" />
              {errors.nom_ar_mere && (<p className="text-red-500 text-xs mt-1">{errors.nom_ar_mere.message}</p>)}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Prénom de la mère *</label>
              <input type="text" {...register('prenom_mere', { required: 'Ce champ est obligatoire' })} onChange={(e) => handleInputChange('prenom_mere', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary" />
              {errors.prenom_mere && (<p className="text-red-500 text-xs mt-1">{errors.prenom_mere.message}</p>)}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">الإسم الشخصي *</label>
              <input type="text" dir="rtl" {...register('prenom_ar_mere', { required: 'هذا الحقل إلزامي' })} onChange={(e) => handleInputChange('prenom_ar_mere', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary" />
              {errors.prenom_ar_mere && (<p className="text-red-500 text-xs mt-1">{errors.prenom_ar_mere.message}</p>)}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Profession *</label>
              <input type="text" {...register('profession_mere', { required: 'Ce champ est obligatoire' })} onChange={(e) => handleInputChange('profession_mere', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary" />
              {errors.profession_mere && (<p className="text-red-500 text-xs mt-1">{errors.profession_mere.message}</p>)}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Lieu de travail *</label>
              <input type="text" {...register('lieu_travail_mere', { required: 'Ce champ est obligatoire' })} onChange={(e) => handleInputChange('lieu_travail_mere', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary" />
              {errors.lieu_travail_mere && (<p className="text-red-500 text-xs mt-1">{errors.lieu_travail_mere.message}</p>)}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Date de naissance *</label>
              <input type="date" {...register('date_naiss_mere', { required: 'Ce champ est obligatoire' })} onChange={(e) => handleInputChange('date_naiss_mere', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary" />
              {errors.date_naiss_mere && (<p className="text-red-500 text-xs mt-1">{errors.date_naiss_mere.message}</p>)}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">CIN *</label>
              <input type="text" {...register('cin_mere', { required: 'Ce champ est obligatoire' })} onChange={(e) => handleInputChange('cin_mere', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary" />
              {errors.cin_mere && (<p className="text-red-500 text-xs mt-1">{errors.cin_mere.message}</p>)}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Téléphone *</label>
              <input type="number" {...register('tel_mere', { required: 'Ce champ est obligatoire' })} onChange={(e) => handleInputChange('tel_mere', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary" />
              {errors.tel_mere && (<p className="text-red-500 text-xs mt-1">{errors.tel_mere.message}</p>)}
            </div>
            <div>
              <label className="form-label">Vivant</label>
              <ul className="flex flex-wrap gap-2">
                <li>
                  <input type="radio" name="mere_vivant" checked={mereVivant === true} onChange={() => handleInputChange('mere_vivant', true)} /> Oui
                </li>
                <li>
                  <input type="radio" name="mere_vivant" checked={mereVivant === false} onChange={() => handleInputChange('mere_vivant', false)} /> Non
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* ...section famille supprimée... */}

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
