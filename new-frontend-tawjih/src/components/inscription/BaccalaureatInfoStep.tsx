import React, { useState, useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { X } from 'lucide-react';
import { createBaccalaureatInfo } from '../../store/slices/inscriptionSlice';
import { BaccalaureatFormInfo, FormStepProps, FileUpload } from '../../models/Etudiant';
import { RootState, AppDispatch } from '../../store/store';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

interface BaccalaureatInfoStepProps extends FormStepProps {
  data: BaccalaureatFormInfo;
}

const BaccalaureatInfoStep: React.FC<BaccalaureatInfoStepProps> = ({
  data,
  onNext,
  onPrevious
}) => {
  const { t } = useTranslation();
  const dispatch = useDispatch<AppDispatch>();
  const { etudiantId, stepLoading } = useSelector((state: RootState) => state.inscription);

  const [files, setFiles] = useState<FileUpload[]>([]);
  const [selectedFileType, setSelectedFileType] = useState('');


  // Default values for react-hook-form
  const defaultValues: BaccalaureatFormInfo = {
    annee_1bac: typeof data?.annee_1bac === 'number' ? data.annee_1bac : (data?.annee_1bac ? Number(data.annee_1bac) : null),
    annee_2bac: typeof data?.annee_2bac === 'number' ? data.annee_2bac : (data?.annee_2bac ? Number(data.annee_2bac) : null),
    filiere_1bac: data?.filiere_1bac ?? '',
    filiere_2bac: data?.filiere_2bac ?? '',
    etab_nom_1bac: data?.etab_nom_1bac ?? '',
    etab_nom_2bac: data?.etab_nom_2bac ?? '',
    etab_adresse: data?.etab_adresse ?? '',
    etab_type: data?.etab_type ?? '',
    option: data?.option ?? '',
    bac_type: data?.bac_type ?? '',
    moy_regional: typeof data?.moy_regional === 'number' ? data.moy_regional : (data?.moy_regional ? Number(data.moy_regional) : null),
    moy_general_cc_1bac: typeof data?.moy_general_cc_1bac === 'number' ? data.moy_general_cc_1bac : (data?.moy_general_cc_1bac ? Number(data.moy_general_cc_1bac) : null),
    moy_cc_s1_2bac: typeof data?.moy_cc_s1_2bac === 'number' ? data.moy_cc_s1_2bac : (data?.moy_cc_s1_2bac ? Number(data.moy_cc_s1_2bac) : null),
    note_ar_regional: typeof data?.note_ar_regional === 'number' ? data.note_ar_regional : (data?.note_ar_regional ? Number(data.note_ar_regional) : null),
    note_fr_regional: typeof data?.note_fr_regional === 'number' ? data.note_fr_regional : (data?.note_fr_regional ? Number(data.note_fr_regional) : null),
    note_cc_math: typeof data?.note_cc_math === 'number' ? data.note_cc_math : (data?.note_cc_math ? Number(data.note_cc_math) : null),
    note_cc_pc: typeof data?.note_cc_pc === 'number' ? data.note_cc_pc : (data?.note_cc_pc ? Number(data.note_cc_pc) : null),
    note_cc_fr: typeof data?.note_cc_fr === 'number' ? data.note_cc_fr : (data?.note_cc_fr ? Number(data.note_cc_fr) : null),
    note_cc_ang: typeof data?.note_cc_ang === 'number' ? data.note_cc_ang : (data?.note_cc_ang ? Number(data.note_cc_ang) : null),
    note_cc_sp: typeof data?.note_cc_sp === 'number' ? data.note_cc_sp : (data?.note_cc_sp ? Number(data.note_cc_sp) : null),
    // Remove etudiant_id if not in BaccalaureatFormInfo
    // Add other fields as needed
  };

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    control
  } = useForm<BaccalaureatFormInfo>({
    defaultValues
  });

  useEffect(() => {
    reset(defaultValues);
  }, [data, reset]);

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

      // Mapping frontend fields to backend-required names
      const fieldMap: Record<string, string> = {
        annee_1bac: 'annee_1bac',
        annee_2bac: 'annee_2bac',
        filiere_1bac: 'filiere_1bac',
        filiere_2bac: 'filiere_2bac',
        etab_nom_1bac: 'etab_nom_1bac',
        etab_nom_2bac: 'etab_nom_2bac',
        etab_adresse: 'etab_adresse',
        bac_type: 'bac_type',
        moy_regional: 'moy_regional',
        note_cc_math: 'note_cc_math',
        note_cc_pc: 'note_cc_pc',
        note_cc_svt: 'note_cc_svt',
        note_cc_fr: 'note_cc_fr',
        note_cc_ang: 'note_cc_ang',
        note_cc_ar: 'note_cc_ar',
        note_cc_his_geo: 'note_cc_his_geo',
        note_cc_phil: 'note_cc_phil',
        note_cc_deuxieme_langue: 'note_cc_deuxieme_langue',
        moy_bac: 'moy_bac',
        // Add more mappings if backend expects different names
      };

      if (etudiantId) {
        dataToSend.append('etudiant_id', etudiantId.toString());
      }

      Object.keys(fieldMap).forEach(key => {
        const backendKey = fieldMap[key];
        const value = formData[key as keyof BaccalaureatFormInfo];
        if (value !== null && value !== undefined) {
          dataToSend.append(backendKey, value.toString());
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
        {/* Informations sur les années et filières */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Année scolaire 1er bac *</label>
            <Controller
              name="annee_1bac"
              control={control}
              rules={{ required: 'Ce champ est obligatoire' }}
              render={({ field }) => (
                <DatePicker
                  selected={field.value ? new Date(field.value, 0, 1) : null}
                  onChange={(date) => field.onChange(date ? date.getFullYear() : null)}
                  dateFormat="yyyy"
                  showYearPicker
                  yearItemNumber={15}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                />
              )}
            />
            {errors.annee_1bac && <p className="text-red-500 text-xs mt-1">{errors.annee_1bac.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Année scolaire 2ème bac *</label>
            <Controller
              name="annee_2bac"
              control={control}
              rules={{ required: 'Ce champ est obligatoire' }}
              render={({ field }) => (
                <DatePicker
                  selected={field.value ? new Date(field.value, 0, 1) : null}
                  onChange={(date) => field.onChange(date ? date.getFullYear() : null)}
                  dateFormat="yyyy"
                  showYearPicker
                  yearItemNumber={15}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                />
              )}
            />
            {errors.annee_2bac && <p className="text-red-500 text-xs mt-1">{errors.annee_2bac.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Filière 1er bac *</label>
            <input
              type="text"
              {...register('filiere_1bac', { required: 'Ce champ est obligatoire' })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            />
            {errors.filiere_1bac && <p className="text-red-500 text-xs mt-1">{errors.filiere_1bac.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Filière 2ème bac *</label>
            <input
              type="text"
              {...register('filiere_2bac', { required: 'Ce champ est obligatoire' })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            />
            {errors.filiere_2bac && <p className="text-red-500 text-xs mt-1">{errors.filiere_2bac.message}</p>}
          </div>
        </div>

        {/* Informations sur les établissements */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Établissement 1er bac *</label>
            <input
              type="text"
              {...register('etab_nom_1bac', { required: 'Ce champ est obligatoire' })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            />
            {errors.etab_nom_1bac && <p className="text-red-500 text-xs mt-1">{errors.etab_nom_1bac.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Établissement 2ème bac *</label>
            <input
              type="text"
              {...register('etab_nom_2bac', { required: 'Ce champ est obligatoire' })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            />
            {errors.etab_nom_2bac && <p className="text-red-500 text-xs mt-1">{errors.etab_nom_2bac.message}</p>}
          </div>
        </div>

        {/* Adresse et type d'établissement */}
        <div className="mt-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">Adresse d'établissement du 2ème bac *</label>
          <input
            type="text"
            {...register('etab_adresse', { required: 'Ce champ est obligatoire' })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
          />
          {errors.etab_adresse && <p className="text-red-500 text-xs mt-1">{errors.etab_adresse.message}</p>}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Type d'établissement *</label>
            <div className="flex items-center space-x-4">
              <label className="flex items-center">
                <input type="radio" {...register('etab_type', { required: true })} value="public" className="form-radio" />
                <span className="ml-2">Public</span>
              </label>
              <label className="flex items-center">
                <input type="radio" {...register('etab_type', { required: true })} value="privé" className="form-radio" />
                <span className="ml-2">Privé</span>
              </label>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Option du baccalauréat *</label>
            <div className="flex items-center space-x-4">
              <label className="flex items-center">
                <input type="radio" {...register('option', { required: true })} value="arabe" className="form-radio" />
                <span className="ml-2">Arabe</span>
              </label>
              <label className="flex items-center">
                <input type="radio" {...register('option', { required: true })} value="français" className="form-radio" />
                <span className="ml-2">Français</span>
              </label>
              <label className="flex items-center">
                <input type="radio" {...register('option', { required: true })} value="anglais" className="form-radio" />
                <span className="ml-2">Anglais</span>
              </label>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Type du baccalauréat *</label>
            <div className="flex items-center space-x-4">
              <label className="flex items-center">
                <input type="radio" {...register('bac_type', { required: true })} value="normal" className="form-radio" />
                <span className="ml-2">Normal</span>
              </label>
              <label className="flex items-center">
                <input type="radio" {...register('bac_type', { required: true })} value="libre" className="form-radio" />
                <span className="ml-2">Libre</span>
              </label>
            </div>
          </div>
        </div>

        {/* Notes et moyennes */}
        <div className="border-t border-gray-200 mt-6 pt-6">
          <h4 className="text-md font-medium text-gray-700 mb-4">Notes et Moyennes</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Moyenne examen régional *</label>
              <input type="number" step="0.01" {...register('moy_regional', { required: 'Ce champ est obligatoire' })} className="w-full px-3 py-2 border border-gray-300 rounded-md" />
              {errors.moy_regional && <p className="text-red-500 text-xs mt-1">{errors.moy_regional.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Moyenne générale CC 1er bac *</label>
              <input type="number" step="0.01" {...register('moy_general_cc_1bac', { required: 'Ce champ est obligatoire' })} className="w-full px-3 py-2 border border-gray-300 rounded-md" />
              {errors.moy_general_cc_1bac && <p className="text-red-500 text-xs mt-1">{errors.moy_general_cc_1bac.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Moyenne CC S1/2ème bac *</label>
              <input type="number" step="0.01" {...register('moy_cc_s1_2bac', { required: 'Ce champ est obligatoire' })} className="w-full px-3 py-2 border border-gray-300 rounded-md" />
              {errors.moy_cc_s1_2bac && <p className="text-red-500 text-xs mt-1">{errors.moy_cc_s1_2bac.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Note régional de l'arabe *</label>
              <input type="number" step="0.01" {...register('note_ar_regional', { required: 'Ce champ est obligatoire' })} className="w-full px-3 py-2 border border-gray-300 rounded-md" />
              {errors.note_ar_regional && <p className="text-red-500 text-xs mt-1">{errors.note_ar_regional.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Note régional du français *</label>
              <input type="number" step="0.01" {...register('note_fr_regional', { required: 'Ce champ est obligatoire' })} className="w-full px-3 py-2 border border-gray-300 rounded-md" />
              {errors.note_fr_regional && <p className="text-red-500 text-xs mt-1">{errors.note_fr_regional.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Moyenne CC du math *</label>
              <input type="number" step="0.01" {...register('note_cc_math', { required: 'Ce champ est obligatoire' })} className="w-full px-3 py-2 border border-gray-300 rounded-md" />
              {errors.note_cc_math && <p className="text-red-500 text-xs mt-1">{errors.note_cc_math.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Moyenne CC du physique-chimie *</label>
              <input type="number" step="0.01" {...register('note_cc_pc', { required: 'Ce champ est obligatoire' })} className="w-full px-3 py-2 border border-gray-300 rounded-md" />
              {errors.note_cc_pc && <p className="text-red-500 text-xs mt-1">{errors.note_cc_pc.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Moyenne CC du français *</label>
              <input type="number" step="0.01" {...register('note_cc_fr', { required: 'Ce champ est obligatoire' })} className="w-full px-3 py-2 border border-gray-300 rounded-md" />
              {errors.note_cc_fr && <p className="text-red-500 text-xs mt-1">{errors.note_cc_fr.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Moyenne CC de l'anglais *</label>
              <input type="number" step="0.01" {...register('note_cc_ang', { required: 'Ce champ est obligatoire' })} className="w-full px-3 py-2 border border-gray-300 rounded-md" />
              {errors.note_cc_ang && <p className="text-red-500 text-xs mt-1">{errors.note_cc_ang.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Moyenne CC de l'éducation physique *</label>
              <input type="number" step="0.01" {...register('note_cc_sp', { required: 'Ce champ est obligatoire' })} className="w-full px-3 py-2 border border-gray-300 rounded-md" />
              {errors.note_cc_sp && <p className="text-red-500 text-xs mt-1">{errors.note_cc_sp.message}</p>}
            </div>
          </div>
        </div>

        {/* Documents */}
        <div className="border-t border-gray-200 mt-6 pt-6">
          <h4 className="text-md font-medium text-gray-700 mb-4">Documents du Baccalauréat</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Type de document</label>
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
              <label className="block text-sm font-medium text-gray-700 mb-1">Fichier</label>
              <input
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={handleFileChange}
                disabled={!selectedFileType}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>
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
        <div className="flex justify-between mt-6">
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
