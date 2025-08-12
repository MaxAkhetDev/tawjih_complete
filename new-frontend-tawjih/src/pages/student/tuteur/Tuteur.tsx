import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { X } from 'lucide-react';
import { getTuteurByEtudiantId, updateTuteurByEtudiantId, createTuteur } from '../../../store/slices/tuteurSlice';
import { getEtudiantByUser } from '../../../store/slices/etudiantSlice';
import { TuteurInfo, FormStepProps, FileUpload } from '../../../models/Etudiant';
import { RootState, AppDispatch } from '../../../store/store';

const Tuteur: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const user = useSelector((state: RootState) => (state.auth as any).user);
  const { etudiantInfo } = useSelector((state: RootState) => state.etudiant);
  const { currentTuteur, error } = useSelector((state: any) => state.tuteur || {});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const emptyTuteur = {
    relation: '',
    nom: '',
    nom_ar: '',
    prenom: '',
    prenom_ar: '',
    cin: '',
    profession_ar: '',
    profession_fr: '',
    tel: '',
    email: '',
    lieu_travail_fr: '',
    lieu_travail_ar: '',
    date_naiss: '',
    etudiant_id: etudiantInfo?.id || ''
  };

  const [formData, setFormData] = useState<any>(emptyTuteur);
  const [files, setFiles] = useState<FileUpload[]>([]);
  const [selectedFileType, setSelectedFileType] = useState('');
  const [existingFiles, setExistingFiles] = useState<{ type: string; url: string }[]>([]);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    reset
  } = useForm<any>({
    defaultValues: formData
  });



  // Charge l'étudiant connecté à partir du user
  useEffect(() => {
    if (user?.id) {
      dispatch(getEtudiantByUser(user.id));
    }
  }, [user, dispatch]);

  // Charge le tuteur existant à l'ouverture
  useEffect(() => {
    if (etudiantInfo?.id && !currentTuteur) {
      dispatch(getTuteurByEtudiantId(etudiantInfo.id));
    }
  }, [dispatch, etudiantInfo, currentTuteur]);

  useEffect(()=>{
    console.log('tuteur dans le tuteur', etudiantInfo);
  }, [currentTuteur]);
  // Met à jour le formData si le tuteur existe
  useEffect(() => {
    if (currentTuteur) {
      setFormData({ ...emptyTuteur, ...currentTuteur });
      reset({ ...emptyTuteur, ...currentTuteur });
      // Documents existants (si backend les fournit)
      if (currentTuteur.documents && Array.isArray(currentTuteur.documents)) {
        setExistingFiles(
          currentTuteur.documents.map((doc: any) => ({ type: doc.type, url: doc.url }))
        );
      } else {
        setExistingFiles([]);
      }
    } else {
      setFormData(emptyTuteur);
      reset(emptyTuteur);
      setExistingFiles([]);
    }
  }, [currentTuteur, reset]);

  // Radio tuteur selection logic (simplifiée, car on ne récupère que le tuteur principal)
  const handleTuteurRadio = (type: 'autre' | 'pere' | 'mere') => {
    setFormData({ ...formData, relation: type });
    setValue('relation', type, { shouldValidate: true, shouldDirty: true });
  };

  const onInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setValue(e.target.name, e.target.value, { shouldValidate: true, shouldDirty: true });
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

  const onSubmit = async (formDataSubmit: any) => {
    setLoading(true);
    setSuccess(false);
    try {
      const tuteurPayload = {
        ...formData,
        ...formDataSubmit,
        etudiant_id: etudiantInfo?.id || '',
      };
      // Construction du FormData pour fichiers
      const formDataToSend = new FormData();
      Object.entries(tuteurPayload).forEach(([key, value]) => {
        formDataToSend.append(key, value as any);
      });
      files.forEach((fileUpload) => {
        formDataToSend.append(`documents[${fileUpload.type}]`, fileUpload.file);
      });
      let result;
      if (currentTuteur && currentTuteur.id) {
        result = await dispatch(updateTuteurByEtudiantId({ etudiantId: etudiantInfo?.id || '', data: formDataToSend as any })).unwrap();
      } else {
        result = await dispatch(createTuteur(formDataToSend as any)).unwrap();
      }
      if (result) {
        setSuccess(true);
        setFiles([]);
      }
    } catch (error) {
      console.error('Erreur lors de l\'enregistrement:', error);
    } finally {
      setLoading(false);
    }
  };

  const fileOptions = [
    { value: 'certificat_travail_tuteur', label: 'Certificat de travail du tuteur' },
    { value: 'cin_tuteur', label: 'CIN du tuteur' }
  ];
  const availableFileOptions = fileOptions.filter(
    opt => !files.some(file => file.type === opt.value)
  );


  return (
    <div className="bg-white p-6 rounded-lg border border-gray-200 max-w-3xl mx-auto">
      <h3 className="text-lg font-semibold mb-6">Informations du tuteur</h3>
      {success && (
        <div className="mb-4 p-3 rounded bg-green-100 text-green-800 border border-green-300">Les informations du tuteur ont bien été enregistrées.</div>
      )}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Tuteur selection radio group */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">Qui est votre tuteur ?</label>
          <ul className="flex gap-4">
            <li>
              <label className="flex items-center gap-2">
                <input type="radio" name="tuteur" id="autre" checked={formData.relation === '' || formData.relation === 'autre'} onChange={() => handleTuteurRadio('autre')} />
                Autre
              </label>
            </li>
            <li>
              <label className="flex items-center gap-2">
                <input type="radio" name="tuteur" id="pere" checked={formData.relation === 'pere'} onChange={() => handleTuteurRadio('pere')} />
                Père
              </label>
            </li>
            <li>
              <label className="flex items-center gap-2">
                <input type="radio" name="tuteur" id="mere" checked={formData.relation === 'mere'} onChange={() => handleTuteurRadio('mere')} />
                Mère
              </label>
            </li>
          </ul>
        </div>
        {/* Form fields matching legacy structure */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* ...existing code for all form fields... */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nom *</label>
            <input type="text" id="nom" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('nom', { required: true })} onChange={onInputChange} value={formData.nom} />
            {errors.nom && <span className="text-red-500 text-xs mt-1">Ce champ est obligatoire</span>}
          </div>
          <div dir="rtl">
            <label className="block text-sm font-medium text-gray-700 mb-1">الإسم العائلي *</label>
            <input type="text" id="nom_ar" dir="rtl" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('nom_ar', { required: true })} onChange={onInputChange} value={formData.nom_ar} />
            {errors.nom_ar && <span className="text-red-500 text-xs mt-1">هذا الحقل إلزامي</span>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Prénom *</label>
            <input type="text" id="prenom" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('prenom', { required: true })} onChange={onInputChange} value={formData.prenom} />
            {errors.prenom && <span className="text-red-500 text-xs mt-1">Ce champ est obligatoire</span>}
          </div>
          <div dir="rtl">
            <label className="block text-sm font-medium text-gray-700 mb-1">الإسم الشخصي *</label>
            <input type="text" id="prenom_ar" dir="rtl" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('prenom_ar', { required: true })} onChange={onInputChange} value={formData.prenom_ar} />
            {errors.prenom_ar && <span className="text-red-500 text-xs mt-1">هذا الحقل إلزامي</span>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Profession *</label>
            <input type="text" id="profession_fr" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('profession_fr', { required: true })} onChange={onInputChange} value={formData.profession_fr} />
            {errors.profession_fr && <span className="text-red-500 text-xs mt-1">Ce champ est obligatoire</span>}
          </div>
          <div dir="rtl">
            <label className="block text-sm font-medium text-gray-700 mb-1">المهنة *</label>
            <input type="text" id="profession_ar" dir="rtl" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('profession_ar', { required: true })} onChange={onInputChange} value={formData.profession_ar} />
            {errors.profession_ar && <span className="text-red-500 text-xs mt-1">هذا الحقل إلزامي</span>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Lieu de travail *</label>
            <input type="text" id="lieu_travail_fr" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('lieu_travail_fr', { required: true })} onChange={onInputChange} value={formData.lieu_travail_fr} />
            {errors.lieu_travail_fr && <span className="text-red-500 text-xs mt-1">Ce champ est obligatoire</span>}
          </div>
          <div dir="rtl">
            <label className="block text-sm font-medium text-gray-700 mb-1">مكان العمل *</label>
            <input type="text" id="lieu_travail_ar" dir="rtl" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('lieu_travail_ar', { required: true })} onChange={onInputChange} value={formData.lieu_travail_ar} />
            {errors.lieu_travail_ar && <span className="text-red-500 text-xs mt-1">هذا الحقل إلزامي</span>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Date de naissance *</label>
            <input type="date" id="date_naiss" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('date_naiss', { required: true })} onChange={onInputChange} value={formData.date_naiss} />
            {errors.date_naiss && <span className="text-red-500 text-xs mt-1">Ce champ est obligatoire</span>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">CIN *</label>
            <input type="text" id="cin" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('cin', { required: true })} onChange={onInputChange} value={formData.cin} />
            {errors.cin && <span className="text-red-500 text-xs mt-1">Ce champ est obligatoire</span>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Téléphone *</label>
            <input type="text" id="tel" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('tel', { required: true })} onChange={onInputChange} value={formData.tel} />
            {errors.tel && <span className="text-red-500 text-xs mt-1">Ce champ est obligatoire</span>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">E-mail (s'il existe)</label>
            <input type="text" id="email" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('email')} onChange={onInputChange} value={formData.email} />
            {errors.email && <span className="text-red-500 text-xs mt-1">Ce champ est obligatoire</span>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Relation avec l'étudiant *</label>
            <input type="text" id="relation" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('relation', { required: true })} onChange={onInputChange} value={formData.relation} />
            {errors.relation && <span className="text-red-500 text-xs mt-1">Ce champ est obligatoire</span>}
          </div>
        </div>
        {/* Documents optionnels */}
        <div>
          <h4 className="text-md font-medium text-gray-700 mb-4">Documents (optionnels)</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Type de document</label>
              <select value={selectedFileType} onChange={(e) => setSelectedFileType(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md">
                <option value="">Sélectionner un document...</option>
                {availableFileOptions.map((option) => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Fichier</label>
              <input type="file" accept=".pdf,.jpg,.jpeg,.png" onChange={handleFileChange} disabled={!selectedFileType} className="w-full px-3 py-2 border border-gray-300 rounded-md" />
            </div>
          </div>
          {/* Affichage des fichiers ajoutés (nouveaux) */}
          {files.length > 0 && (
            <div className="space-y-2">
              <h5 className="text-sm font-medium text-gray-700">Documents ajoutés :</h5>
              {files.map((fileUpload, index) => (
                <div key={index} className="flex items-center justify-between bg-gray-50 p-2 rounded">
                  <span className="text-sm">{fileOptions.find(opt => opt.value === fileUpload.type)?.label}: {fileUpload.file.name}</span>
                  <button type="button" onClick={() => removeFile(fileUpload.type)} className="text-red-500 hover:text-red-700"><X className="h-4 w-4" /></button>
                </div>
              ))}
            </div>
          )}
          {/* Affichage des fichiers existants (déjà uploadés) */}
          {existingFiles.length > 0 && (
            <div className="space-y-2 mt-2">
              <h5 className="text-sm font-medium text-gray-700">Documents existants :</h5>
              {existingFiles.map((file, idx) => (
                <div key={idx} className="flex items-center justify-between bg-gray-50 p-2 rounded">
                  <a href={file.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline text-sm">{fileOptions.find(opt => opt.value === file.type)?.label || file.type}</a>
                </div>
              ))}
            </div>
          )}
        </div>
        {/* Bouton Valider */}
        <div className="flex justify-end">
          <button type="submit" disabled={loading} className="px-6 py-2 bg-primary text-white rounded-md hover:bg-primary-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors">{loading ? 'Enregistrement...' : 'Valider'}</button>
        </div>
      </form>
    </div>
  );
};

export default Tuteur;
