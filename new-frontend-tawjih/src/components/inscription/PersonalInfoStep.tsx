import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { X, AlertCircle, CheckCircle } from 'lucide-react';
import { createPersonalInfo, setPersonalInfo } from '../../store/slices/inscriptionSlice';
import { Etudiant, FormStepProps, FileUpload } from '../../models/Etudiant';
import { RootState, AppDispatch } from '../../store';

interface PersonalInfoStepProps extends FormStepProps {
  data: Partial<Etudiant>;
}

const PersonalInfoStep: React.FC<PersonalInfoStepProps> = ({
  data,
  onDataChange,
  onNext
}) => {
  const { t } = useTranslation();
  const dispatch = useDispatch<AppDispatch>();
  const { stepLoading } = useSelector((state: RootState) => state.inscription);
  const { user } = useSelector((state: RootState) => state.auth);

  const [files, setFiles] = useState<FileUpload[]>([]);
  const [selectedFileType, setSelectedFileType] = useState('');
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const [display1, setDisplay1] = useState<'none' | 'block'>('none');
  const [display2, setDisplay2] = useState<'none' | 'block'>('none');

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    reset
  } = useForm<Etudiant>({
    defaultValues: {
      nom: '',
      prenom: '',
      nom_ar: '',
      prenom_ar: '',
      cne: '',
      cin: '',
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
      ...data
    }
  });

  const watchCouvertureMedicale = watch('couverture_medicale');
  const watchHandicap = watch('handicap');
  const watchCartePostal = watch('carte_postal');
  const watchCompteBancaire = watch('compte_bancaire');

  useEffect(() => {
    reset(data);
  }, [data, reset]);

  const handleInputChange = (field: keyof Etudiant, value: any) => {
    const updatedData = { ...data, [field]: value };
    if (field === 'couverture_medicale') {
      if (['cnops', 'cnss', 'amo cnss', 'aucun'].includes(value)) {
        setDisplay1('none');
        updatedData.display1 = 'none';
      } else {
        setDisplay1('block');
        updatedData.display1 = 'block';
      }
    }
    if (field === 'handicap') {
      if (value === '' || value === null || value === 'non') {
        setDisplay2('none');
        updatedData.display2 = 'none';
      } else {
        setDisplay2('block');
        updatedData.display2 = 'block';
      }
    }
    if (field === 'carte_postal') {
      updatedData.carte_postal = value;
    }
    if (field === 'compte_bancaire') {
      updatedData.compte_bancaire = value;
    }
    onDataChange(updatedData);
    dispatch(setPersonalInfo(updatedData));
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

  const onSubmit = async (formData: Etudiant) => {
    try {
      setSubmitStatus('idle');
      setStatusMessage('');
      if (files.length < 3) {
        setSubmitStatus('error');
        setStatusMessage('Veuillez télécharger tous les documents requis (Photo, CIN recto, CIN verso)');
        return;
      }
      const updatedData = { ...data, ...formData };
      onDataChange(updatedData);
      dispatch(setPersonalInfo(updatedData));
      const dataToSend = new FormData();
      Object.keys(formData).forEach(key => {
        const value = formData[key as keyof Etudiant];
        if (value !== null && value !== undefined && value !== '') {
          dataToSend.append(key, value.toString());
        }
      });
      if (user?.id) {
        dataToSend.append('user_id', user.id);
      }
      dataToSend.append('date_creation', Date.now().toString());
      files.forEach(fileUpload => {
        dataToSend.append(fileUpload.type, fileUpload.file);
      });
      try {
        const result = await dispatch(createPersonalInfo(dataToSend)).unwrap();
        setSubmitStatus('success');
        setStatusMessage('Informations sauvegardées avec succès !');
      } catch (apiError) {
        setSubmitStatus('error');
        setStatusMessage('Données sauvegardées localement. Connexion serveur indisponible.');
        dispatch(setPersonalInfo(updatedData));
      }
      setTimeout(() => {
        setSubmitStatus('idle');
        setStatusMessage('');
        onNext();
      }, 1500);
    } catch (error) {
      setSubmitStatus('error');
      setStatusMessage('Erreur lors de l\'enregistrement. Continuons quand même.');
      setTimeout(() => {
        setSubmitStatus('idle');
        setStatusMessage('');
        onNext();
      }, 2000);
    }
  };

  const fileOptions = [
    { value: 'photo', label: 'Photo' },
    { value: 'cin_recto', label: 'CIN recto' },
    { value: 'cin_verso', label: 'CIN verso' }
  ];

  const availableFileOptions = fileOptions.filter(
    opt => !files.some(file => file.type === opt.value)
  );

  const isLoading = stepLoading[0] || false;

  return (
    <div className="bg-white p-6 rounded-lg border border-gray-200">
      <h3 className="text-lg font-semibold mb-6">{t('profile.personal_info')}</h3>
      
      {/* Message de statut */}
      {statusMessage && (
        <div className={`mb-4 p-3 rounded-lg flex items-center ${
          submitStatus === 'success' 
            ? 'bg-green-50 border border-green-200 text-green-700' 
            : 'bg-orange-50 border border-orange-200 text-orange-700'
        }`}>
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
              {t('student.nom')} *
            </label>
            <input
              type="text"
              {...register('nom', { required: 'Ce champ est obligatoire' })}
              onChange={(e) => handleInputChange('nom', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            />
            {errors.nom && (
              <p className="text-red-500 text-xs mt-1">{errors.nom.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {t('student.prenom')} *
            </label>
            <input
              type="text"
              {...register('prenom', { required: 'Ce champ est obligatoire' })}
              onChange={(e) => handleInputChange('prenom', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            />
            {errors.prenom && (
              <p className="text-red-500 text-xs mt-1">{errors.prenom.message}</p>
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
              onChange={(e) => handleInputChange('nom_ar', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            />
            {errors.nom_ar && (
              <p className="text-red-500 text-xs mt-1">{errors.nom_ar.message}</p>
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
              onChange={(e) => handleInputChange('prenom_ar', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            />
            {errors.prenom_ar && (
              <p className="text-red-500 text-xs mt-1">{errors.prenom_ar.message}</p>
            )}
          </div>
        </div>

        {/* Date de naissance et Genre */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {t('student.date_naissance')} *
            </label>
            <input
              type="date"
              {...register('date_naissance', { required: 'Ce champ est obligatoire' })}
              onChange={(e) => handleInputChange('date_naissance', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            />
            {errors.date_naissance && (
              <p className="text-red-500 text-xs mt-1">{errors.date_naissance.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {t('student.genre')} *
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
            {errors.genre && (
              <p className="text-red-500 text-xs mt-1">{errors.genre.message}</p>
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
              onChange={(e) => handleInputChange('cne', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            />
            {errors.cne && (
              <p className="text-red-500 text-xs mt-1">{errors.cne.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              CIN *
            </label>
            <input
              type="text"
              {...register('cin', { required: 'Ce champ est obligatoire' })}
              onChange={(e) => handleInputChange('cin', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            />
            {errors.cin && (
              <p className="text-red-500 text-xs mt-1">{errors.cin.message}</p>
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
              onChange={(e) => handleInputChange('dfv_cin', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            />
            {errors.dfv_cin && (
              <p className="text-red-500 text-xs mt-1">{errors.dfv_cin.message}</p>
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
            {errors.identifiant_digitale_cs && (
              <p className="text-red-500 text-xs mt-1">{errors.identifiant_digitale_cs.message}</p>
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
            {errors.lieu_naissance_fr && (
              <p className="text-red-500 text-xs mt-1">{errors.lieu_naissance_fr.message}</p>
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
            {errors.lieu_naissance_ar && (
              <p className="text-red-500 text-xs mt-1">{errors.lieu_naissance_ar.message}</p>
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
            {errors.ville_fr && (
              <p className="text-red-500 text-xs mt-1">{errors.ville_fr.message}</p>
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
            {errors.ville_ar && (
              <p className="text-red-500 text-xs mt-1">{errors.ville_ar.message}</p>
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
            {errors.adresse_fr && (
              <p className="text-red-500 text-xs mt-1">{errors.adresse_fr.message}</p>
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
            {errors.adresse_ar && (
              <p className="text-red-500 text-xs mt-1">{errors.adresse_ar.message}</p>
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
            {errors.code_postale && (
              <p className="text-red-500 text-xs mt-1">{errors.code_postale.message}</p>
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
            {errors.couverture_medicale && (
              <p className="text-red-500 text-xs mt-1">{errors.couverture_medicale.message}</p>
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
              onChange={(e) => handleInputChange('tel', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            />
            {errors.tel && (
              <p className="text-red-500 text-xs mt-1">{errors.tel.message}</p>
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
            {errors.tel_sec && (
              <p className="text-red-500 text-xs mt-1">{errors.tel_sec.message}</p>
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
            {errors.tel_fixe && (
              <p className="text-red-500 text-xs mt-1">{errors.tel_fixe.message}</p>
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
            {errors.tel_verf && (
              <p className="text-red-500 text-xs mt-1">{errors.tel_verf.message}</p>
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
            {errors.email && (
              <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>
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
            {errors.email_mdp && (
              <p className="text-red-500 text-xs mt-1">{errors.email_mdp.message}</p>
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
            {errors.email_aca && (
              <p className="text-red-500 text-xs mt-1">{errors.email_aca.message}</p>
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
            {errors.email_aca_mdp && (
              <p className="text-red-500 text-xs mt-1">{errors.email_aca_mdp.message}</p>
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
            {errors.taille_poids && (
              <p className="text-red-500 text-xs mt-1">{errors.taille_poids.message}</p>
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
            {errors.taille_longueure && (
              <p className="text-red-500 text-xs mt-1">{errors.taille_longueure.message}</p>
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
                  checked={watchCartePostal === 1}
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
                  checked={watchCartePostal === 0}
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
                  checked={watchCompteBancaire === 1}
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
                  checked={watchCompteBancaire === 0}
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
              value={watchHandicap === 'Veuillez préciser...' ? '' : (watchHandicap ?? '')}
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

          {files.length < 3 && (
            <div className="flex items-center text-amber-600 text-sm mt-2">
              <AlertCircle className="h-4 w-4 mr-1" />
              Veuillez télécharger tous les documents requis (Photo, CIN recto, CIN verso)
            </div>
          )}
        </div>

        {/* Bouton de soumission */}
        <div className="flex justify-between">
          <div>
            {/* Pas de bouton précédent pour la première étape */}
          </div>
          <button
            type="submit"
            disabled={isLoading || submitStatus !== 'idle'}
            className="px-6 py-2 bg-primary text-white rounded-md hover:bg-primary-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isLoading || submitStatus !== 'idle' ? 'Enregistrement...' : 'Suivant'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default PersonalInfoStep;
