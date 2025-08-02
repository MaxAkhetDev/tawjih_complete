import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { X } from 'lucide-react';
import { createTuteurInfo } from '../../store/slices/inscriptionSlice';
import { TuteurInfo, FormStepProps, FileUpload } from '../../models/Etudiant';
import { RootState, AppDispatch } from '../../store/store';

interface TuteurInfoStepProps extends FormStepProps {
  data: TuteurInfo;
}

const TuteurInfoStep: React.FC<TuteurInfoStepProps> = ({
  data,
  onNext,
  onPrevious
}) => {
  const dispatch = useDispatch<AppDispatch>();
  const { etudiantId, stepLoading } = useSelector((state: RootState) => state.inscription);
  // Assume parentmp and etudiant slices exist in Redux as in legacy
  const { loading, pere, mere } = useSelector((state: any) => state.parentmp || {});
  const { idEtud } = useSelector((state: any) => state.etudiant || {});

  // Legacy tuteur object
  const emptyTuteur = {
    relation: '',
    nom: '',
    nom_ar: '',
    prenom: '',
    prenom_ar: '',
    cin: '',
    profession_ar: '',
    profession_fr: '',
    ville_ar: '',
    ville_fr: '',
    tel: '',
    email: '',
    lieu_travail_fr: '',
    lieu_travail_ar: '',
    date_naiss: '',
    etudiant_id: idEtud || etudiantId || ''
  };

  const [formData, setFormData] = useState<any>(data || emptyTuteur);
  const [files, setFiles] = useState<FileUpload[]>([]);
  const [selectedFileType, setSelectedFileType] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    reset
  } = useForm<any>({
    defaultValues: formData
  });

  useEffect(() => {
    reset(formData);
  }, [formData, reset]);

  useEffect(() => {
    Object.entries(formData).forEach(([key, value]) => {
      setValue(key, value || '', { shouldValidate: true, shouldDirty: true });
    });
  }, [formData, setValue]);

  // Radio tuteur selection logic
  const handleTuteurRadio = (type: 'autre' | 'pere' | 'mere') => {
    if (type === 'pere' && pere) {
      setFormData({ ...pere, etudiant_id: idEtud || etudiantId || '' });
    } else if (type === 'mere' && mere) {
      setFormData({ ...mere, etudiant_id: idEtud || etudiantId || '' });
    } else {
      setFormData({ ...emptyTuteur, etudiant_id: idEtud || etudiantId || '' });
    }
  };

  const onInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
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
    try {
      // Mapping pour le backend
      const tuteurPayload = {
        nom: formDataSubmit.tuteur_nom,
        nom_ar: formDataSubmit.tuteur_nom_ar,
        prenom: formDataSubmit.tuteur_prenom,
        prenom_ar: formDataSubmit.tuteur_prenom_ar,
        profession_fr: formDataSubmit.tuteur_profession,
        profession_ar: formDataSubmit.tuteur_profession_ar,
        cin: formDataSubmit.tuteur_cin,
        tel: formDataSubmit.tuteur_tel,
        email: formDataSubmit.tuteur_email ?? '',
        lieu_travail_fr: formDataSubmit.tuteur_lieu_travail,
        lieu_travail_ar: formDataSubmit.tuteur_lieu_travail_ar,
        date_naiss: formDataSubmit.tuteur_date_naissance,
        relation: formDataSubmit.tuteur_relation,
        etudiant_id: etudiantId ?? '',
      };
      const dataToSend = new FormData();
      (Object.keys(tuteurPayload) as Array<keyof typeof tuteurPayload>).forEach(key => {
        const value = tuteurPayload[key];
        if (value !== null && value !== undefined) {
          dataToSend.append(key, value.toString());
        }
      });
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
  const isLoading = stepLoading[2] || loading || false;

  return (
    <div className="bg-white p-6 rounded-lg border border-gray-200">
      <h3 className="text-lg font-semibold mb-6">Informations du tuteur</h3>
      {isLoading ? (
        <div className="flex justify-center items-center"><span>Chargement...</span></div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Tuteur selection radio group */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">Qui est votre tuteur ?</label>
            <ul className="flex gap-4">
              <li>
                <label className="flex items-center gap-2">
                  <input type="radio" name="tuteur" id="autre" checked={formData.relation === ''} onChange={() => handleTuteurRadio('autre')} />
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
              <input type="text" id="date_naiss" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('date_naiss', { required: true })} onChange={onInputChange} value={formData.date_naiss} />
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
          </div>
          {/* Navigation buttons */}
          <div className="flex justify-between">
            <button type="button" onClick={onPrevious} className="px-6 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 transition-colors">Précédent</button>
            <button type="submit" disabled={isLoading} className="px-6 py-2 bg-primary text-white rounded-md hover:bg-primary-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors">{isLoading ? 'Enregistrement...' : 'Suivant'}</button>
          </div>
        </form>
      )}
    </div>
  );
};

export default TuteurInfoStep;
