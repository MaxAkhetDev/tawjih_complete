import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../store/store';
import { getTuteurByEtudiantId, updateTuteurByEtudiantId, createTuteur } from '../store/slices/tuteurSlice';
import { useForm } from 'react-hook-form';

const TuteurPage: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const idEtud = useSelector((state: RootState) => state.etudiant.etudiantInfo?.id || '');
  const tuteur = useSelector((state: RootState) => state.tuteur.items[0] || null);
  const loading = useSelector((state: RootState) => state.tuteur.loading);
  const [formLoading, setFormLoading] = useState(false);

  const { register, handleSubmit, setValue, watch, reset, formState: { errors } } = useForm({
    defaultValues: {
      relation: '', nom: '', nom_ar: '', prenom: '', prenom_ar: '', cin: '', profession_fr: '', profession_ar: '', tel: '', email: '', lieu_travail_fr: '', lieu_travail_ar: '', date_naiss: '', etudiant_id: idEtud
    }
  });

  useEffect(() => {
    if (idEtud) {
      dispatch(getTuteurByEtudiantId(idEtud));
    }
  }, [idEtud, dispatch]);

  useEffect(() => {
    if (tuteur) {
      reset({
        relation: tuteur.relation || '',
        nom: tuteur.nom || '',
        nom_ar: tuteur.nom_ar || '',
        prenom: tuteur.prenom || '',
        prenom_ar: tuteur.prenom_ar || '',
        cin: tuteur.cin || '',
        profession_fr: tuteur.profession_fr || '',
        profession_ar: tuteur.profession_ar || '',
        tel: tuteur.tel || '',
        email: tuteur.email || '',
        lieu_travail_fr: tuteur.lieu_travail_fr || '',
        lieu_travail_ar: tuteur.lieu_travail_ar || '',
        date_naiss: tuteur.date_naiss || '',
        etudiant_id: idEtud
      });
    } else {
      reset({
        relation: '', nom: '', nom_ar: '', prenom: '', prenom_ar: '', cin: '', profession_fr: '', profession_ar: '', tel: '', email: '', lieu_travail_fr: '', lieu_travail_ar: '', date_naiss: '', etudiant_id: idEtud
      });
    }
  }, [tuteur, idEtud, reset]);

  const onSubmit = async (data: any) => {
    setFormLoading(true);
    try {
      if (tuteur && tuteur.id) {
        await dispatch(updateTuteurByEtudiantId({ etudiantId: idEtud, data }));
      } else {
        await dispatch(createTuteur(data));
      }
    } finally {
      setFormLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Informations Tuteur</h1>
      <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="relation">Relation</label>
            <input type="text" id="relation" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('relation', { required: true })} />
            {errors.relation && <span className="text-red-500 text-xs">Ce champ est obligatoire</span>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="nom">Nom</label>
            <input type="text" id="nom" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('nom', { required: true })} />
            {errors.nom && <span className="text-red-500 text-xs">Ce champ est obligatoire</span>}
          </div>
          <div dir="rtl">
            <label className="block text-sm font-medium mb-1" htmlFor="nom_ar">الإسم العائلي</label>
            <input type="text" id="nom_ar" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('nom_ar', { required: true })} />
            {errors.nom_ar && <span className="text-red-500 text-xs">هذا الحقل إلزامي</span>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="prenom">Prénom</label>
            <input type="text" id="prenom" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('prenom', { required: true })} />
            {errors.prenom && <span className="text-red-500 text-xs">Ce champ est obligatoire</span>}
          </div>
          <div dir="rtl">
            <label className="block text-sm font-medium mb-1" htmlFor="prenom_ar">الإسم الشخصي</label>
            <input type="text" id="prenom_ar" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('prenom_ar', { required: true })} />
            {errors.prenom_ar && <span className="text-red-500 text-xs">هذا الحقل إلزامي</span>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="cin">CIN</label>
            <input type="text" id="cin" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('cin', { required: true })} />
            {errors.cin && <span className="text-red-500 text-xs">Ce champ est obligatoire</span>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="profession_fr">Profession (FR)</label>
            <input type="text" id="profession_fr" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('profession_fr', { required: true })} />
            {errors.profession_fr && <span className="text-red-500 text-xs">Ce champ est obligatoire</span>}
          </div>
          <div dir="rtl">
            <label className="block text-sm font-medium mb-1" htmlFor="profession_ar">المهنة</label>
            <input type="text" id="profession_ar" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('profession_ar', { required: true })} />
            {errors.profession_ar && <span className="text-red-500 text-xs">هذا الحقل إلزامي</span>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="lieu_travail_fr">Lieu de travail (FR)</label>
            <input type="text" id="lieu_travail_fr" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('lieu_travail_fr', { required: true })} />
            {errors.lieu_travail_fr && <span className="text-red-500 text-xs">Ce champ est obligatoire</span>}
          </div>
          <div dir="rtl">
            <label className="block text-sm font-medium mb-1" htmlFor="lieu_travail_ar">مكان العمل</label>
            <input type="text" id="lieu_travail_ar" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('lieu_travail_ar', { required: true })} />
            {errors.lieu_travail_ar && <span className="text-red-500 text-xs">هذا الحقل إلزامي</span>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="date_naiss">Date de naissance</label>
            <input type="date" id="date_naiss" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('date_naiss', { required: true })} />
            {errors.date_naiss && <span className="text-red-500 text-xs">Ce champ est obligatoire</span>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="tel">Téléphone</label>
            <input type="number" id="tel" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('tel', { required: true })} />
            {errors.tel && <span className="text-red-500 text-xs">Ce champ est obligatoire</span>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="email">Email</label>
            <input type="email" id="email" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('email', { required: true })} />
            {errors.email && <span className="text-red-500 text-xs">Ce champ est obligatoire</span>}
          </div>
        </div>
        <div className="flex justify-center mt-8">
          <button type="submit" disabled={formLoading || loading} className="px-6 py-2 bg-primary text-white rounded-md hover:bg-primary-600 transition-colors w-full">
            {(formLoading || loading) ? 'Enregistrement...' : 'Valider'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default TuteurPage;
