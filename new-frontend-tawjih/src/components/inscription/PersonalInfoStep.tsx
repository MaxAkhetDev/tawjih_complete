import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { X, AlertCircle, CheckCircle } from 'lucide-react';
import { addEtudiant } from '../../store/slices/etudiantSlice';
import { RootState, AppDispatch } from '../../store/store';
import {getEtudiantByUser} from '../../store/slices/etudiantSlice';
import { Etudiant, FileUpload } from '../../models/Etudiant';

interface PersonnalInfoProps {
  data: any;
  onDataChange: (data: any) => void;
  errors: { [key: string]: string };
  onNext: () => void;
  onPrevious: () => void;
  loading: boolean;
  setLoading: React.Dispatch<React.SetStateAction<boolean>>;
}

const PersonnalInfo: React.FC<PersonnalInfoProps> = ({ data, onDataChange, errors, onNext, onPrevious, loading, setLoading }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { user } = useSelector((state: RootState) => state.auth);
  const { etudiantInfo = {} } = useSelector((state: RootState) => state.etudiant);

  const [files, setFiles] = useState<FileUpload[]>([]);
  const [selectedFileType, setSelectedFileType] = useState('');
  const [display1, setDisplay1] = useState<'none' | 'block'>('none');
  const [display2, setDisplay2] = useState<'none' | 'block'>('none');
  const [statusMessage, setStatusMessage] = useState('');
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const {
    register,
    handleSubmit,
    formState: { errors: formErrors, isSubmitted },
    watch,
    reset,
    setValue,
  } = useForm<Etudiant>({
    defaultValues: {
      nom: '',
      prenom: '',
      nom_ar: '',
      prenom_ar: '',
      cne: '',
      cin: '',
      user_id: user?.id || '',
      dfv_cin: '',
      date_naissance: '',
      genre: 'masculin',
      lieu_naissance_fr: '',
      lieu_naissance_ar: '',
      ville_ar: '',
      ville_fr: '',
      email: '',
      email_mdp: '',
      email_aca: '',
      email_aca_mdp: '',
      tel: '',
      tel_fixe: '',
      tel_sec: '',
      tel_verf: '',
      adresse_fr: '',
      adresse_ar: '',
      taille_poids: '',
      taille_longueure: '',
      code_postale: '',
      couverture_medicale: 'cnops',
      carte_postal: 1,
      compte_bancaire: 1,
      handicap: null,
      identifiant_digitale_cs: '',
      display1: 'none',
      display2: 'none',
      id: '',
    },
  });


  useEffect(()=>{
    console.log('user in person..', user)
    console.log('etudiant in pers', etudiantInfo)
  }, [user, etudiantInfo])

  // Pré-remplissage si données existantes dans le store Redux (pour l'inscription)
  useEffect(() => {
    if (user && etudiantInfo && etudiantInfo.id) {
      reset({
        ...etudiantInfo,
        user_id: user.id,
        date_naissance: etudiantInfo.date_naissance?.split('T')[0] || '',
        dfv_cin: etudiantInfo.dfv_cin?.split('T')[0] || '',
        display1:
          !['cnops', 'cnss', 'amo cnss', 'aucun'].includes(etudiantInfo.couverture_medicale || '')
            ? 'block'
            : 'none',
        display2: etudiantInfo.handicap ? 'block' : 'none',
      });
      setFiles([
        { type: 'photo', file: etudiantInfo.photo },
        { type: 'cin_recto', file: etudiantInfo.cin_recto },
        { type: 'cin_verso', file: etudiantInfo.cin_verso },
      ]);
    }
  }, [user, etudiantInfo, reset]);

  // Pré-remplissage si données passées via props (pour l'édition/visualisation)
  useEffect(() => {
    if (data && Object.keys(data).length > 0) {
      console.log('🔄 Mise à jour du formulaire avec les données props:', data);
      reset({
        ...data,
        date_naissance: data.date_naissance?.split('T')[0] || data.date_naissance || '',
        dfv_cin: data.dfv_cin?.split('T')[0] || data.dfv_cin || '',
        display1:
          !['cnops', 'cnss', 'amo cnss', 'aucun'].includes(data.couverture_medicale || '')
            ? 'block'
            : 'none',
        display2: data.handicap ? 'block' : 'none',
      });
      
      // Mettre à jour les fichiers si présents
      if (data.photo || data.cin_recto || data.cin_verso) {
        setFiles([
          { type: 'photo', file: data.photo },
          { type: 'cin_recto', file: data.cin_recto },
          { type: 'cin_verso', file: data.cin_verso },
        ]);
      }
      
      // Mettre à jour les affichages conditionnels
      setDisplay1(!['cnops', 'cnss', 'amo cnss', 'aucun'].includes(data.couverture_medicale || '') ? 'block' : 'none');
      setDisplay2(data.handicap ? 'block' : 'none');
    }
  }, [data, reset]);

  // Gestion des champs conditionnels
  const handleInputChange = (field: keyof Etudiant, value: any) => {
    setValue(field, value);
    if (field === 'couverture_medicale') {
      if (['cnops', 'cnss', 'amo cnss', 'aucun'].includes(value)) {
        setDisplay1('none');
      } else {
        setDisplay1('block');
      }
    }
    if (field === 'handicap') {
      if (!value) {
        setDisplay2('none');
      } else {
        setDisplay2('block');
      }
    }
  };

  // Gestion fichiers
  const fileOptions = [
    { value: 'photo', label: 'Photo' },
    { value: 'cin_recto', label: 'CIN recto' },
    { value: 'cin_verso', label: 'CIN verso' },
  ];
  const availableFileOptions = fileOptions.filter(
    (opt) => !files.some((file) => file.type === opt.value)
  );
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileList = e.target.files;
    if (fileList && fileList.length > 0 && selectedFileType) {
      setFiles((prev) => [
        ...prev.filter((f) => f.type !== selectedFileType),
        { type: selectedFileType, file: fileList[0] },
      ]);
      setSelectedFileType('');
    }
  };
  const removeFile = (type: string) => {
    setFiles((prev) => prev.filter((f) => f.type !== type));
  };

  // Soumission
  const onSubmit = async (formData: Etudiant) => {
    if (files.length < 3) {
      setSubmitStatus('error');
      setStatusMessage('Téléchargez tous les documents requis (Photo, CIN recto, CIN verso)');
      return;
    }
    const dataToSend = new FormData();
    Object.entries(formData).forEach(([key, value]) => {
      if (value !== null && value !== undefined && value !== '') {
        dataToSend.append(key, value as string);
      }
    });
    dataToSend.append('date_creation', Date.now().toString());
    files.forEach((fileUpload) => {
      dataToSend.append(fileUpload.type, fileUpload.file);
    });
    try {
      await dispatch(addEtudiant(dataToSend)).unwrap();
      setSubmitStatus('success');
      setStatusMessage('Informations sauvegardées avec succès !');
      // Notify parent of data change
      onDataChange(formData);
      setTimeout(() => {
        setSubmitStatus('idle');
        setStatusMessage('');
        onNext();
      }, 1500);
    } catch (err) {
      setSubmitStatus('error');
      setStatusMessage('Erreur lors de l\'enregistrement.');
    }
  };

  // UI
  return (
    <div className="bg-white p-6 rounded-lg border border-gray-200">
      <h3 className="text-lg font-semibold mb-6">Informations personnelles</h3>
      {statusMessage && (
        <div
          className={`mb-4 p-3 rounded-lg flex items-center ${
            submitStatus === 'success'
              ? 'bg-green-50 border border-green-200 text-green-700'
              : 'bg-orange-50 border border-orange-200 text-orange-700'
          }`}
        >
          {submitStatus === 'success' ? (
            <CheckCircle className="h-5 w-5 mr-2" />
          ) : (
            <AlertCircle className="h-5 w-5 mr-2" />
          )}
          {statusMessage}
        </div>
      )}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Nom et Prénom */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Nom *
            </label>
            <input
              type="text"
              {...register('nom', { required: 'Ce champ est obligatoire' })}
              value={watch('nom') || ''}
              onChange={(e) => {
                handleInputChange('nom', e.target.value);
              }}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            />
            {formErrors.nom && (
              <p className="text-red-500 text-xs mt-1">{
                typeof formErrors.nom === 'object' && 'message' in formErrors.nom
                  ? formErrors.nom.message
                  : String(formErrors.nom)
              }</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Prénom *
            </label>
            <input
              type="text"
              {...register('prenom', { required: 'Ce champ est obligatoire' })}
              value={watch('prenom') || ''}
              onChange={(e) => {
                handleInputChange('prenom', e.target.value);
              }}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            />
            {formErrors.prenom && (
              <p className="text-red-500 text-xs mt-1">{
                typeof formErrors.prenom === 'object' && 'message' in formErrors.prenom
                  ? formErrors.prenom.message
                  : String(formErrors.prenom)
              }</p>
            )}
          </div>
        </div>

        {/* Nom et Prénom en arabe */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              الإسم العائلي *
            </label>
            <input
              type="text"
              dir="rtl"
              {...register('nom_ar', { required: 'هذا الحقل إلزامي' })}
              value={watch('nom_ar') || ''}
              onChange={(e) => handleInputChange('nom_ar', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            />
            {formErrors.nom_ar && (
              <p className="text-red-500 text-xs mt-1">{
                typeof formErrors.nom_ar === 'object' && 'message' in formErrors.nom_ar
                  ? formErrors.nom_ar.message
                  : String(formErrors.nom_ar)
              }</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              الإسم الشخصي *
            </label>
            <input
              type="text"
              dir="rtl"
              {...register('prenom_ar', { required: 'هذا الحقل إلزامي' })}
              value={watch('prenom_ar') || ''}
              onChange={(e) => handleInputChange('prenom_ar', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            />
            {formErrors.prenom_ar && (
              <p className="text-red-500 text-xs mt-1">{
                typeof formErrors.prenom_ar === 'object' && 'message' in formErrors.prenom_ar
                  ? formErrors.prenom_ar.message
                  : String(formErrors.prenom_ar)
              }</p>
            )}
          </div>
        </div>

        {/* Date de naissance et Genre */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Date de naissance *
            </label>
            <input
              type="date"
              {...register('date_naissance', { required: 'Ce champ est obligatoire' })}
              value={watch('date_naissance') || ''}
              onChange={(e) => handleInputChange('date_naissance', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            />
            {formErrors.date_naissance && (
              <p className="text-red-500 text-xs mt-1">{
                typeof formErrors.date_naissance === 'object' && 'message' in formErrors.date_naissance
                  ? formErrors.date_naissance.message
                  : String(formErrors.date_naissance)
              }</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Genre *
            </label>
            <div className="flex space-x-4 mt-2">
              <label className="flex items-center">
                <input
                  type="radio"
                  value="masculin"
                  {...register('genre', { required: 'Ce champ est obligatoire' })}
                  onChange={(e) => handleInputChange('genre', e.target.value)}
                  className="mr-2"
                />
                Masculin
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  value="feminin"
                  {...register('genre', { required: 'Ce champ est obligatoire' })}
                  onChange={(e) => handleInputChange('genre', e.target.value)}
                  className="mr-2"
                />
                Féminin
              </label>
            </div>
            {formErrors.genre && (
              <p className="text-red-500 text-xs mt-1">{
                typeof formErrors.genre === 'object' && 'message' in formErrors.genre
                  ? formErrors.genre.message
                  : String(formErrors.genre)
              }</p>
            )}
          </div>
        </div>

        {/* CNE et CIN */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              CNE *
            </label>
            <input
              type="text"
              {...register('cne', { required: 'Ce champ est obligatoire' })}
              value={watch('cne') || ''}
              onChange={(e) => handleInputChange('cne', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            />
            {formErrors.cne && (
              <p className="text-red-500 text-xs mt-1">{
                typeof formErrors.cne === 'object' && 'message' in formErrors.cne
                  ? formErrors.cne.message
                  : String(formErrors.cne)
              }</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              CIN *
            </label>
            <input
              type="text"
              {...register('cin', { required: 'Ce champ est obligatoire' })}
              value={watch('cin') || ''}
              onChange={(e) => handleInputChange('cin', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            />
            {formErrors.cin && (
              <p className="text-red-500 text-xs mt-1">{
                typeof formErrors.cin === 'object' && 'message' in formErrors.cin
                  ? formErrors.cin.message
                  : String(formErrors.cin)
              }</p>
            )}
          </div>
        </div>

        {/* Date fin validité CIN et Identifiant digital */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Date de fin de validité de CIN *
            </label>
            <input
              type="date"
              {...register('dfv_cin', { required: 'Ce champ est obligatoire' })}
              value={watch('dfv_cin') || ''}
              onChange={(e) => handleInputChange('dfv_cin', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            />
            {formErrors.dfv_cin && (
              <p className="text-red-500 text-xs mt-1">{
                typeof formErrors.dfv_cin === 'object' && 'message' in formErrors.dfv_cin
                  ? formErrors.dfv_cin.message
                  : String(formErrors.dfv_cin)
              }</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Identifiant digital civil et social *
            </label>
            <input
              type="text"
              {...register('identifiant_digitale_cs', { required: 'Ce champ est obligatoire' })}
              onChange={(e) => handleInputChange('identifiant_digitale_cs', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            />
            {formErrors.identifiant_digitale_cs && (
              <p className="text-red-500 text-xs mt-1">{
                typeof formErrors.identifiant_digitale_cs === 'object' && 'message' in formErrors.identifiant_digitale_cs
                  ? formErrors.identifiant_digitale_cs.message
                  : String(formErrors.identifiant_digitale_cs)
              }</p>
            )}
          </div>
        </div>

        {/* Lieu de naissance */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Lieu de naissance *
            </label>
            <input
              type="text"
              {...register('lieu_naissance_fr', { required: 'Ce champ est obligatoire' })}
              onChange={(e) => handleInputChange('lieu_naissance_fr', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            />
            {formErrors.lieu_naissance_fr && (
              <p className="text-red-500 text-xs mt-1">{
                typeof formErrors.lieu_naissance_fr === 'object' && 'message' in formErrors.lieu_naissance_fr
                  ? formErrors.lieu_naissance_fr.message
                  : String(formErrors.lieu_naissance_fr)
              }</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              مكان الازدياد *
            </label>
            <input
              type="text"
              dir="rtl"
              {...register('lieu_naissance_ar', { required: 'هذا الحقل إلزامي' })}
              onChange={(e) => handleInputChange('lieu_naissance_ar', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            />
            {formErrors.lieu_naissance_ar && (
              <p className="text-red-500 text-xs mt-1">{
                typeof formErrors.lieu_naissance_ar === 'object' && 'message' in formErrors.lieu_naissance_ar
                  ? formErrors.lieu_naissance_ar.message
                  : String(formErrors.lieu_naissance_ar)
              }</p>
            )}
          </div>
        </div>

        {/* Ville de résidence */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Ville de résidence *
            </label>
            <input
              type="text"
              {...register('ville_fr', { required: 'Ce champ est obligatoire' })}
              onChange={(e) => handleInputChange('ville_fr', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            />
            {formErrors.ville_fr && (
              <p className="text-red-500 text-xs mt-1">{
                typeof formErrors.ville_fr === 'object' && 'message' in formErrors.ville_fr
                  ? formErrors.ville_fr.message
                  : String(formErrors.ville_fr)
              }</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              مدينة الإقامة *
            </label>
            <input
              type="text"
              dir="rtl"
              {...register('ville_ar', { required: 'هذا الحقل إلزامي' })}
              onChange={(e) => handleInputChange('ville_ar', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            />
            {formErrors.ville_ar && (
              <p className="text-red-500 text-xs mt-1">{
                typeof formErrors.ville_ar === 'object' && 'message' in formErrors.ville_ar
                  ? formErrors.ville_ar.message
                  : String(formErrors.ville_ar)
              }</p>
            )}
          </div>
        </div>

        {/* Adresse de résidence */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Adresse de résidence *
            </label>
            <input
              type="text"
              {...register('adresse_fr', { required: 'Ce champ est obligatoire' })}
              onChange={(e) => handleInputChange('adresse_fr', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            />
            {formErrors.adresse_fr && (
              <p className="text-red-500 text-xs mt-1">{
                typeof formErrors.adresse_fr === 'object' && 'message' in formErrors.adresse_fr
                  ? formErrors.adresse_fr.message
                  : String(formErrors.adresse_fr)
              }</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              عنوان الإقامة *
            </label>
            <input
              type="text"
              dir="rtl"
              {...register('adresse_ar', { required: 'هذا الحقل إلزامي' })}
              onChange={(e) => handleInputChange('adresse_ar', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            />
            {formErrors.adresse_ar && (
              <p className="text-red-500 text-xs mt-1">{
                typeof formErrors.adresse_ar === 'object' && 'message' in formErrors.adresse_ar
                  ? formErrors.adresse_ar.message
                  : String(formErrors.adresse_ar)
              }</p>
            )}
          </div>
        </div>

        {/* Code postal et Couverture médicale */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Code postal *
            </label>
            <input
              type="number"
              {...register('code_postale', { required: 'Ce champ est obligatoire' })}
              onChange={(e) => handleInputChange('code_postale', parseInt(e.target.value))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            />
            {formErrors.code_postale && (
              <p className="text-red-500 text-xs mt-1">{
                typeof formErrors.code_postale === 'object' && 'message' in formErrors.code_postale
                  ? formErrors.code_postale.message
                  : String(formErrors.code_postale)
              }</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Couverture médicale *
            </label>
            <select
              {...register('couverture_medicale', { required: 'Ce champ est obligatoire' })}
              onChange={(e) => handleInputChange('couverture_medicale', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="">Sélectionner...</option>
              <option value="cnops">CNOPS</option>
              <option value="cnss">CNSS</option>
              <option value="amo cnss">AMO CNSS</option>
              <option value="aucun">Aucun</option>
              <option value="autre">Autre</option>
            </select>
            {formErrors.couverture_medicale && (
              <p className="text-red-500 text-xs mt-1">{
                typeof formErrors.couverture_medicale === 'object' && 'message' in formErrors.couverture_medicale
                  ? formErrors.couverture_medicale.message
                  : String(formErrors.couverture_medicale)
              }</p>
            )}
          </div>
        </div>

        {/* Autre couverture médicale */}
        <div style={{ display: display1 }}>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Préciser la couverture médicale *
          </label>
          <input
            type="text"
            placeholder="Autre type de couverture médicale"
            {...register('couverture_medicale', { required: display1 === 'block' })}
            onChange={(e) => handleInputChange('couverture_medicale', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        {/* Téléphones */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Téléphone *
            </label>
            <input
              type="tel"
              {...register('tel', { required: 'Ce champ est obligatoire' })}
              value={watch('tel') || ''}
              onChange={(e) => handleInputChange('tel', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            />
            {formErrors.tel && (
              <p className="text-red-500 text-xs mt-1">{
                typeof formErrors.tel === 'object' && 'message' in formErrors.tel
                  ? formErrors.tel.message
                  : String(formErrors.tel)
              }</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Téléphone secondaire *
            </label>
            <input
              type="tel"
              {...register('tel_sec', { required: 'Ce champ est obligatoire' })}
              onChange={(e) => handleInputChange('tel_sec', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            />
            {formErrors.tel_sec && (
              <p className="text-red-500 text-xs mt-1">{
                typeof formErrors.tel_sec === 'object' && 'message' in formErrors.tel_sec
                  ? formErrors.tel_sec.message
                  : String(formErrors.tel_sec)
              }</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Téléphone fixe *
            </label>
            <input
              type="tel"
              {...register('tel_fixe', { required: 'Ce champ est obligatoire' })}
              onChange={(e) => handleInputChange('tel_fixe', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            />
            {formErrors.tel_fixe && (
              <p className="text-red-500 text-xs mt-1">{
                typeof formErrors.tel_fixe === 'object' && 'message' in formErrors.tel_fixe
                  ? formErrors.tel_fixe.message
                  : String(formErrors.tel_fixe)
              }</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Téléphone de vérification de l'email *
            </label>
            <input
              type="tel"
              {...register('tel_verf', { required: 'Ce champ est obligatoire' })}
              onChange={(e) => handleInputChange('tel_verf', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            />
            {formErrors.tel_verf && (
              <p className="text-red-500 text-xs mt-1">{
                typeof formErrors.tel_verf === 'object' && 'message' in formErrors.tel_verf
                  ? formErrors.tel_verf.message
                  : String(formErrors.tel_verf)
              }</p>
            )}
          </div>
        </div>

        {/* Emails */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              E-mail *
            </label>
            <input
              type="email"
              {...register('email', { required: 'Ce champ est obligatoire' })}
              onChange={(e) => handleInputChange('email', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            />
            {formErrors.email && (
              <p className="text-red-500 text-xs mt-1">{
                typeof formErrors.email === 'object' && 'message' in formErrors.email
                  ? formErrors.email.message
                  : String(formErrors.email)
              }</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Mot de passe *
            </label>
            <input
              type="password"
              {...register('email_mdp', { required: 'Ce champ est obligatoire' })}
              onChange={(e) => handleInputChange('email_mdp', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            />
            {formErrors.email_mdp && (
              <p className="text-red-500 text-xs mt-1">{
                typeof formErrors.email_mdp === 'object' && 'message' in formErrors.email_mdp
                  ? formErrors.email_mdp.message
                  : String(formErrors.email_mdp)
              }</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email académique *
            </label>
            <input
              type="email"
              {...register('email_aca', { required: 'Ce champ est obligatoire' })}
              onChange={(e) => handleInputChange('email_aca', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            />
            {formErrors.email_aca && (
              <p className="text-red-500 text-xs mt-1">{
                typeof formErrors.email_aca === 'object' && 'message' in formErrors.email_aca
                  ? formErrors.email_aca.message
                  : String(formErrors.email_aca)
              }</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Mot de passe académique *
            </label>
            <input
              type="password"
              {...register('email_aca_mdp', { required: 'Ce champ est obligatoire' })}
              onChange={(e) => handleInputChange('email_aca_mdp', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            />
            {formErrors.email_aca_mdp && (
              <p className="text-red-500 text-xs mt-1">{
                typeof formErrors.email_aca_mdp === 'object' && 'message' in formErrors.email_aca_mdp
                  ? formErrors.email_aca_mdp.message
                  : String(formErrors.email_aca_mdp)
              }</p>
            )}
          </div>
        </div>

        {/* Taille et Poids */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Poids (kg) *
            </label>
            <input
              type="number"
              step="0.1"
              {...register('taille_poids', { required: 'Ce champ est obligatoire' })}
              onChange={(e) => handleInputChange('taille_poids', parseFloat(e.target.value))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            />
            {formErrors.taille_poids && (
              <p className="text-red-500 text-xs mt-1">{
                typeof formErrors.taille_poids === 'object' && 'message' in formErrors.taille_poids
                  ? formErrors.taille_poids.message
                  : String(formErrors.taille_poids)
              }</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Taille (cm) *
            </label>
            <input
              type="number"
              step="0.1"
              {...register('taille_longueure', { required: 'Ce champ est obligatoire' })}
              onChange={(e) => handleInputChange('taille_longueure', parseFloat(e.target.value))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            />
            {formErrors.taille_longueure && (
              <p className="text-red-500 text-xs mt-1">{
                typeof formErrors.taille_longueure === 'object' && 'message' in formErrors.taille_longueure
                  ? formErrors.taille_longueure.message
                  : String(formErrors.taille_longueure)
              }</p>
            )}
          </div>
        </div>

        {/* Options */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Voulez-vous que nous payions les timbres ?
            </label>
            <div className="flex space-x-4">
              <label className="flex items-center">
                <input
                  type="radio"
                  name="carte_postal"
                  value={1}
                  checked={watch('carte_postal') === 1}
                  onChange={() => handleInputChange('carte_postal', 1)}
                  className="mr-2"
                />
                Oui
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  name="carte_postal"
                  value={0}
                  checked={watch('carte_postal') === 0}
                  onChange={() => handleInputChange('carte_postal', 0)}
                  className="mr-2"
                />
                Non
              </label>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Avez-vous un compte bancaire ?
            </label>
            <div className="flex space-x-4">
              <label className="flex items-center">
                <input
                  type="radio"
                  name="compte_bancaire"
                  value={1}
                  checked={watch('compte_bancaire') === 1}
                  onChange={() => handleInputChange('compte_bancaire', 1)}
                  className="mr-2"
                />
                Oui
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  name="compte_bancaire"
                  value={0}
                  checked={watch('compte_bancaire') === 0}
                  onChange={() => handleInputChange('compte_bancaire', 0)}
                  className="mr-2"
                />
                Non
              </label>
            </div>
          </div>
        </div>

        {/* Handicap */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Avez-vous un handicap ?
          </label>
          <div className="flex space-x-4 mb-2">
            <label className="flex items-center">
              <input
                type="radio"
                value="non"
                name="handicap"
                checked={display2 === 'none'}
                onChange={() => handleInputChange('handicap', '')}
                className="mr-2"
              />
              Non
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                value="oui"
                name="handicap"
                checked={display2 === 'block'}
                onChange={() => handleInputChange('handicap', 'Veuillez préciser...')}
                className="mr-2"
              />
              Oui
            </label>
          </div>
          <div style={{ display: display2 }}>
            <input
              type="text"
              value={watch('handicap') === 'Veuillez préciser...' ? '' : (watch('handicap') ?? '')}
              placeholder="Type d'handicap"
              onChange={(e) => handleInputChange('handicap', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
        </div>

        {/* Documents */}
        <div>
          <h4 className="text-md font-medium text-gray-700 mb-4">Ajouter vos documents *</h4>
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
                accept="image/*,.pdf"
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
                    {fileOptions.find((opt) => opt.value === fileUpload.type)?.label}: {fileUpload.file.name}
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
          {isSubmitted && files.length < 3 && (
            <div className="flex items-center text-amber-600 text-sm mt-2">
              <AlertCircle className="h-4 w-4 mr-1" />
              Veuillez télécharger tous les documents requis (Photo, CIN recto, CIN verso)
            </div>
          )}
        </div>

        {/* Bouton */}
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={submitStatus !== 'idle'}
            className="px-6 py-2 bg-primary text-white rounded-md hover:bg-primary-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {submitStatus !== 'idle' ? 'Enregistrement...' : 'Suivant'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default PersonnalInfo;
