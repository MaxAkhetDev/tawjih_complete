import React, { useState, useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { X } from 'lucide-react';
import { createBaccalaureat, updateBaccalaureat, fetchBaccalaureatsByEtudiant } from '../../store/slices/baccalaureatSlice';
import {FormStepProps, FileUpload } from '../../models/Etudiant';
import {BaccalaureatNote} from '../../store/slices/baccalaureatSlice';
import { RootState, AppDispatch } from '../../store/store';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

interface BaccalaureatInfoStepProps extends FormStepProps {
  data: BaccalaureatNote;
  idEtudiant: string;
  loading: boolean;
  setLoading: React.Dispatch<React.SetStateAction<boolean>>;
}

const BaccalaureatInfoStep: React.FC<BaccalaureatInfoStepProps> = ({
  data,
  onNext,
  onPrevious,
  idEtudiant,
  setLoading,
}) => {
  const { t } = useTranslation();
  const dispatch = useDispatch<AppDispatch>();
  const { etudiantId, stepLoading } = useSelector((state: RootState) => state.inscription);

  const [files, setFiles] = useState<FileUpload[]>([]);
  // Pour afficher les documents déjà présents côté backend
  const [existingFiles, setExistingFiles] = useState<{ type: string; url: string }[]>(() => {
    if (!data) return [];
    const docTypes = [
      { type: 'attestation_bac', url: data.attestation_bac_url },
      { type: 'attestation_bac_digital', url: data.attestation_bac_digital_url },
      { type: 'releve_note_national', url: data.releve_note_national_url },
      { type: 'releve_note_regional', url: data.releve_note_regional_url },
      { type: 'releve_note_s1_2bac', url: data.releve_note_s1_2bac_url },
      { type: 'releve_note_s2_2bac', url: data.releve_note_s2_2bac_url },
      { type: 'releve_note_s1_1bac', url: data.releve_note_s1_1bac_url },
      { type: 'releve_note_s2_1bac', url: data.releve_note_s2_1bac_url },
    ];
    return docTypes.filter(doc => !!doc.url).map(doc => ({ type: doc.type, url: doc.url! }));
  });
  const [selectedFileType, setSelectedFileType] = useState('');
  const [fileInputValue, setFileInputValue] = useState('');
  const [submitError, setSubmitError] = useState('');
  const [bacnoteId, setBacnoteId] = useState<string | null>(null);


  // Default values for react-hook-form
  const defaultValues: BaccalaureatNote = {
    id: data?.id ?? '',
    etudiant_id: data?.etudiant_id ?? (idEtudiant ? String(idEtudiant) : ''),
    etab_nom_1bac: data?.etab_nom_1bac ?? '',
    etab_adresse: data?.etab_adresse ?? '',
    etab_nom_2bac: data?.etab_nom_2bac ?? '',
    etab_type: data?.etab_type ?? 'public',
    option: data?.option ?? 'français',
    bac_type: data?.bac_type ?? 'normal',
    annee_1bac: typeof data?.annee_1bac === 'number' ? data.annee_1bac : (data?.annee_1bac ? Number(data.annee_1bac) : 0),
    annee_2bac: typeof data?.annee_2bac === 'number' ? data.annee_2bac : (data?.annee_2bac ? Number(data.annee_2bac) : 0),
    filiere_1bac: data?.filiere_1bac ?? '',
    filiere_2bac: data?.filiere_2bac ?? '',
    moy_regional: typeof data?.moy_regional === 'number' ? data.moy_regional : (data?.moy_regional ? Number(data.moy_regional) : 0),
    note_ar_regional: typeof data?.note_ar_regional === 'number' ? data.note_ar_regional : (data?.note_ar_regional ? Number(data.note_ar_regional) : 0),
    note_fr_regional: typeof data?.note_fr_regional === 'number' ? data.note_fr_regional : (data?.note_fr_regional ? Number(data.note_fr_regional) : 0),
    moy_general_cc_1bac: typeof data?.moy_general_cc_1bac === 'number' ? data.moy_general_cc_1bac : (data?.moy_general_cc_1bac ? Number(data.moy_general_cc_1bac) : 0),
    moy_cc_s1_2bac: typeof data?.moy_cc_s1_2bac === 'number' ? data.moy_cc_s1_2bac : (data?.moy_cc_s1_2bac ? Number(data.moy_cc_s1_2bac) : 0),
    note_cc_math: typeof data?.note_cc_math === 'number' ? data.note_cc_math : (data?.note_cc_math ? Number(data.note_cc_math) : 0),
    note_cc_pc: typeof data?.note_cc_pc === 'number' ? data.note_cc_pc : (data?.note_cc_pc ? Number(data.note_cc_pc) : 0),
    note_cc_fr: typeof data?.note_cc_fr === 'number' ? data.note_cc_fr : (data?.note_cc_fr ? Number(data.note_cc_fr) : 0),
    note_cc_ang: typeof data?.note_cc_ang === 'number' ? data.note_cc_ang : (data?.note_cc_ang ? Number(data.note_cc_ang) : 0),
    note_cc_sp: typeof data?.note_cc_sp === 'number' ? data.note_cc_sp : (data?.note_cc_sp ? Number(data.note_cc_sp) : 0),
    // URLs des fichiers (flat)
    attestation_bac_url: data?.attestation_bac_url ?? '',
    attestation_bac_digital_url: data?.attestation_bac_digital_url ?? '',
    releve_note_national_url: data?.releve_note_national_url ?? '',
    releve_note_regional_url: data?.releve_note_regional_url ?? '',
    releve_note_s1_2bac_url: data?.releve_note_s1_2bac_url ?? '',
    releve_note_s2_2bac_url: data?.releve_note_s2_2bac_url ?? '',
    releve_note_s1_1bac_url: data?.releve_note_s1_1bac_url ?? '',
    releve_note_s2_1bac_url: data?.releve_note_s2_1bac_url ?? '',
  };

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    control
  } = useForm<BaccalaureatNote>({
    defaultValues
  });


  // Préremplissage si bacnote existe déjà
  useEffect(() => {
    const studentId = idEtudiant || etudiantId;
    console.log('🔍 Baccalauréat - IDs disponibles:', { idEtudiant, etudiantId, studentId });
    
    if (studentId) {
      console.log('🔄 Chargement des données baccalauréat pour étudiant:', studentId);
      dispatch(fetchBaccalaureatsByEtudiant(studentId)).then((action: any) => {
        const bacnotes = action.payload;
        if (Array.isArray(bacnotes) && bacnotes.length > 0) {
          const bac = bacnotes[0];
          setBacnoteId(bac.id);
          reset({
            ...defaultValues,
            ...bac
          });
          // Préremplir les fichiers existants (URLs)
          const docTypes = [
            { type: 'attestation_bac', url: bac.attestation_bac_url },
            { type: 'attestation_bac_digital', url: bac.attestation_bac_digital_url },
            { type: 'releve_note_national', url: bac.releve_note_national_url },
            { type: 'releve_note_regional', url: bac.releve_note_regional_url },
            { type: 'releve_note_s1_2bac', url: bac.releve_note_s1_2bac_url },
            { type: 'releve_note_s2_2bac', url: bac.releve_note_s2_2bac_url },
            { type: 'releve_note_s1_1bac', url: bac.releve_note_s1_1bac_url },
            { type: 'releve_note_s2_1bac', url: bac.releve_note_s2_1bac_url },
          ];
          setExistingFiles(docTypes.filter(doc => doc.url));
        }
      });
    }
  }, [dispatch, idEtudiant, reset]);

  // Préremplissage si les données sont passées via props (pour l'édition/visualisation)
  useEffect(() => {
    if (data && Object.keys(data).length > 0) {
      console.log('🔄 Baccalauréat - Mise à jour du formulaire avec les données props:', data);
      setBacnoteId(data.id || null);
      reset({
        ...defaultValues,
        ...data
      });
      
      // Préremplir les fichiers existants (URLs)
      const docTypes = [
        { type: 'attestation_bac', url: data.attestation_bac_url },
        { type: 'attestation_bac_digital', url: data.attestation_bac_digital_url },
        { type: 'releve_note_national', url: data.releve_note_national_url },
        { type: 'releve_note_regional', url: data.releve_note_regional_url },
        { type: 'releve_note_s1_2bac', url: data.releve_note_s1_2bac_url },
        { type: 'releve_note_s2_2bac', url: data.releve_note_s2_2bac_url },
        { type: 'releve_note_s1_1bac', url: data.releve_note_s1_1bac_url },
        { type: 'releve_note_s2_1bac', url: data.releve_note_s2_1bac_url },
      ];
      setExistingFiles(docTypes.filter(doc => doc.url) as { type: string; url: string; }[]);
    }
  }, [data, reset]);

  useEffect(() => {
    console.log("testbac", data);
  }, [data, dispatch]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0 && selectedFileType) {
      const newFile: FileUpload = {
        type: selectedFileType,
        file: e.target.files[0]
      };
      setFiles(prev => [...prev.filter(f => f.type !== selectedFileType), newFile]);
      setSelectedFileType('');
      setFileInputValue('');
    }
  };

  const removeFile = (type: string) => {
    setFiles(prev => prev.filter(f => f.type !== type));
  };

  const onSubmit = async (formData: BaccalaureatNote) => {
    setSubmitError('');
    setLoading(true);
    try {
      if (files.length + existingFiles.length < 8) {
        setSubmitError('Veuillez télécharger tous les documents demandés (8 au total).');
        return;
      }
      const dataToSend = new FormData();
      // Mapping frontend fields to backend-required names
      const fieldMap: Record<string, string> = {
        id: 'id',
        etab_nom_1bac: 'etab_nom_1bac',
        etab_adresse: 'etab_adresse',
        etab_nom_2bac: 'etab_nom_2bac',
        etab_type: 'etab_type',
        option: 'option',
        bac_type: 'bac_type',
        annee_1bac: 'annee_1bac',
        annee_2bac: 'annee_2bac',
        filiere_1bac: 'filiere_1bac',
        filiere_2bac: 'filiere_2bac',
        moy_regional: 'moy_regional',
        note_ar_regional: 'note_ar_regional',
        note_fr_regional: 'note_fr_regional',
        moy_general_cc_1bac: 'moy_general_cc_1bac',
        moy_cc_s1_2bac: 'moy_cc_s1_2bac',
        note_cc_math: 'note_cc_math',
        note_cc_pc: 'note_cc_pc',
        note_cc_fr: 'note_cc_fr',
        note_cc_ang: 'note_cc_ang',
        note_cc_sp: 'note_cc_sp',
        // URLs des fichiers (flat)
        attestation_bac_url: 'attestation_bac_url',
        attestation_bac_digital_url: 'attestation_bac_digital_url',
        releve_note_national_url: 'releve_note_national_url',
        releve_note_regional_url: 'releve_note_regional_url',
        releve_note_s1_2bac_url: 'releve_note_s1_2bac_url',
        releve_note_s2_2bac_url: 'releve_note_s2_2bac_url',
        releve_note_s1_1bac_url: 'releve_note_s1_1bac_url',
        releve_note_s2_1bac_url: 'releve_note_s2_1bac_url',
      };
      if (idEtudiant) {
        if (!isNaN(Number(idEtudiant))) {
          dataToSend.append('etudiant_id', String(Number(idEtudiant)));
        }
      }
      if (bacnoteId) {
        dataToSend.append('id', bacnoteId);
      }
      Object.keys(fieldMap).forEach(key => {
        const backendKey = fieldMap[key];
        if (backendKey === 'etudiant_id') return; // déjà ajouté plus haut
        const value = formData[key as keyof BaccalaureatNote];
        if (value !== null && value !== undefined) {
          dataToSend.append(backendKey, value.toString());
        }
      });
      files.forEach(fileUpload => {
        dataToSend.append(fileUpload.type, fileUpload.file);
      });
      let result;
      // Utiliser idEtudiant des props en priorité, puis etudiantId du Redux
      const studentId = idEtudiant || etudiantId;
      
      if (!studentId) {
        setSubmitError("ID étudiant manquant. Impossible d'enregistrer les données.");
        console.error('❌ ID étudiant manquant:', { idEtudiant, etudiantId });
        return;
      }
      
      if (bacnoteId) {
        console.log('🔄 Mise à jour baccalauréat pour étudiant:', studentId);
        result = await dispatch(updateBaccalaureat({ etu_id: String(studentId), data: dataToSend as any })).unwrap();
      } else {
        console.log('➕ Création baccalauréat pour étudiant:', studentId);
        result = await dispatch(createBaccalaureat(dataToSend as any)).unwrap();
      }
      if (result) {
        onNext();
      }
    } catch (error) {
      setSubmitError("Erreur lors de l'enregistrement. Veuillez réessayer.");
      console.error('Erreur lors de l\'enregistrement:', error);
    } finally {
      setLoading(false);
    }
  };

  // Harmonisation avec BacInfo : 8 documents attendus
  const fileOptions = [
    { value: "attestation_bac", label: "Attestation original du baccalaureat" },
    { value: "attestation_bac_digital", label: "Attestation digital du baccalaureat" },
    { value: "releve_note_national", label: "Relevé de note de l'examen national" },
    { value: "releve_note_regional", label: "Relevé de note de l'examen régional" },
    { value: "releve_note_s1_2bac", label: "Relevé de note du 1er semestre / 2ème bac" },
    { value: "releve_note_s2_2bac", label: "Relevé de note du 2ème semestre / 2ème bac" },
    { value: "releve_note_s1_1bac", label: "Relevé de note du 1er semestre / 1er bac" },
    { value: "releve_note_s2_1bac", label: "Relevé de note du 2ème semestre / 1er bac" },
  ];
  const availableFileOptions = fileOptions.filter(
    opt => !files.some(file => file.type === opt.value)
  );

  const isLoading = stepLoading[3] || false;

  return (
    <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-md">
      <h3 className="text-lg font-semibold mb-6 text-primary">Informations du Baccalauréat</h3>
      {submitError && (
        <div className="mb-4 p-2 bg-red-100 text-red-700 rounded text-center text-sm">{submitError}</div>
      )}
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
          <h4 className="text-md font-medium text-gray-700 mb-4">Documents du Baccalauréat <span className='text-xs text-gray-500'>(8 documents requis)</span></h4>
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
                value={fileInputValue}
                onChange={handleFileChange}
                disabled={!selectedFileType}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>
      {(files.length > 0 || existingFiles.length > 0) && (
        <div className="space-y-2">
          <h5 className="text-sm font-medium text-gray-700">Documents ajoutés :</h5>
          {/* Fichiers uploadés localement */}
          {files.map((fileUpload, index) => (
            <div key={fileUpload.type} className="flex items-center justify-between bg-gray-50 p-2 rounded border border-gray-200">
              <span className="text-sm flex-1 truncate">
                {fileOptions.find(opt => opt.value === fileUpload.type)?.label}: {fileUpload.file.name}
              </span>
              <button
                type="button"
                onClick={() => removeFile(fileUpload.type)}
                className="text-red-500 hover:text-red-700 ml-2"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ))}
          {/* Fichiers déjà présents côté backend (URLs) */}
          {existingFiles.map((file, index) => (
            <div key={file.type} className="flex items-center justify-between bg-gray-50 p-2 rounded border border-gray-200">
              <span className="text-sm flex-1 truncate">
                {fileOptions.find(opt => opt.value === file.type)?.label}: 
                <a href={file.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline ml-1">Voir le document</a>
              </span>
            </div>
          ))}
          {files.length + existingFiles.length < 8 && (
            <div className="text-xs text-red-500 mt-2">Veuillez télécharger tous les documents demandés.</div>
          )}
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
